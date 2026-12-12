/* Stationary company logos share the floor's exact opening/closing progress. */
(() => {
  'use strict';
  const logos=[...document.querySelectorAll('.floor-logo')];
  window.experienceLogos={
    draw(active,opened){
      logos.forEach((logo,index)=>{
        const opacity=index===active?opened:0;
        // No extra transition: floor tween timing also controls the entire fade.
        logo.style.opacity=String(opacity);
        logo.dataset.state=opacity===0?'hidden':opacity>=.999?'visible':'fading';
      });
    }
  };
})();
