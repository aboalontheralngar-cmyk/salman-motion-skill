const fs = require('fs'), vm = require('vm'), assert = require('node:assert/strict');
const source = fs.readFileSync(process.argv[2] || 'international/editions/salman-motion-free/templates/intro_demo.jsx', 'utf8');
function execute(answers, options={}) {
  const result = {comps:[],alerts:[],begin:0,end:0};
  function property(name) {
    return {name, value:{}, keys:[], children:{}, setValue(v){this.value=v}, setValueAtTime(t,v){this.keys.push([t,v])}, property(n){return this.children[n] ||= property(n)}, addProperty(n){return this.property(n)}};
  }
  function layer(type,caption) {
    const p=property('layer'); p.type=type;p.caption=caption;p.sourceRectAtTime=()=>({left:-500,top:-50,width:1000,height:100});return p;
  }
  const app={project:options.noProject?null:{items:{addComp(name,w,h,aspect,duration,fps){
    if(options.fail)throw Error('synthetic host failure');
    const c={name,w,h,aspect,duration,fps,items:[],layers:{addText(caption){let l=layer('text',caption);c.items.push(l);return l},addShape(){let l=layer('shape');c.items.push(l);return l}}};result.comps.push(c);return c;
  }}},beginUndoGroup(){result.begin++},endUndoGroup(){result.end++}};
  vm.runInNewContext(source,{app,alert:s=>result.alerts.push(s),confirm:()=>answers.shift(),ParagraphJustification:{CENTER_JUSTIFY:1}});
  return result;
}
for (const portrait of [false,true]) {
  const r=execute([portrait,portrait,true]); assert.equal(r.alerts.length,0);assert.equal(r.begin,1);assert.equal(r.end,1);assert.equal(r.comps.length,1);
  const c=r.comps[0];assert.equal(c.w,portrait?1080:1920);assert.equal(c.h,portrait?1920:1080);assert.equal(c.duration,12);assert.equal(c.fps,30);assert.equal(c.items.length,9);
  assert.equal(c.items[0].name,"Background");assert.equal(c.items[2].caption,portrait?"ابدأ بحكاية":"Start with a story");
  for(const [i,l] of c.items.slice(1).entries()){const n=Math.floor(i/2);assert.equal(l.inPoint,[0,3,7,10][n]);assert.equal(l.outPoint,[3,7,10,12][n]);const o=l.property('ADBE Transform Group').property('ADBE Opacity').keys;assert.equal(o.length,4);assert.equal(o[0][1],0);assert.equal(o[3][1],0);assert.equal(o[3][0],l.outPoint);}
}
let r=execute([true,true,false]);assert.equal(r.comps.length,0);assert.equal(r.begin,0);assert.equal(r.end,0);
r=execute([], {noProject:true});assert.equal(r.alerts.length,1);assert.equal(r.begin,0);
r=execute([false,false,true], {fail:true});assert.equal(r.alerts.length,1);assert.equal(r.begin,1);assert.equal(r.end,1);
console.log('5 mock-host cases passed: landscape, portrait, cancellation, missing project, host error. Not an AE runtime test.');
