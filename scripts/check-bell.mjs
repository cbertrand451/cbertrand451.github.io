import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

// Exercise the actual event/animation code without a browser dependency.
const source=await readFile('assets/bell.js','utf8');
function harness({mobile=false,reduced=false}={}) {
  const frames=[],globalEvents={},documentEvents={};
  const classList=()=>{const values=new Set();return{add:x=>values.add(x),remove:x=>values.delete(x),contains:x=>values.has(x),toggle(x,on){on?values.add(x):values.delete(x);}};};
  const bars=['Education','Experience','Projects','Skills','Extracurriculars'].map(label=>({
    classList:classList(),events:{},values:{},attributes:{},focusVisible:false,
    style:{setProperty(name,value){this.owner.values[name]=value;}},
    addEventListener(name,fn){this.events[name]=fn;},
    setAttribute(name,value){this.attributes[name]=value;},
    querySelector(){return{textContent:label};},
    matches(){return this.focusVisible;},closest(){return this;}
  }));
  bars.forEach(bar=>bar.style.owner=bar);
  const curve={setAttribute(name,value){this[name]=value;}};
  const nav={classList:classList(),events:{},querySelectorAll:()=>bars,querySelector:()=>curve,addEventListener(name,fn){this.events[name]=fn;},contains:el=>bars.includes(el)};
  const document={querySelector:()=>nav,addEventListener(name,fn){documentEvents[name]=fn;},activeElement:{blur(){}}};
  const media=query=>({matches:query.includes('prefers-reduced')?reduced:query.startsWith('(hover: hover)')?!mobile:mobile,addEventListener(){}});
  vm.runInNewContext(source,{document,matchMedia:media,requestAnimationFrame:fn=>{frames.push(fn);return frames.length;},addEventListener:(name,fn)=>globalEvents[name]=fn,setTimeout:()=>1,clearTimeout(){}});
  let time=0;
  function settle(){let count=0;while(frames.length){frames.shift()(time+=16.7);assert.ok(++count<600,'animation must settle');}return count;}
  const levels=()=>bars.map(bar=>parseFloat(bar.values['--level']));
  const tap=bar=>{const e={target:bar,detail:1,pointerType:'touch',preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;}};nav.events.click(e);return e;};
  return{bars,nav,curve,settle,levels,tap,documentEvents,globalEvents};
}
const desktop=harness();desktop.settle();
assert.deepEqual(desktop.levels(),[44,44,44,44,44]);
assert.ok(!/V(?!208(?:\s|$))/.test(desktop.curve.d),'resting line is flat');
for(let index=0;index<5;index++){
  desktop.bars[index].events.pointerenter({pointerType:'mouse'});desktop.settle();
  const heights=desktop.levels();
  assert.ok(heights[index]>93.9,'only active bar reaches full height');
  assert.equal(heights.filter(h=>h>93.9).length,1);
  for(let i=index+1;i<5;i++) assert.ok(heights[i]<heights[i-1],'right tail descends');
  for(let i=index-1;i>=0;i--) assert.ok(heights[i]<heights[i+1],'left tail descends');
  if(index===2){assert.ok(Math.abs(heights[0]-heights[4])<.01);assert.ok(Math.abs(heights[1]-heights[3])<.01);}
  desktop.bars[index].events.pointerleave();desktop.settle();
  desktop.levels().forEach(h=>assert.ok(Math.abs(h-44)<.01));
}
const mobile=harness({mobile:true});mobile.settle();
assert.equal(mobile.tap(mobile.bars[3]).prevented,true,'first tap previews');mobile.settle();
assert.equal(mobile.bars[3].classList.contains('is-active'),true);
assert.equal(mobile.tap(mobile.bars[3]).prevented,undefined,'second tap follows link');
assert.equal(mobile.tap(mobile.bars[2]).prevented,true,'different bar changes preview');mobile.settle();
assert.equal(mobile.bars[3].classList.contains('is-active'),false);
mobile.documentEvents.pointerdown({target:{}});mobile.settle();
assert.equal(mobile.bars.some(bar=>bar.classList.contains('is-active')),false);
const instant=harness({mobile:true,reduced:true});instant.settle();instant.tap(instant.bars[3]);
assert.equal(instant.settle(),1,'reduced-motion profile changes without tween');
console.log('Passed: equal rest, flat line, five descending profiles, centered symmetry, reversal, touch previews, second-tap navigation, dismissal, reduced motion.');
