/* TCS internship: an illustrative quality-engineering agent workflow. */
(() => {
  'use strict';
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
  window.tcsInternState=(seconds,still=false)=>{
    const t=seconds%8.5,index=Math.floor(seconds/8.5)%5;
    return {t,index,stage:still?'results':t<2?'request':t<4?'agent':t<5.5?'api':'results',
      request:ease((t-.4)/1.4),processing:still?1:ease((t-2)/2),api:ease((t-4)/1.5),results:still?1:ease((t-5.5)/1.8),still};
  };
  window.drawTcsInternRoom=({x,y,z,box,face,line,seconds=0,still=false})=>{
    const state=window.tcsInternState(seconds,still),{t,index,processing,results}=state;
    const navy='#19364f',cyan='#8bd4d9',green='#8ab6a1',amber='#c3a879',paper='#dfe8e8';
    const flat=(px,py,pz,w,d,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py+d,z+pz],[x+px,y+py+d,z+pz]],color);
    const upright=(px,py,pz,w,h,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py,z+pz+h],[x+px,y+py,z+pz+h]],color);
    function requestCard(px,py,pz){
      box(x+px,y+py,z+pz,18,14,.8,[paper,'#9fb4bf','#7893a5']);
      flat(px+2,py+9,pz+.95,14,2,'#598baf');
      for(let row=0;row<2;row++)flat(px+3,py+3+row*3,pz+.95,10-row*2,1,'#58788e');
    }
    // Requests wait on a small input table, separate from the agent enclosure.
    box(x+8,y+14,z+2,34,65,16,['#718da1','#415e76','#294357']);
    for(let i=0;i<4;i++)requestCard(13+i*.4,20+i*.4,18+i*.9);
    // A compact agent workstation, with three linked process nodes on its face.
    box(x+10,y+53,z+18,30,25,22,['#7693a7','#2a4c66','#1e3951']);
    upright(13,52.7,23,24,12,navy);
    for(let i=0;i<3;i++){
      const active=state.stage==='agent'&&processing>i/3;
      upright(16+i*7,52.4,27,4,4,active?cyan:'#4f728b');
      if(i<2)line([x+20+i*7,y+52.2,z+29],[x+23+i*7,y+52.2,z+29],'#6c95aa');
    }
    flat(15,59,40.2,20,12,'#365a73');
    for(let i=0;i<3;i++)flat(18+i*5,62,40.4,3,5,state.stage==='agent'?cyan:'#7294a9');
    // Workflow board: pending request, agent run, checked output.
    box(x+6,y+113,z+25,65,5,42,['#889fab','#4f6c83','#304c65']);
    box(x+12,y+115,z+1,4,4,24);box(x+62,y+115,z+1,4,4,24);
    upright(9,112.6,28,59,36,'#d9e4e5');upright(10,112.3,58,57,5,navy);
    for(let i=0;i<3;i++){
      upright(13+i*18,112.2,51,13,3,[amber,'#7dabc5',green][i]);
      upright(13+i*18,112.2,32,13,16,'#bccdd3');
    }
    const column=still?2:t<2?0:t<5.5?1:2;
    upright(15+column*18,111.9,35,9,10,column===2?green:cyan);
    for(let i=0;i<2;i++)line([x+17+column*18,y+111.7,z+38+i*3],[x+22+column*18,y+111.7,z+38+i*3],'#355b70');
    // REST/API station: a blue integration cabinet with request/response ports.
    box(x+151,y+78,z+2,25,30,39,['#7997ac','#335c7c','#22415e']);
    upright(154,77.7,8,19,27,navy);
    for(let i=0;i<3;i++){
      upright(156,77.4,12+i*8,13,3,state.stage==='api'?cyan:'#5d839f');
      upright(169,77.4,12+i*8,2,3,state.stage==='results'?green:'#8ba6b7');
    }
    flat(156,84,41.2,15,16,'#7ba5c3');
    // Result display keeps each test in a separate row; no fabricated metrics.
    box(x+110,y+114,z+24,67,5,44,['#8da5b1','#55748a','#334e68']);
    box(x+117,y+115,z+1,4,4,23);box(x+168,y+115,z+1,4,4,23);
    upright(113,113.6,27,61,38,'#dce7e7');upright(114,113.3,59,59,5,navy);
    for(let row=0;row<5;row++){
      const done=results>row/5;
      upright(117,113,31+row*5,4,3,done?green:amber);
      line([x+125,y+113,z+32+row*5],[x+168-row*2,y+113,z+32+row*5],done?'#5a8a7a':'#8197a4');
    }
    // Browser-like agent interface on the desk monitor: prompt, response and status.
    upright(82,82.3,44,28,16,navy);upright(84,82.1,56,24,2,'#7798b0');
    upright(85,82,51,18,3,'#a9c5d1');
    line([x+85,y+81.9,z+48],[x+101,y+81.9,z+48],state.stage==='agent'?cyan:'#5e849c');
    upright(105,81.9,46,3,3,state.stage==='results'?green:'#658da9');
    // Request -> agent: stop above its top surface, then settle into the enclosure.
    if(!still&&t>.4&&t<2){
      const p=state.request,from=[14,21,22],to=[16,59,37];
      const pos=from.map((v,i)=>v+(to[i]-v)*p);pos[2]+=Math.sin(p*Math.PI)*18;
      requestCard(...pos);
    }
    // A discrete packet represents the REST exchange; no dotted guide line.
    if(!still&&t>4&&t<5.5){
      const p=state.api,from=[23,66,42],to=[160,86,33];
      const pos=from.map((v,i)=>v+(to[i]-v)*p);pos[2]+=Math.sin(p*Math.PI)*14;
      box(x+pos[0],y+pos[1],z+pos[2],7,7,5,['#b4e5e3','#71b9c4','#4d8fa9']);
    }
    return state;
  };
})();
