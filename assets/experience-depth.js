/* An orthographic depth buffer keeps component overlap correct at every camera angle. */
(() => {
  'use strict';
  window.createExperienceDepthRenderer = canvas => {
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
    if(!gl) return null;
    function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
    const program=gl.createProgram();
    gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec3 position;attribute vec4 color;varying vec4 vColor;void main(){gl_Position=vec4(position,1.0);vColor=color;}'));
    gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 vColor;void main(){gl_FragColor=vColor;}'));
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    const pos=gl.getAttribLocation(program,'position'),col=gl.getAttribLocation(program,'color');
    gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(col);
    gl.vertexAttribPointer(pos,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(col,4,gl.FLOAT,false,28,12);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    let hitFaces=[];
    function color(hex,alpha){return [parseInt(hex.slice(1,3),16)/255,parseInt(hex.slice(3,5),16)/255,parseInt(hex.slice(5,7),16)/255,alpha];}
    function triangle(out,vertices,rgba,bias=0){for(const p of vertices)out.push(p[0]/325-1,1-p[1]/425,p[2]+bias,...rgba);}
    // Concave emblems need ear clipping; a triangle fan fills the Block I notches.
    function triangulate(vertices){
      if(vertices.length<=4)return vertices.length===3?[[0,1,2]]:[[0,1,2],[0,2,3]];
      const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      const area=vertices.reduce((sum,p,i)=>{const q=vertices[(i+1)%vertices.length];return sum+p[0]*q[1]-q[0]*p[1];},0);
      const sign=area>=0?1:-1,remaining=vertices.map((_,i)=>i),triangles=[];
      while(remaining.length>3){
        let clipped=false;
        for(let j=0;j<remaining.length;j++){
          const a=remaining[(j+remaining.length-1)%remaining.length],b=remaining[j],c=remaining[(j+1)%remaining.length];
          if(sign*cross(vertices[a],vertices[b],vertices[c])<=1e-7)continue;
          const contains=remaining.some(i=>i!==a&&i!==b&&i!==c&&
            sign*cross(vertices[a],vertices[b],vertices[i])>=-1e-7&&
            sign*cross(vertices[b],vertices[c],vertices[i])>=-1e-7&&
            sign*cross(vertices[c],vertices[a],vertices[i])>=-1e-7);
          if(contains)continue;
          triangles.push([a,b,c]);remaining.splice(j,1);clipped=true;break;
        }
        if(!clipped)break;
      }
      if(remaining.length===3)triangles.push([...remaining]);
      return triangles;
    }
    function submit(data,mode){if(!data.length)return;gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);gl.drawArrays(mode,0,data.length/7);}
    function draw(records,angle,hovered=null){
      const el=angle*Math.PI/180,si=Math.sin(el),co=Math.cos(el);
      const originY=375-Math.max(0,si-Math.sin(40*Math.PI/180))*320;
      // A tighter camera fills the larger square viewport; picking uses these same vertices.
      const project=([x,y,z])=>[325+1.35*(330+.866*x+.5*y-280),24+1.35*(originY+si*(.5*x-.866*y)-co*z-48),-(.5*co*x-.866*co*y+si*z)/1000];
      const opaque=[],transparent=[],lines=[];hitFaces=[];
      for(const item of records){
        if(item.alpha<.005)continue;
        const vertices=item.vertices.map(project),rgba=color(item.color,item.alpha);
        // Brighten the existing material only; no duplicate highlight surface.
        if(hovered!==null&&item.floor===hovered){
          const tint=[.72,.87,.97];
          for(let i=0;i<3;i++)rgba[i]=rgba[i]*.78+tint[i]*.22;
        }
        if(item.kind==='line'){for(const p of vertices)lines.push(p[0]/325-1,1-p[1]/425,p[2]-.00015,...rgba);continue;}
        // Non-selectable surfaces also block picking through the roof or ground.
        const indices=triangulate(vertices);
        hitFaces.push({vertices,indices,floor:item.floor,alpha:item.alpha});
        const tris=[];for(const indices3 of indices)triangle(tris,indices3.map(i=>vertices[i]),rgba);
        if(item.alpha>.995)opaque.push(...tris);else transparent.push({data:tris,depth:vertices.reduce((sum,v)=>sum+v[2],0)/vertices.length});
      }
      gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      submit(opaque,gl.TRIANGLES);
      gl.depthMask(false);transparent.sort((a,b)=>b.depth-a.depth);for(const item of transparent)submit(item.data,gl.TRIANGLES);
      submit(lines,gl.LINES);gl.depthMask(true);
    }
    function pick(clientX,clientY){
      const rect=canvas.getBoundingClientRect(),x=(clientX-rect.left)*650/rect.width,y=(clientY-rect.top)*850/rect.height;
      let best=Infinity,floor=null;
      // Barycentric interpolation uses the same projected depth as the GPU.
      for(const face of hitFaces){if(face.alpha<.2)continue;for(const indices of face.indices){
        const [a,b,c]=indices.map(i=>face.vertices[i]),d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(d)<.00001)continue;
        const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/d,v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/d,w=1-u-v;
        if(u>=0&&v>=0&&w>=0){const depth=u*a[2]+v*b[2]+w*c[2];if(depth<best){best=depth;floor=face.floor;}}
      }}return floor;
    }
    return {draw,pick};
  };
})();
