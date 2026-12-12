/* Illustrative pharmaceutical technology: data -> processing -> model -> deployment. */
(() => {
  'use strict';
  const ease=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n);};
  window.tcsCurrentState=(seconds,still=false)=>{
    const t=still?9:seconds%14;
    return {t,still,stage:t<2?'data':t<4?'processing':t<7?'model':t<10?'deployed':t<12?'diagnostic':'healthy',
      training:still?1:ease((t-4)/3),checking:!still&&t>=10&&t<12};
  };
  window.drawTcsCurrentRoom=({x,y,z,box,face,line,seconds=0,still=false})=>{
    const state=window.tcsCurrentState(seconds,still),{t,training,checking}=state;
    const navy='#18344b',teal='#70bdb9',green='#8bc5ac',amber='#d3ad68',white='#e5eeed';
    const upright=(px,py,pz,w,h,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py,z+pz+h],[x+px,y+py,z+pz+h]],color);
    const flat=(px,py,pz,w,d,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py+d,z+pz],[x+px,y+py+d,z+pz]],color);
    const stroke=(a,b,color)=>line(a.map((v,i)=>v+[x,y,z][i]),b.map((v,i)=>v+[x,y,z][i]),color);
    function bench(px,py,w,d,height){
      box(x+px,y+py,z+height,w,d,3,[white,'#bdced3','#8fa7b3']);
      for(const xx of [px+3,px+w-6])for(const yy of [py+3,py+d-6])box(x+xx,y+yy,z+1,3,3,height-1,['#9fb4bf','#6b869a','#40596e']);
    }
    function molecule(px,py,pz,scale=1){
      const atoms=[[0,0,0],[7,1,5],[14,0,1],[20,2,7],[10,5,12]];
      for(const [a,b] of [[0,1],[1,2],[2,3],[1,4]])stroke(atoms[a].map((v,i)=>v*scale+[px,py,pz][i]),atoms[b].map((v,i)=>v*scale+[px,py,pz][i]),'#b8d3da');
      atoms.forEach((a,i)=>box(x+px+a[0]*scale-1.5,y+py+a[1]*scale-1.5,z+pz+a[2]*scale-1.5,3,3,3,[i%2?teal:white,i%2?'#508f99':'#b2c6cf',navy]));
    }
    // Three compact modules share one white side bench.
    bench(7,19,34,77,19);
    for(let i=0;i<3;i++){
      const py=24+i*23,active=(i===0&&t<2)||(i===1&&t>=2&&t<3)||(i===2&&t>=3&&t<4);
      box(x+11,y+py,z+22,26,17,13,['#49687d',navy,'#253f55']);
      flat(14,py+3,35.2,20,10,'#294e64');
      for(let row=0;row<3;row++)flat(17+row*5,py+5,35.4,3,6,active?teal:'#7897a5');
      upright(14,py-.3,26,15,2,'#a4bdc9');upright(32,py-.3,26,2,3,active?teal:green);
      if(i<2)stroke([24,py+17,23],[24,py+23,23],'#5c9c9d');
    }
    // Second monitor: an illustrative training curve with no client data or metrics.
    box(x+120,y+88,z+33,4,4,9,['#9eb2bd','#687f92',navy]);
    box(x+111,y+91,z+41,31,4,22,['#7994a5',navy,'#29475c']);
    upright(113,90.7,43,27,18,'#102b40');
    stroke([116,90.4,46],[116,90.4,58],'#68899e');stroke([116,90.4,46],[137,90.4,46],'#68899e');
    const curve=[[117,57],[120,53],[123,51],[126,49],[130,48],[134,47.5],[137,47]];
    for(let i=1;i<curve.length;i++)if(training>=(i-1)/(curve.length-1))stroke([curve[i-1][0],90.2,curve[i-1][1]],[curve[i][0],90.2,curve[i][1]],teal);
    // Primary monitor carries a small molecular visualization.
    upright(82,82.3,44,28,16,navy);
    molecule(86,81.8,47,.7);
    upright(105,81.3,46,2,3,t>=7?green:teal);
    // Navy deployment rack with explicit status lights, beside a diagnostic terminal.
    box(x+151,y+88,z+1,25,28,54,['#58758a',navy,'#243f56']);
    upright(154,87.7,5,19,46,'#10283c');
    for(let i=0;i<5;i++){
      if(i===3)continue; // This bay is the packet intake below.
      upright(156,87.4,10+i*8,14,5,'#35566d');
      upright(167,87.1,11+i*8,2,2,checking&&i===3?amber:green);
      stroke([157,87.1,12+i*8],[163,87.1,12+i*8],'#7796a7');
    }
    // A recessed front intake receives packets below the server lid.
    upright(157,87,34,10,7,'#071d2a');
    stroke([157,86.9,34],[167,86.9,34],t>=13?green:teal);
    bench(147,38,31,29,24);
    box(x+160,y+56,z+27,4,4,8,['#99aeb9','#617e91',navy]);
    box(x+148,y+61,z+33,28,4,22,['#7894a5',navy,'#29475c']);
    upright(150,60.7,35,24,18,'#102b40');
    upright(152,60.4,49,20,2,checking?amber:teal);
    for(let i=0;i<3;i++){
      const checked=!checking||ease((t-10)/2)>i/3;
      upright(152,60.3,38+i*3,2,2,checked?green:amber);
      stroke([157,60.3,39+i*3],[169-i*2,60.3,39+i*3],checked?'#9cbcc4':'#c3a679');
    }
    flat(153,43,27.2,18,9,'#7997a6');
    // Floor inlays connect the stations; discrete blocks carry the active data.
    for(const [a,b] of [[[41,80,.6],[71,80,.6]],[[141,96,.6],[147,96,.6]],[[163,85,.6],[163,70,.6]]])stroke(a,b,'#719f9f');
    function packet(from,to,p,intake=false){
      const pos=from.map((v,i)=>v+(to[i]-v)*ease(p));
      // Clip against the intake face as the cube slides inside.
      const depth=intake?Math.min(4,Math.max(0,87-pos[1])):4;
      if(depth>.001)box(x+pos[0],y+pos[1],z+pos[2],4,depth,3,['#a8ded7',teal,'#467e8b']);
    }
    function route(points,p,intake=false){
      const step=Math.min(points.length-2,Math.floor(p*(points.length-1)));
      packet(points[step],points[step+1],p*(points.length-1)-step,intake);
    }
    const serverEntry=[[142,80,36],[160,80,36],[160,87,36]];
    if(!still){
      if(t<3)packet([22,28,36],[28,79,37],t/3);
      else if(t>=3&&t<4)packet([28,79,37],[116,89,47],t-3);
      else if(t>=7&&t<8.5)route([[133,80,47],...serverEntry],(t-7)/1.5,true);
      else if(t>=10&&t<11)route([[160,87,36],[160,80,36],[142,80,36],[142,56,44],[160,56,44]],t-10,true);
      else if(t>=12&&t<13)route([[160,56,44],[142,56,44],...serverEntry],t-12,true);
    }
    return state;
  };
})();
