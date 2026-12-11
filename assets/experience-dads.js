/* Illini Dads: sales dashboard, tickets, merchandise and Python reporting. */
(() => {
  'use strict';
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
  window.dadsSalesState=(seconds,still=false)=>{
    const t=seconds%10.5,event=Math.min(3,Math.floor(t/2.2)),local=t-event*2.2;
    const category=event%2===0?'tickets':'merchandise';
    const credited=still?1:ease((local-1.6)/.25);
    const tickets=still?2:Math.ceil(event/2)+(category==='tickets'?credited:0);
    const merchandise=still?2:Math.floor(event/2)+(category==='merchandise'?credited:0);
    const bars=[5+4*tickets,6+4*merchandise,4+2*tickets+merchandise,6+2*merchandise+tickets,4+2*(tickets+merchandise)];
    return {t,event,local,category,credited,bars,stage:still?'updated':local<1.2?'money':local<1.85?'deposit':'updated'};
  };
  window.drawDadsRoom=({x,y,z,box,face,line,seconds=0,still=false})=>{
    const state=window.dadsSalesState(seconds,still);
    const orange='#d88750',navy='#213c5d',paper='#e5e9e3';
    const flat=(px,py,pz,w,d,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py+d,z+pz],[x+px,y+py+d,z+pz]],color);
    const upright=(px,py,pz,w,h,color)=>face([[x+px,y+py,z+pz],[x+px+w,y+py,z+pz],[x+px+w,y+py,z+pz+h],[x+px,y+py,z+pz+h]],color);
    // Compact sales table: separate stacks of ticket stubs and folded merchandise.
    box(x+8,y+17,z+2,38,67,18,['#a5a89e','#707b7e','#4c5e67']);
    for(let i=0;i<4;i++){
      box(x+13+i*.4,y+22+i*.4,z+20+i*.9,27,18,.8,['#e6c79d','#bca37e','#918368']);
      flat(32+i*.4,24+i*.4,20.9+i*.9,1,13,'#b8966b');
      flat(16+i*.4,26+i*.4,21+i*.9,11,2,navy);
      flat(16+i*.4,31+i*.4,21+i*.9,8,1,'#8b856e');
    }
    for(let i=0;i<3;i++){
      box(x+14,y+57,z+20+i*3,25,20,3,i%2?[orange,'#a96443','#754b38']:['#486685','#2a4665','#1c3451']);
      flat(19,62,23.1+i*3,15,1,i%2?'#edb788':'#829bb2');
    }
    // Small merchandise rack with one clearly readable orange shirt.
    box(x+10,y+103,z+1,38,12,3);box(x+12,y+107,z+4,3,3,54);box(x+43,y+107,z+4,3,3,54);
    box(x+12,y+107,z+56,34,3,3,['#aebbc2','#738b9b','#4c667c']);
    line([x+29,y+106,z+56],[x+29,y+106,z+52],'#acbbc4');
    line([x+29,y+106,z+52],[x+18,y+106,z+46],'#acbbc4');
    line([x+18,y+106,z+46],[x+40,y+106,z+46],'#acbbc4');
    line([x+40,y+106,z+46],[x+29,y+106,z+52],'#acbbc4');
    const shirt=[[20,47],[26,50],[32,50],[38,47],[43,40],[37,37],[34,41],[34,27],[24,27],[24,41],[21,37],[15,40]];
    face(shirt.map(([px,pz])=>[x+px,y+105.6,z+pz]),orange);
    upright(26,105.3,46,6,3,'#b86c43');upright(27,105.3,33,4,7,navy);
    // Large sales dashboard. Charts are illustrative and show no invented totals.
    box(x+111,y+113,z+24,65,5,44,['#8b9eaa','#536d80','#344c63']);
    box(x+118,y+115,z+1,4,4,24);box(x+166,y+115,z+1,4,4,24);
    upright(114,112.6,27,59,38,'#e2e9e8');upright(115,112.3,59,57,5,navy);
    for(let i=0;i<3;i++)upright(118+i*18,112.2,51,14,5,['#bad2dd','#dfb48f','#b5c8c3'][i]);
    line([x+118,y+112,z+31],[x+143,y+112,z+31],'#7795a7');
    for(let i=0;i<5;i++)upright(120+i*5,111.9,32,3,state.bars[i],i%2?orange:'#638eaa');
    for(let row=0;row<4;row++)line([x+151,y+112,z+33+row*4],[x+168-row*2,y+112,z+33+row*4],'#6c91a1');
    // A matching compact dashboard on the desk monitor.
    upright(82,82.3,44,28,16,navy);upright(84,82.1,55,24,3,'#839cae');
    for(let i=0;i<4;i++)upright(85+i*5,82,46,3,state.bars[i]*.5,i%2?orange:'#8ab8c8');
    // Alternating ticket/merchandise sales: a green banknote settles into each stack.
    // Credit the charts only as the note is deposited, never during its approach.
    if(!still&&state.local>.2&&state.local<1.85){
      const target=state.category==='tickets'?[18,27,23.6]:[19,62,29.1];
      let bill;
      if(state.local<1.2){
        const flight=ease((state.local-.2)/1),from=[68,5,12],to=[target[0],target[1],target[2]+8];
        bill=from.map((v,i)=>v+(to[i]-v)*flight);bill[2]+=Math.sin(flight*Math.PI)*20;
      }else{
        const deposit=ease((state.local-1.2)/.65);
        bill=[target[0],target[1],target[2]+8-12*deposit];
      }
      const [bx,by,bz]=bill;
      box(x+bx,y+by,z+bz,16,9,.45,['#92b991','#5e825f','#456849']);
      flat(bx+1,by+1,bz+.55,14,7,'#c5d8aa');
      flat(bx+6,by+2,bz+.65,4,5,'#628363');
      flat(bx+2,by+3,bz+.65,2,3,'#86a17b');flat(bx+12,by+3,bz+.65,2,3,'#86a17b');
    }
    // Python sales reports on the left of the desk, clear of the keyboard.
    box(x+58,y+58,z+33,21,23,2,['#71899a','#425f74','#2b435a']);
    for(let i=0;i<3;i++){
      box(x+60+i*.3,y+60+i*.3,z+35+i*.8,16,19,.6,[paper,'#b5c4c9','#8fa2b0']);
      flat(63+i*.3,74+i*.3,35.7+i*.8,10,2,orange);
      for(let j=0;j<3;j++)flat(63+i*.3,64+j*3+i*.3,35.7+i*.8,9-j,1,'#597a90');
    }
    return state;
  };
})();
