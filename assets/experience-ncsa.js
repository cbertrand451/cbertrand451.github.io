/* Illustrative EDA workflow: three source folders, analysis, then report delivery. */
(() => {
  'use strict';
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
  window.ncsaWorkflowState=(seconds,still=false)=>{
    const cycle=7.2,index=still?2:Math.floor(seconds/cycle)%3,t=seconds%cycle;
    return {index,t,stage:still?'report':t<2.4?'dataset':t<4.6?'analysis':'report',growth:still?1:ease((t-2.4)/1.8),input:ease((t-1.45)/.95),output:still?1:ease((t-4.6)/1.6),still};
  };
  window.drawNcsaRoom=({x,y,z,box,face,line,seconds,still})=>{
    const state=window.ncsaWorkflowState(seconds,still),{index,t,growth,input,output}=state;
    const ink='#4e7e94',paper='#e3ecec',accent=['#7ab5d3','#83c6bc','#b9a4d6'][index];
    function rect(px,py,pz,w,d,color){face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py+d,z+pz],[x+px,y+py+d,z+pz]],color);}
    function sheet(px,py,pz,w=15,d=19,clipEnd=Infinity){
      const length=Math.min(d,clipEnd-py);
      if(length<=.01)return;
      box(x+px,y+py,z+pz,w,length,.7,[paper,'#a4bac3','#899fab']);
      function mark(offset,depth,width,color){
        const visible=Math.min(depth,length-offset);
        if(visible>.01)rect(px+2,py+offset,pz+.85,width,visible,color);
      }
      mark(d-5,2,w-4,accent);
      for(let r=0;r<3;r++)mark(3+r*3,1,w-5-r,ink);
    }
    // A quiet potted plant fills the rear-right corner without covering the tray.
    box(x+158,y+96,z+1,19,19,13,['#bf9678','#9d7058','#755241']);
    box(x+156,y+94,z+13,23,23,3,['#c6a48a','#a67f64','#81634f']);
    rect(159,97,16.2,17,17,'#344439');
    box(x+166,y+104,z+16,2,2,22,['#799166','#54734d','#3c583d']);
    function leaf(tip,width,shade){
      const root=[x+167,y+105,z+29],end=[x+tip[0],y+tip[1],z+tip[2]];
      const mid=root.map((value,i)=>(value+end[i])/2);
      const left=[mid[0]-width,mid[1]+width*.45,mid[2]+2];
      const right=[mid[0]+width,mid[1]-width*.45,mid[2]-1];
      face([root,left,end],shade);face([root,end,right],'#4f7957');
    }
    leaf([150,108,34],5,'#87a673');leaf([182,109,38],5,'#739a65');
    leaf([163,120,43],5,'#91ad79');leaf([175,88,37],5,'#799c6b');
    leaf([166,104,49],4,'#9ab985');
    // Low cabinet with exactly three independently modelled dataset folders.
    box(x+7,y+14,z+2,36,75,17,['#78919b','#435d6b','#304b5b']);
    box(x+9,y+14,z+1,4,4,4);box(x+35,y+82,z+1,4,4,4);
    for(let i=0;i<3;i++){
      const fy=20+i*23,lift=i===index&&!still?Math.sin(clamp(t/.65)*Math.PI)*3:0;
      const colors=[['#719ebf','#476c8d','#365574'],['#75b7ac','#4d8c86','#396c6b'],['#b3a0cc','#82739c','#63547b']][i];
      box(x+11,y+fy,z+19+lift,28,18,2,colors);
      box(x+12,y+fy+13,z+21+lift,10,5,1,colors);
      rect(15,fy+4,21.2+lift,18,6,'#d2e0e3');
      for(let r=0;r<=i;r++)rect(17+r*4,fy+5,21.3+lift,2,3,ink);
    }
    // Freestanding analysis board, behind the cabinet and clear of the workstation.
    box(x+13,y+113,z+1,5,5,28);box(x+66,y+113,z+1,5,5,28);
    box(x+6,y+112,z+24,69,5,44,['#879fac','#506a7d','#31495d']);
    face([[x+9,y+111.6,z+27],[x+72,y+111.6,z+27],[x+72,y+111.6,z+65],[x+9,y+111.6,z+65]],'#dde7e8');
    face([[x+10,y+111.3,z+59],[x+71,y+111.3,z+59],[x+71,y+111.3,z+64],[x+10,y+111.3,z+64]],'#385e74');
    const chart=still?1:Math.max(.12,growth);
    line([x+14,y+111,z+31],[x+39,y+111,z+31],ink);
    line([x+14,y+111,z+31],[x+14,y+111,z+56],ink);
    for(let i=0;i<4;i++){
      const h=[10,20,16,23][(i+index)%4]*chart;
      face([[x+17+i*5,y+110.9,z+32],[x+20+i*5,y+110.9,z+32],[x+20+i*5,y+110.9,z+32+h],[x+17+i*5,y+110.9,z+32+h]],accent);
    }
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const px=46+col*7,pz=33+row*7;
      const color=chart>.3?['#b4cfda','#7caabc','#426f8a'][(row+col+index)%3]:'#c0d0d4';
      face([[x+px,y+111,z+pz],[x+px+5,y+111,z+pz],[x+px+5,y+111,z+pz+5],[x+px,y+111,z+pz+5]],color);
    }
    // The screen shifts from an incoming table to a small live analysis chart.
    face([[x+82,y+82.35,z+44],[x+110,y+82.35,z+44],[x+110,y+82.35,z+60],[x+82,y+82.35,z+60]],'#17394d');
    if(t<2.4&&!still){
      for(let row=0;row<3;row++)line([x+85,y+82.1,z+47+row*4],[x+106,y+82.1,z+47+row*4],'#6ba5b8');
      for(let col=0;col<3;col++)line([x+85+col*7,y+82.1,z+46],[x+85+col*7,y+82.1,z+58],'#456f83');
    }else{
      for(let i=0;i<5;i++){
        const h=(3+(i*3+index*2)%9)*chart;
        face([[x+85+i*4,y+82.1,z+46],[x+87+i*4,y+82.1,z+46],[x+87+i*4,y+82.1,z+46+h],[x+85+i*4,y+82.1,z+46+h]],accent);
      }
    }
    // Report tray sits at the outer corner of the desk, with opaque paper layers.
    box(x+119,y+57,z+33,21,26,2,['#658396','#38586d','#253e53']);
    box(x+119,y+57,z+35,2,26,4);box(x+138,y+57,z+35,2,26,4);box(x+119,y+81,z+35,21,2,4);
    const count=still?3:index+(t>=6.2?1:0);
    for(let i=0;i<count;i++)sheet(122+i*.4,60+i*.4,35.1+i*.9,14,18);
    // A low reader integrated into the computer base feeds paper below the monitor.
    // Its front edge clips both the sheet and its print as the rollers take it in.
    const mouth=78.6,feedHeight=35.1;
    box(x+84,y+78.75,z+33.5,25,9,5.2,['#6d8b9b','#243e50','#1c3144']);
    face([[x+86,y+78.5,z+34.8],[x+107,y+78.5,z+34.8],[x+107,y+78.5,z+36.4],[x+86,y+78.5,z+36.4]],'#071d2a');
    if(!still&&t>.65&&t<1.45){
      const travel=ease((t-.65)/.8),from=[17,23+index*23,23],to=[87,51,feedHeight];
      const p=from.map((v,i)=>v+(to[i]-v)*travel);p[2]+=Math.sin(travel*Math.PI)*8;
      sheet(...p);
    }
    if(!still&&t>=1.45&&t<2.4){
      // Keep print attached to the moving sheet; trim it along with the paper.
      sheet(87,51+(mouth-51)*input,feedHeight,15,19,mouth);
    }
    if(!still&&t>4.6&&t<5.15){
      const emitted=ease((t-4.6)/.55);
      sheet(92,mouth-18*emitted,feedHeight,14,18,mouth);
    }
    if(!still&&t>=5.15&&t<6.2){
      const delivery=ease((t-5.15)/1.05),from=[92,mouth-18,feedHeight],to=[122+index*.4,60+index*.4,35.1+index*.9];
      const p=from.map((v,i)=>v+(to[i]-v)*delivery);p[2]+=Math.sin(delivery*Math.PI)*6;
      sheet(...p,14,18);
    }
    return state;
  };
})();
