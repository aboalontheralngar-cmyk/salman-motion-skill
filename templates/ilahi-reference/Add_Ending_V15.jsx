(function(){
function addEnding(master,poet,voice){
 var f=master.frameRate,end=Math.round(master.duration*f),hasNames=!!(poet||voice);
 var last=end+(hasNames?120:0),i;
 function fade(layer,a,b){
  var p=layer.property("ADBE Transform Group").property("ADBE Opacity");
  for(var k=0;k<=b-a;k++){
   var u=k/(b-a);
   p.setValueAtTime((a+k)/f,100*u*u*(3-2*u));
  }
 }
 function panel(name,col,a,b){
  var l=master.layers.addSolid(col,name,master.width,master.height,1,last/f);
  l.source.parentFolder=master.parentFolder;
  l.inPoint=a/f;l.outPoint=last/f;
  fade(l,a,b);
 }
 function finalName(src,role,delay,y){
  if(!src)return;
  var l=src.duplicate();l.locked=false;l.moveToBeginning();l.name="ختام | "+role;
  var at=end+delay;
  l.startTime=at/f;l.inPoint=at/f;l.outPoint=last/f;
  var tr=l.property("ADBE Transform Group"),p=tr.property("ADBE Position"),o=tr.property("ADBE Opacity");
  while(p.numKeys>0)p.removeKey(p.numKeys);
  while(o.numKeys>0)o.removeKey(o.numKeys);
  for(var k=0;k<=16;k++){
   var u=k/16,rest=Math.pow(1-u,3);
   p.setValueAtTime((at+k)/f,[master.width/2,y+12*rest]);
   o.setValueAtTime((at+k)/f,100*(1-rest));
  }
 }
 if(hasNames){
  master.duration=last/f;
  panel("انتقال من الدعاء",[.022,.047,.068],end-18,end-1);
  finalName(poet,"كلمات",0,voice?478:540);
  finalName(voice,"أداء",poet?5:0,poet?602:540);
 }
 panel("تلاشٍ إلى السواد",[0,0,0],last-36,last-5);
 master.workAreaStart=0;master.workAreaDuration=last/f;
}

var src=app.project.activeItem;
if(!(src instanceof CompItem)||src.width!==1920||src.height!==1080||Math.abs(src.frameRate-24)>.001||Math.abs(src.duration-154)>.02){
 alert("افتح تركيبة MASTER الأصلية ومدتها 02:34 قبل إضافة الخاتمة.");return;
}
var poet=0,voice=0,prayer=false;
for(var i=1;i<=src.numLayers;i++){
 var l=src.layer(i);if(l.matchName!=="ADBE Text Layer")continue;
 if(l.name==="الشاعر")poet=i;
 if(l.name==="المؤدي")voice=i;
 if(l.name.indexOf("الدعاء")===0)prayer=true;
}
if(!poet||!voice||!prayer){alert("تعذّر تحديد طبقات الشاعر والمؤدي والدعاء. افتح MASTER بالإعدادات الأصلية.");return;}
app.beginUndoGroup("الخاتمة • V15");
try{
 var target=src.duplicate();target.name=src.name+" • ختام V15";
 addEnding(target,target.layer(poet),target.layer(voice));
 for(i=1;i<=target.numLayers;i++)target.layer(i).selected=false;
 target.time=152.5;target.openInViewer();
}catch(err){alert("تعذّر إنشاء الخاتمة. بقيت التركيبة الأصلية محفوظة. "+err.toString());}finally{app.endUndoGroup();}
})();
