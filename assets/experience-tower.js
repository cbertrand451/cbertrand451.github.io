/* Projected 3D parts share one camera so slabs, walls and interiors stay aligned. */
(() => {
  'use strict';
  const svg = document.getElementById('tower-scene');
  const status = document.getElementById('tower-status');
  const angleInput = document.getElementById('tower-angle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = window.createExperienceDepthRenderer(svg);
  if (!renderer) { status.textContent = '3D preview unavailable in this browser'; window.experienceTower={select:()=>{}}; return; }
  const palette = {top:'#7895aa',front:'#345a78',side:'#19364e',edge:'#a0b8c5',dark:'#101e30',glass:'#294b65',light:'#e3c17c',floor:'#a3acb5'};
  const W=185, D=125, H=75;
  let opened=0, active=3, requested=3, angle=40, sequence=0, pieces=[], currentFloor=null, opacity=1, destination=0, worldOffset=[0,0,0], hovered=null, pointer=null;
  const clamp = x => Math.max(0, Math.min(1,x));
  const smooth = x => { x=clamp(x); return x*x*(3-2*x); };
  const phase = (p,a,b) => smooth((p-a)/(b-a));
  function face(vertices,color,alpha=1) {
    pieces.push({kind:'face',vertices:vertices.map(v=>v.map((n,i)=>n+worldOffset[i])),color,alpha:alpha*opacity,floor:currentFloor});
  }
  function line(a,b,color='#7895aa') {
    pieces.push({kind:'line',vertices:[a,b].map(v=>v.map((n,i)=>n+worldOffset[i])),color,alpha:opacity,floor:currentFloor});
  }
  function box(x,y,z,w,d,h,colors=[palette.top,palette.front,palette.side],opacity=1) {
    face([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],colors[0],opacity);
    face([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],colors[2],opacity);
    face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],colors[1],opacity);
  }
  function frontWindow(x,y,z,w,h,lit,opacity=1) {
    face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],lit?palette.light:palette.dark,opacity);
    if(h>5) face([[x+2,y-.2,z+2],[x+w-2,y-.2,z+2],[x+w-2,y-.2,z+h-3],[x+2,y-.2,z+h-3]],lit?'#d3a95f':palette.glass,opacity);
    line([x,y-.4,z+h],[x+w,y-.4,z+h],palette.edge);
    line([x+w*.5,y-.4,z],[x+w*.5,y-.4,z+h],'#456b83');
  }
  function sideWindow(x,y,z,d,h,lit,opacity=1) {
    face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],lit?'#ac915c':'#0b2032',opacity);
    line([x+.2,y,z+h],[x+.2,y+d,z+h],'#698ba4');
  }
  function room(x,y,z,idx,visibility) {
    if(visibility<.01) return;
    opacity=visibility;
    // Wood desk, four legs, a monitor, keyboard and a seated pixel figure.
    box(x+56,y+55,z+28,85,39,5,['#cfad77','#8c6b47','#69533d']);
    for(const [xx,yy] of [[60,59],[132,59],[60,85],[132,85]]) box(x+xx,y+yy,z+5,4,4,23,['#a68b64','#685442','#493e32']);
    box(x+91,y+79,z+33,5,5,9,['#8099a6','#455d6d','#263e50']);
    box(x+78,y+83,z+40,36,4,24,['#aac3cc','#71c0ca','#294759']);
    face([[x+82,y+82.7,z+44],[x+110,y+82.7,z+44],[x+110,y+82.7,z+60],[x+82,y+82.7,z+60]],['#8fbcc8','#dfb87c','#9fbfd5','#9cd6d3'][idx]);
    for(let j=0;j<3;j++)line([x+85,y+82.5,z+48+j*4],[x+102-j*3,y+82.5,z+48+j*4],'#244759');
    box(x+83,y+59,z+33,28,12,2,['#8497a2','#40596c','#314758']);
    box(x+113,y+66,z+34,8,8,9,['#e8dac0','#bdb9aa','#868e8e']);
    box(x+86,y+29,z+10,26,25,9,['#3e566c','#203446','#172b3d']);
    box(x+91,y+20,z+4,6,7,10,['#657f90','#3f596a','#233d50']);
    box(x+84,y+25,z+19,7,7,23,['#71828b','#39465b','#273448']);
    box(x+89,y+31,z+22,19,17,24,['#637d9a','#405b7b','#2a4262']);
    box(x+91,y+34,z+46,14,13,14,['#cfb18a','#b28b6c','#806754']);
    box(x+89,y+34,z+58,18,15,5,['#3c3638','#292a32','#20232c']);
    box(x+103,y+44,z+33,6,18,5,['#647e9a','#4b6787','#304760']);
    // Simple role-specific props are illustrative, not employment claims.
    if(idx===0){box(x+16,y+85,z+5,25,25,43,['#7d8e98','#293f54','#1d2f43']);for(let i=0;i<4;i++)frontWindow(x+20,y+84,z+12+i*8,16,4,i===2);}
    if(idx===1){box(x+25,y+70,z+5,22,30,15,['#b28b69','#8c6b4e','#594b40']);box(x+25,y+72,z+20,16,20,3,['#ded5b8','#b8b7a5','#8f9c9a']);}
    if(idx>=2){box(x+146,y+76,z+5,25,28,27,['#748d9a','#294354','#193044']);for(let i=0;i<3;i++)line([x+150,y+75.5,z+12+i*6],[x+165,y+75.5,z+12+i*6],'#92c9c6');}
    opacity=1;
  }
  function floor(index,selected=false) {
    const p=selected?opened:0;
    const slide=phase(p,0,.72), lower=phase(p,.5,1), reveal=phase(p,.36,.74);
    const x=-70*slide, y=-300*slide, z=index*H+12;
    const wallH=(H-7)*(1-lower);
    currentFloor=index;
    // One surface owns the slab top; a coplanar floor overlay causes z-fighting.
    box(x-3,y-3,z-7,W+6,D+6,7,[palette.floor,'#3d607c','#213f58']);
    for(let i=1;i<6;i++){line([x+i*W/6,y,z+.1],[x+i*W/6,y+D,z+.1],'#839693');line([x,y+i*D/6,z+.1],[x+W,y+i*D/6,z+.1],'#839693');}
    // Wall panels fully retract into the slab.
    if(wallH>.01) face([[x,y+D,z],[x+W,y+D,z],[x+W,y+D,z+wallH],[x,y+D,z+wallH]],'#31485b');
    room(x,y,z,index,reveal);
    if(wallH>.01) face([[x+W,y,z],[x+W,y+D,z],[x+W,y+D,z+wallH],[x+W,y,z+wallH]],palette.side);
    if(wallH>.01) face([[x,y,z],[x+W,y,z],[x+W,y,z+wallH],[x,y,z+wallH]],palette.front);
    const rows=3;
    for(let row=0;row<rows;row++){
      const bottom=z+7+row*19;
      const wh=Math.min(14,z+wallH-3-bottom);
      if(wh>5){
        for(let col=0;col<4;col++)frontWindow(x+12+col*43,y-.4,bottom,31,wh,(index*13+row*5+col*7)%9<2);
        for(let col=0;col<3;col++)sideWindow(x+W+.3,y+10+col*37,bottom,27,wh,(index+row*3+col)%7===0);
      }
    }
    if(wallH>.01) for(let col=0;col<=4;col++)line([x+4+col*44,y-.9,z],[x+4+col*44,y-.9,z+wallH],'#8aa5b8');
    line([x,y,z+wallH],[x+W,y,z+wallH],'#9bb0bc');
    line([x+W,y,z+wallH],[x+W,y+D,z+wallH],'#69869c');
    // The closed ceiling dissolves after separation; the slab itself never fades.
    if(1-reveal>.01) face([[x-3,y-3,z+H-7],[x+W+3,y-3,z+H-7],[x+W+3,y+D+3,z+H-7],[x-3,y+D+3,z+H-7]],'#5e7b90',1-reveal);
    currentFloor=null;
  }
  function render(){
    pieces=[];currentFloor=null;opacity=1;worldOffset=[0,0,0];
    // A quiet city parcel: raised concrete forecourt and one narrow street edge.
    box(-150,-160,-18,385,330,7,['#303e4b','#23303b','#1a2631']);
    box(-150,-100,-11,385,270,7,['#52616d','#344552','#283b49']);
    // Broad paving joints stay subtle and share the camera/depth projection.
    for(const x of [-90,-30,30,90,150,210])line([x,-98,-3.8],[x,168,-3.8],'#465560');
    for(const y of [-40,20,80,140])line([-148,y,-3.8],[233,y,-3.8],'#465560');
    // Concrete curb and cool off-white street markings, with no warm floor tint.
    box(-150,-104,-11,385,4,9,['#88959e','#586b79','#3d515f']);
    for(const x of [-116,-36,44,124])face([[x,-135,-10.8],[x+36,-135,-10.8],[x+36,-131,-10.8],[x,-131,-10.8]],'#9aa8b1');
    // Parcel centre: (42.5, 5). Tower centre: (92.5, 62.5).
    // Translate the complete tower, including extracted rooms, by their difference.
    worldOffset=[-50,-57.5,0];
    box(-12,-10,-5,W+24,D+20,12,['#526d82','#263f54','#182d41']);
    // Depth testing resolves every component independently as the camera changes.
    for(let i=0;i<4;i++)floor(i,i===active);
    const roofZ=H*4+12;
    box(-5,-5,roofZ-7,W+10,D+10,8,['#92a7b4','#4b6e89','#27445d']);
    box(4,4,roofZ+1,W-8,D-8,3,['#546f83','#3a556a','#263e53']);
    box(24,64,roofZ+4,55,36,21,['#94a7af','#5a768a','#344e64']);
    for(let j=0;j<4;j++)line([31,63.8,roofZ+8+j*4],[70,63.8,roofZ+8+j*4],'#203e55');
    box(108,66,roofZ+4,25,25,9);box(143,70,roofZ+4,14,14,6);
    box(156,91,roofZ+10,3,3,34,['#b7c4c9','#7b98ab','#536e83']);
    renderer.draw(pieces,angle,hovered);
    if(pointer){
      const next=renderer.pick(pointer.x,pointer.y);
      if(next!==hovered){hovered=next;renderer.draw(pieces,angle,hovered);}
    }
    svg.style.cursor=hovered===null?'default':'pointer';
    svg.dataset.hoveredFloor=hovered===null?'':String(hovered);
    svg.dataset.activeFloor=String(active);
    svg.dataset.progress=String(opened);
    status.textContent=opened<.01?'Building assembled':opened>.99?'Floor open':destination===0?'Floor returning':opened<.5?'Floor separating':'Walls retracting';
    document.querySelectorAll('[data-role]').forEach((tab,index)=>tab.setAttribute('aria-expanded',String(index===active&&opened>.01)));
  }
  function cancel(){ sequence++; }
  function tween(target,duration,token){
    return new Promise(resolve=>{
      const start=performance.now(),from=opened;destination=target;
      function tick(now){
        if(token!==sequence){resolve(false);return;}
        const t=reduced.matches?1:clamp((now-start)/duration);
        opened=from+(target-from)*smooth(t);render();
        if(t<1)requestAnimationFrame(tick);else resolve(true);
      }
      requestAnimationFrame(tick);
    });
  }
  async function select(index){
    cancel();requested=index;const token=sequence;
    if(index===active&&opened>.01){await tween(0,1500,token);return;}
    if(index!==active){if(opened>.001&&!await tween(0,1100,token))return;if(token!==sequence)return;active=index;render();}
    await tween(1,2100,token);
  }
  window.experienceTower={select};
  angleInput.addEventListener('input',()=>{angle=Number(angleInput.value);document.getElementById('tower-degrees').textContent=`${angle}°`;render();});
  svg.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch')return;
    pointer={x:event.clientX,y:event.clientY};
    const next=renderer.pick(pointer.x,pointer.y);
    if(next!==hovered){hovered=next;render();}
  });
  svg.addEventListener('pointerleave',()=>{pointer=null;if(hovered!==null){hovered=null;render();}});
  svg.addEventListener('click',event=>{
    const index=renderer.pick(event.clientX,event.clientY);
    if(index!==null)document.querySelectorAll('[data-role]')[index].click();
  });
  reduced.addEventListener('change',()=>{if(reduced.matches){cancel();opened=opened>.5?1:0;render();}});
  render();
})();
