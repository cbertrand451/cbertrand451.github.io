/* The two TCS roles share one logo throughout their floor transition. */
(() => {
  'use strict';
  const logos=[...document.querySelectorAll('.floor-logo')];
  let tcsOpacity=0;
  window.experienceLogos={
    draw(active,opened,requested=active){
      const tcsActive=active===2||active===3;
      const keepingTcs=tcsActive&&(requested===2||requested===3);
      // Hold the current opacity while the old TCS floor returns, then let
      // the new floor catch up. Closing or leaving TCS still fades normally.
      tcsOpacity=tcsActive?(keepingTcs?Math.max(tcsOpacity,opened):opened):0;
      logos.forEach((logo,index)=>{
        const opacity=index===2?tcsOpacity:index===active?opened:0;
        logo.style.opacity=String(opacity);
        logo.dataset.state=opacity===0?'hidden':opacity>=.999?'visible':'fading';
      });
    }
  };
})();
