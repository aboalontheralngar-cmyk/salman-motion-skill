// Node simulation only. No AE, font, media or rendering checks. Uses in-memory file stubs.
const path=require('path'), fixtures=path.join(__dirname,'../templates/ilahi-reference');
const fs=require('fs'),vm=require('vm'),assert=require('assert'),src=fs.readFileSync(path.join(fixtures,'Ilahi_V15.jsx'),'utf8')
const root='mock-project',images={}
for(let test=0;test<4;test++){
let inputs=[],checks=[],buttons=[],comps=[],alerts=[],expressions=[],textLayers=[],markers=[],folders=[]
function ui(t,_,s,o){this.text=s;this.add=(...args)=>new ui(...args);if(t==='edittext')inputs.push(this);if(t==='button')buttons.push(this);if(t==='checkbox')checks.push(this);this.close=()=>{};this.show=()=>{if(String(_).includes('نقل الإعدادات')){assert.equal(JSON.parse(inputs.at(-1).text).wind,true);return 0}if(test===3)return 0;
const supplied=fs.readFileSync(path.join(fixtures,'Salman_Shubbak.json'),'utf8'),orig=JSON.parse(supplied);
let saved='',f={name:'preset.json',fsName:'preset.json',open(){return true},write(v){saved=v;return true},seek(){},read(){return this.encoding==='BINARY'?Buffer.from(saved,'utf8').toString('latin1'):saved},close(){}};
File.saveDialog=File.openDialog=()=>f;
let save=buttons.find(b=>b.text.includes('Save')),load=buttons.find(b=>b.text.includes('Import'));
assert.equal(inputs[2].text,orig.lyricist);assert.equal(inputs[3].text,orig.vocalist)
save.onClick();assert(alerts.pop().includes('تم حفظ'));assert.deepEqual(JSON.parse(saved),{...orig,preset:'Ilahi-V15'});
for(let str of [saved,supplied,supplied.replace(/\n /g,'\\\n&#x20; '),supplied.replace('true','"true"'),supplied.replace('true','1')]){
 saved=str;checks[0].value=false;inputs[2].text='';load.onClick();let alert=alerts.pop();assert(alert.includes('تم استيراد'),alert);assert.equal(checks[0].value,true);assert.equal(inputs[2].text,orig.lyricist);
}

let sample=supplied;
for(let bytes of [Buffer.from(sample),Buffer.from('\uFEFF'+supplied),Buffer.from('\uFEFF'+supplied,'utf16le'),Buffer.from('\uFEFF'+supplied,'utf16le').swap16(),Buffer.from('~~~json\n'+supplied+'\n~~~'),Buffer.from(JSON.stringify(supplied)),Buffer.from(supplied.replace(/\n/g,'\r\n').replace(/"/g,'“')),Buffer.from(supplied.replace('V14','V12')),Buffer.from(supplied.replace('V14','V13'))]){
 f.read=()=>bytes.toString('latin1');inputs[2].text='';checks[0].value=false;load.onClick();let status=alerts.pop();assert(status.includes('تم استيراد'),status);assert.equal(inputs[2].text,orig.lyricist);assert(checks[0].value);
}
for(let bad of ['','{"wind":false','{"wind":true,"wind":false}','{"titleText":"x"};alert(1)']){
 f.read=()=>bad;load.onClick();let status=alerts.pop();assert(!status.includes('تم استيراد'));assert.equal(inputs[2].text,orig.lyricist)
}
if(test===2){
 File.saveDialog=()=>{throw Error('Permission denied')};
 save.onClick();assert(settings.head);inputs[2].text='';checks[0].value=false;
 buttons.find(b=>b.text==='استرجاع آخر حفظ').onClick();assert.equal(inputs[2].text,orig.lyricist);assert(checks[0].value);assert(alerts.pop().includes('استرجاع'));
}
if(test===1){inputs[0].text='عنوان جديد';inputs[1].text='وصف جديد';inputs[8].text='-12'}
if(test===2){inputs[8].text='12';for(let c of checks)c.value=false}
buttons.find(b=>b.text==='إنشاء المونتاج').onClick();return 1}}
function Folder(p){return {fsName:p,exists:true}}
function File(p){return {fsName:p,parent:{fsName:root},exists:true,get length(){return images[p]?.length},open(){throw Error('File write disabled')},write(x){images[p]+=x},close(){}}}
function prop(){let children={};return {value:{},numProperties:0,property(s){return children[s]??=prop()},addProperty(s){this.numProperties++;return prop()},setValue(v){this.value=v},setValueAtTime(t,v){assert(t>=0&&t<=159)},set expression(v){new Function(v);expressions.push(v)}}}
function comp(name,width,height,par,duration,frameRate){let layers=[];function layer(o){let p=prop();p.property("ADBE Text Properties").property("ADBE Text Document").value={text:o,characterRange:()=>({})};Object.assign(p,{source:o,duplicate:()=>layer(o),moveToBeginning(){},sourceRectAtTime(){return {left:-500,top:-90,width:800+String(o).length*14,height:String(o).length%3*20+92}}});layers.unshift(p);return p}
let cx={name,width,height,duration,frameRate,all:layers,layers:{add:layer,addShape:()=>layer(null),addSolid:()=>layer({}),addText:(s)=>{let l=layer(s);textLayers.push(l);return l}},markerProperty:{setValueAtTime(t,m){markers.push(t)}},openInViewer(){}};comps.push(cx);return cx}
let settings={};let app={settings:{haveSetting:(s,k)=>k in settings,getSetting:(s,k)=>settings[k],saveSetting:(s,k,v)=>{assert(v.length<=1200);settings[k]=v}},fonts:{allFonts:[[{postScriptName:'Amiri-Bold'}]]},beginUndoGroup(){},endUndoGroup(){},project:{items:{addComp:comp,addFolder:()=>({})},importFile:o=>({width:1280,height:720,duration:154,path:o.f.fsName})}}
vm.runInNewContext(src,{$:{fileName:path.join(fixtures,'Ilahi_V15.jsx')},app,File,Folder,Window:ui,MarkerValue:function(){},ImportOptions:function(f){this.f=f},alert:s=>alerts.push(s),ParagraphJustification:{CENTER_JUSTIFY:1},BlendingMode:{SCREEN:2,SOFT_LIGHT:3}})
if(test===3){assert(!comps.length);continue}
assert(alerts.length===1&&alerts[0].startsWith('تم إنشاء')&&!alerts[0].includes('\n'),alerts.join(' '));assert.equal(markers.length,33);assert.equal(comps[0].duration,159);assert.equal(comps[0].workAreaDuration,159);assert.equal(comps[0].all.filter(l=>l.name?.startsWith('ختام')).length,2)
const doc=l=>l.property("ADBE Text Properties").property("ADBE Text Document").value,sc=l=>l.property("ADBE Transform Group").property("ADBE Scale").value[0];
let verses=textLayers.filter(l=>/^\d\d /.test(l.name));assert.equal(verses.length,33);assert.equal(new Set(verses.map(sc)).size,1);assert(verses.every(l=>doc(l).fontSize===100.5));assert.equal(doc(textLayers.find(l=>l.name.startsWith('الدعاء'))).text.split("\r").length,3)

function bounds(l){let p=l.property("ADBE Transform Group"),k=p.property("ADBE Scale").value[0]/100,y=p.property("ADBE Position").value[1];let h=l.sourceRectAtTime().height/2;return [y-k*h,y+k*h]}
for(let x of textLayers)for(let y of textLayers)if(x!==y&&x.inPoint<y.outPoint&&y.inPoint<x.outPoint){let a=bounds(x),b=bounds(y);assert(a[1]+20<b[0]||b[1]+20<a[0],x.name+' '+y.name)}

assert.equal(textLayers.length,[37,38,37][test]);assert(textLayers.every(l=>!l.source.includes('\n')))
if(test===1){assert.equal(textLayers.at(-1).source,'عنوان جديد');assert.equal(textLayers.at(-2).source,'وصف جديد')}
let all=comps[1].all.filter(l=>l.source?.path)
for(let f=0;f<3696;f++){let visible=all.filter(l=>f>=l.inPoint*24&&f<l.outPoint*24);assert.equal(visible.length,1);if([[374,487],[778,894],[3154,3267],[3358,3481]].some(([a,b])=>f>=a&&f<b))assert(visible[0].source.path.endsWith('.jpg'))}
assert.equal(Object.keys(images).length,0);console.log("PASS",test,markers.length,all.length)}



// Verify a separate duplicate for the ending and a true black endpoint.
{
const fs=require("fs"),vm=require("vm"),assert=require("assert")
function layer(name,comp){let props={};return {name,matchName:"ADBE Text Layer",source:{},moveToBeginning(){},duplicate(){let l=layer(name,comp);comp.l.unshift(l);return l},property(n){if(!props[n])props[n]={property:this.property,keys:[],setValueAtTime(t,v){this.keys.push([t,v])}};return props[n]}}}
let copy
class CompItem{constructor(){this.name="MASTER";this.frameRate=24;this.duration=154;this.width=1920;this.height=1080;this.l=["الشاعر","المؤدي","الدعاء | كتلة واحدة"].map(n=>layer(n,this));this.layers={addSolid:(color,name)=>{let l=layer(name,this);this.l.unshift(l);return l}}}get numLayers(){return this.l.length}layer(n){return this.l[n-1]}duplicate(){return copy=new CompItem()}openInViewer(){}}
const original=new CompItem()
vm.runInNewContext(fs.readFileSync(path.join(fixtures,'Add_Ending_V15.jsx'),'utf8'),{CompItem,app:{project:{activeItem:original},beginUndoGroup(){},endUndoGroup(){}},alert:s=>{throw Error(s)}})
assert.equal(original.duration,154);assert.equal(copy.duration,159);assert.equal(copy.numLayers,7);assert.equal(copy.workAreaDuration,159)
let keys=copy.layer(1).property("ADBE Transform Group").property("ADBE Opacity").keys
assert(keys.every(([t,v],i)=>!i||v>=keys[i-1][1]));assert.equal(keys.at(-1)[1],100);assert.equal(keys.at(-1)[0]*24,3811);console.log("PASS",copy.l.map(l=>l.name))

}
