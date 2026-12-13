/* Announce unfinished pages only after the incoming pixel curtain clears. */
(() => {
  'use strict';
  const notice=document.querySelector('#construction-notice');
  const page=document.querySelector('main');
  function show() {
    if(!notice.open) notice.showModal();
  }
  document.querySelector('#construction-dismiss').addEventListener('click',() => notice.close());
  notice.addEventListener('click',event => { if(event.target===notice) notice.close(); });
  notice.addEventListener('close',() => page.focus({preventScroll:true}));
  if(document.documentElement.dataset.pixelReady==='true') show();
  else addEventListener('pixel-reveal-complete',show,{once:true});
})();
