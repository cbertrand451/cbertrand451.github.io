/* Projected 3D parts share one camera so slabs, walls and interiors stay aligned. */
(() => {
  'use strict';
  const svg = document.getElementById('tower-scene');
  const status = document.getElementById('tower-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = window.createExperienceDepthRenderer(svg);
  if (!renderer) { status.textContent = '3D preview unavailable in this browser'; window.experienceTower={select:index=>window.dispatchEvent(new CustomEvent('experience-selection',{detail:{index}}))}; return; }
  const palette = {top:'#7895aa',front:'#345a78',side:'#19364e',edge:'#a0b8c5',dark:'#101e30',glass:'#294b65',light:'#e3c17c',floor:'#a3acb5'};
  const W=185, D=125, H=75;
  const angle=25; // Fixed at the former slider minimum.
  let opened=0, active=3, requested=3, sequence=0, pieces=[], currentFloor=null, opacity=1, destination=0, worldOffset=[0,0,0], hovered=null, pointer=null, roomFrame=0, ncsaStarted=null, roomLastFrame=0, ncsaState=null, dadsStarted=null, dadsState=null, internStarted=null, internState=null, currentStarted=null, currentState=null;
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
    box(x+56,y+55,z+28,85,39,5,idx===3?['#e5eeed','#bdced3','#8fa7b3']:['#cfad77','#8c6b47','#69533d']);
    for(const [xx,yy] of [[60,59],[132,59],[60,85],[132,85]]) box(x+xx,y+yy,z+5,4,4,23,idx===3?['#9fb4bf','#6b869a','#40596e']:['#a68b64','#685442','#493e32']);
    box(x+91,y+79,z+33,5,5,9,['#8099a6','#455d6d','#263e50']);
    box(x+78,y+83,z+40,36,4,24,['#aac3cc','#71c0ca','#294759']);
    face([[x+82,y+82.7,z+44],[x+110,y+82.7,z+44],[x+110,y+82.7,z+60],[x+82,y+82.7,z+60]],['#8fbcc8','#dfb87c','#9fbfd5','#9cd6d3'][idx]);
    box(x+83,y+59,z+33,28,12,2,['#8497a2','#40596c','#314758']);
    if(idx!==0)box(x+113,y+66,z+34,8,8,9,['#e8dac0','#bdb9aa','#868e8e']);
    box(x+86,y+29,z+10,26,25,9,['#3e566c','#203446','#172b3d']);
    // Complete chair: centred pedestal, cross base and a full-width padded back.
    box(x+96,y+38,z+3,6,6,9,['#657f90','#3f596a','#233d50']);
    box(x+88,y+39,z+1,24,4,3,['#5c7385','#344b60','#24384c']);
    box(x+98,y+29,z+1,4,24,3,['#5c7385','#344b60','#24384c']);
    box(x+84,y+24,z+19,30,7,27,['#71899d','#394f67','#273d54']);
    face([[x+87,y+23.7,z+23],[x+111,y+23.7,z+23],[x+111,y+23.7,z+43],[x+87,y+23.7,z+43]],'#2b4059');
    line([x+89,y+23.5,z+40],[x+109,y+23.5,z+40],'#506981');
    // Shared portrait cues: light shirt, navy trousers and swept, side-parted blonde hair.
    box(x+89,y+31,z+22,19,17,24,['#e7edf1','#c8d9e6','#8eaac4']);
    for(const px of [90,100]){
      box(x+px,y+43,z+19,7,16,7,['#314b6c','#223954','#172b43']);
      box(x+px,y+54,z+4,6,5,17,['#314b6c','#223954','#172b43']);
      box(x+px,y+54,z+1,7,10,4,['#54565a','#333941','#222a33']);
    }
    box(x+91,y+34,z+46,14,13,14,['#e8c9ac','#d8b396','#b58f74']);
    box(x+96,y+47,z+51,4,2,4,['#e8c9ac','#d8b396','#b58f74']);
    box(x+89,y+33,z+58,18,16,4,['#d7c18d','#b6a173','#96835d']);
    box(x+89,y+33,z+54,18,3,6,['#d4bc85','#bda678','#96835d']);
    box(x+89,y+36,z+55,3,10,5,['#d7c18d','#b6a173','#96835d']);
    box(x+104,y+36,z+55,3,9,4,['#ccb582','#b09a6d','#8f7b56']);
    box(x+90,y+35,z+62,7,12,2,['#e4d09c','#c4af7f','#ac9669']);
    box(x+98,y+36,z+62,8,11,1,['#d9c18c','#bda573','#a28c60']);
    box(x+91,y+42,z+64,6,5,1,['#e6d4a4','#cbb98b','#b5a075']);
    box(x+103,y+44,z+33,6,15,5,['#e7edf1','#c8d9e6','#8eaac4']);
    box(x+104,y+59,z+33,5,6,4,['#e8c9ac','#d8b396','#b58f74']);
    // Simple role-specific props are illustrative, not employment claims.
    if(idx===0){
      const seconds=ncsaStarted===null?0:(performance.now()-ncsaStarted)/1000;
      ncsaState=window.drawNcsaRoom({x,y,z,box,face,line,seconds,still:reduced.matches});
    }
    if(idx===1){
      const seconds=dadsStarted===null?0:(performance.now()-dadsStarted)/1000;
      dadsState=window.drawDadsRoom({x,y,z,box,face,line,seconds,still:reduced.matches});
    }
    if(idx===2){
      const seconds=internStarted===null?0:(performance.now()-internStarted)/1000;
      internState=window.drawTcsInternRoom({x,y,z,box,face,line,seconds,still:reduced.matches});
    }
    if(idx===3){
      const seconds=currentStarted===null?0:(performance.now()-currentStarted)/1000;
      currentState=window.drawTcsCurrentRoom({x,y,z,box,face,line,seconds,still:reduced.matches});
    }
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
    // A compact forecourt leaves the tighter camera focused on the building.
    for(const piece of pieces)piece.vertices=piece.vertices.map(([x,y,z])=>[42.5+(x-42.5)*.6,5+(y-5)*.6,z]);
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
    svg.dataset.activeFloor=opened>0?String(active):'';
    svg.dataset.progress=String(opened);
    window.experienceLogos?.draw(active,opened,requested);
    svg.dataset.ncsaStage=active===0&&opened>=.999&&ncsaState?ncsaState.stage:'';
    svg.dataset.ncsaDataset=active===0&&ncsaState?String(ncsaState.index+1):'';
    svg.dataset.dadsStage=active===1&&opened>=.999&&dadsState?dadsState.stage:'';
    svg.dataset.dadsSale=active===1&&dadsState?dadsState.category:'';
    svg.dataset.dadsBars=active===1&&dadsState?JSON.stringify(dadsState.bars):'';
    svg.dataset.internStage=active===2&&opened>=.999&&internState?internState.stage:'';
    svg.dataset.currentStage=active===3&&opened>=.999&&currentState?currentState.stage:'';
    syncRoomAnimation();
    status.textContent=opened<.01?'Building assembled':opened>.99?'Floor open':destination===0?'Floor returning':opened<.5?'Floor separating':'Walls retracting';
    document.querySelectorAll('[data-role]').forEach((tab,index)=>tab.setAttribute('aria-expanded',String(index===active&&opened>.01)));
  }
  function syncRoomAnimation(){
    const running=opened>=.999&&!reduced.matches&&!document.hidden;
    if(!running){if(roomFrame)cancelAnimationFrame(roomFrame);roomFrame=0;return;}
    if(active===0&&ncsaStarted===null)ncsaStarted=performance.now();
    if(active===1&&dadsStarted===null)dadsStarted=performance.now();
    if(active===2&&internStarted===null)internStarted=performance.now();
    if(active===3&&currentStarted===null)currentStarted=performance.now();
    if(roomFrame)return;
    roomFrame=requestAnimationFrame(now=>{
      roomFrame=0;
      if(now-roomLastFrame>=40){roomLastFrame=now;render();}else syncRoomAnimation();
    });
  }
  document.addEventListener('visibilitychange',()=>syncRoomAnimation());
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
    const closing=index===active&&destination===1;
    cancel();requested=closing?null:index;const token=sequence;
    window.dispatchEvent(new CustomEvent('experience-selection',{detail:{index:closing?null:index,previous:active}}));
    if(closing){await tween(0,1500,token);return;}
    if(index!==active){if(opened>.001&&!await tween(0,1100,token))return;if(token!==sequence)return;active=index;ncsaStarted=null;dadsStarted=null;internStarted=null;currentStarted=null;render();}
    await tween(1,2100,token);
  }
  window.experienceTower={select};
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
