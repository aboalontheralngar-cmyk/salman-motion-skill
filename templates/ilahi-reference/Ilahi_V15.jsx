(function(){
var SalmanMotionSetup = (function () {
    function clean(v) { return String(v === undefined || v === null ? "" : v).replace(/^\s+|\s+$/g, ""); }
    function number(v) {
        var a = "٠١٢٣٤٥٦٧٨٩", b = "۰۱۲۳۴۵۶۷۸۹", t = clean(v), i;
        if (!t.length) return NaN;
        for (i = 0; i < 10; i++) {
            t = t.split(a.charAt(i)).join(String(i));
            t = t.split(b.charAt(i)).join(String(i));
        }
        return Number(t.replace(/٫/g, "."));
    }
    function validate(c, req) {
        req = req || {};
        var e = [];
        if (!c.fontPS) e.push("أدخل اسم PostScript للخط.");
        if (!isFinite(c.offset) || c.offset < -5 || c.offset > 5) e.push("إزاحة النص بين -5 و5 ثوانٍ.");
        if (!isFinite(c.motion) || c.motion < 0.5 || c.motion > 2) e.push("قوة الحركة بين 0.5 و2.");
        if (!isFinite(c.width) || c.width < 16 || c.width > 30000 || c.width % 1) e.push("عرض صحيح بين 16 و30000.");
        if (!isFinite(c.height) || c.height < 16 || c.height > 30000 || c.height % 1) e.push("ارتفاع صحيح بين 16 و30000.");
        if (!isFinite(c.fps) || c.fps < 1 || c.fps > 120) e.push("معدل إطارات بين 1 و120.");
        if (req.audio && !c.audioPath) e.push("اختر ملف الصوت.");
        if (req.images && !c.imagesPath) e.push("اختر مجلد الصور.");
        if (req.timing && !c.timingPath) e.push("اختر ملف التوقيت.");
        if (c.audioPath && !new File(c.audioPath).exists) e.push("ملف الصوت غير موجود.");
        if (c.imagesPath && !new Folder(c.imagesPath).exists) e.push("مجلد الصور غير موجود.");
        if (c.timingPath && !new File(c.timingPath).exists) e.push("ملف التوقيت غير موجود.");
        if (c.outputPath && !/\.aep$/i.test(c.outputPath)) e.push("اسم مشروع الإخراج ينتهي بـ .aep.");
        if (c.outputPath && new File(c.outputPath).exists) e.push("اختر اسم مشروع جديدًا؛ الملف موجود بالفعل.");
        if (req.output && !c.outputPath) e.push("اختر مسار حفظ جديدًا.");
        return e;
    }
    function installedFonts() {
        var out = [], seen = {}, groups, i, j, ps;
        try {
            groups = app.fonts.allFonts;
            for (i = 0; i < groups.length; i++) for (j = 0; j < groups[i].length; j++) {
                ps = String(groups[i][j].postScriptName || "");
                if (ps && !seen["f_" + ps]) { seen["f_" + ps] = true; out.push(ps); }
            }
        } catch (ignored) {}
        out.sort(); return out;
    }
    return {clean:clean,number:number,installedFonts:installedFonts};
})();

var fps=24,W=1920,H=1080,D=154, rows=[
 {
  "text": "إلهي كُن بإخواني لطيفًا",
  "a": 0,
  "b": 75,
  "size": 145.5,
  "accent": 3
 },
 {
  "text": "صُوَرٌ وَثَائِقِيَّةٌ وَمَشَاهِدُ مُوَلَّدَةٌ",
  "a": 5,
  "b": 75,
  "size": 34.5,
  "accent": 0
 },
 {
  "text": "إلهي كُن بإخواني لطيفًا",
  "a": 74,
  "b": 174,
  "size": 100.5,
  "accent": 0
 },
 {
  "text": "فإنَّ الحالَ قد أضحى مُخيفًا",
  "a": 174,
  "b": 276,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "فلا بيتٌ يقيهم من شتاءٍ",
  "a": 276,
  "b": 378,
  "size": 100.5,
  "accent": -1
 },
 {
  "text": "ولا ماءً يرونَ ولا رغيفًا",
  "a": 378,
  "b": 479,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "عدوُّهمُ اللعينُ طغى عليهم",
  "a": 479,
  "b": 581,
  "size": 100.5,
  "accent": -1
 },
 {
  "text": "وجارُهمُ القريبُ غدا ضعيفًا",
  "a": 581,
  "b": 682,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "وجمعُ المسلمين كثيرُ عَدٍّ",
  "a": 682,
  "b": 782,
  "size": 100.5,
  "accent": -1
 },
 {
  "text": "ولكنْ كالغُثاءِ يُرى لفيفًا",
  "a": 782,
  "b": 886,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "فهاهم أهلُ غزَّتنا جياعٌ",
  "a": 886,
  "b": 988,
  "size": 100.5,
  "accent": 2
 },
 {
  "text": "ونحنُ على ملاهينا عُكوفًا",
  "a": 988,
  "b": 1088,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "صفوفٌ في ملاعبنا إذا ما",
  "a": 1088,
  "b": 1192,
  "size": 100.5,
  "accent": 0
 },
 {
  "text": "غدا موتى أحبَّتنا صفوفًا",
  "a": 1192,
  "b": 1293,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "ولا يُنجيهمُ إلّاكَ يا مَن",
  "a": 1293,
  "b": 1395,
  "size": 100.5,
  "accent": 2
 },
 {
  "text": "تَسمّى ناصرًا عدلًا رؤوفًا",
  "a": 1395,
  "b": 1496,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "فعجِّل يا كريمُ بكشفِ كربٍ",
  "a": 1496,
  "b": 1598,
  "size": 100.5,
  "accent": 2
 },
 {
  "text": "فإنَّ الكربَ قد بلغَ السُّقوفا",
  "a": 1598,
  "b": 1698,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "أغِثهم يا كريمُ وكن مُعينًا",
  "a": 1698,
  "b": 1800,
  "size": 100.5,
  "accent": 0
 },
 {
  "text": "لهم وأقِم بهم دينًا حنيفًا",
  "a": 1800,
  "b": 1903,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "وأهلِك كلَّ خوّانٍ أثيمٍ",
  "a": 1903,
  "b": 2004,
  "size": 100.5,
  "accent": -1
 },
 {
  "text": "ودمِّر ظالمًا عِلجًا عنيفًا",
  "a": 2004,
  "b": 2105,
  "size": 100.5,
  "accent": 3
 },
 {
  "text": "بكَ اللهمَّ وحدَكَ كلُّ نصرٍ",
  "a": 2105,
  "b": 2210,
  "size": 100.5,
  "accent": 1
 },
 {
  "text": "وكم أضحى الشديدُ بكم خفيفًا",
  "a": 2210,
  "b": 2313,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "وفي خيرِ العبادِ لنا ائتساءٌ",
  "a": 2313,
  "b": 2411,
  "size": 100.5,
  "accent": 2
 },
 {
  "text": "فكم قد كان للضُّعفا حليفًا",
  "a": 2411,
  "b": 2513,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "عليه من الكريمِ صلاةُ صدقٍ",
  "a": 2513,
  "b": 2615,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "مدى ما كان مِعوانًا عطوفًا",
  "a": 2615,
  "b": 2717,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "مدى ما كان مِعوانًا عطوفًا",
  "a": 2717,
  "b": 2854,
  "size": 112.5,
  "accent": 4
 },
 {
  "text": "إلهي كُن بإخواني لطيفًا",
  "a": 2854,
  "b": 2954,
  "size": 100.5,
  "accent": 0
 },
 {
  "text": "فإنَّ الحالَ قد أضحى مُخيفًا",
  "a": 2954,
  "b": 3056,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "فلا بيتٌ يقيهم من شتاءٍ",
  "a": 3056,
  "b": 3158,
  "size": 100.5,
  "accent": 1
 },
 {
  "text": "ولا ماءً يرونَ ولا رغيفًا",
  "a": 3158,
  "b": 3259,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "فلا بيتٌ يقيهم من شتاءٍ",
  "a": 3259,
  "b": 3362,
  "size": 100.5,
  "accent": 1
 },
 {
  "text": "ولا ماءً يرونَ ولا رغيفًا",
  "a": 3362,
  "b": 3473,
  "size": 100.5,
  "accent": 4
 },
 {
  "text": "اللهم كن لأهلنا في غزة عونًا ونصيرًا،",
  "a": 3475,
  "b": 3696,
  "size": 91.5,
  "accent": 4
 },
 {
  "text": "واحفظهم بحفظك، واربط على قلوبهم،",
  "a": 3485,
  "b": 3696,
  "size": 78.0,
  "accent": -1
 },
 {
  "text": "وفرّج كربهم",
  "a": 3495,
  "b": 3696,
  "size": 90.0,
  "accent": 1
 }
], pics=[
 {
  "a": 373,
  "b": 488,
  "name": "صفوف الأوعية",
  "url": "https://israelpolicyforum.org/the-jabalia-campaign-what-it-means-for-the-direction-of-the-gaza-war/",
  "len": 128672,
  "id": "Still_a6543c239e21f4"
 },
 {
  "a": 778,
  "b": 894,
  "name": "وقت اللعب",
  "url": "https://indogamers.com/lifestyle/49167/24022025/5-tips-sederhana-memilih-tv-untuk-ps5-yang-tepat",
  "len": 79090,
  "id": "Still_eb25fb20761ff5"
 },
 {
  "a": 3153,
  "b": 3268,
  "name": "انتظار المياه",
  "url": "https://concernusa.org/where-we-work/gaza/",
  "len": 124956,
  "id": "Still_72dbbd156b2727"
 },
 {
  "a": 3357,
  "b": 3483,
  "name": "الصنبور",
  "url": "https://www.dailysabah.com/world/mid-east/with-gaza-aid-stalled-un-warns-of-even-more-hellish-scenario",
  "len": 67510,
  "id": "Still_2aa5765cb523b9"
 }
], fonts=SalmanMotionSetup.installedFonts(), clean=SalmanMotionSetup.clean,num=SalmanMotionSetup.number,notes=[],base=File($.fileName).parent, assets;
function setup(){
 var win=new Window("dialog","إلهي كن بإخواني لطيفًا   |   V15   •   1920 × 1080");
 win.alignChildren="fill";
 var tabs=win.add("tabbedpanel");tabs.preferredSize=[590,406];tabs.alignChildren="fill";
 function page(label){var p=tabs.add("tab",undefined,label);p.orientation="column";p.alignChildren="fill";p.margins=14;return p;}
 var info=page("المقدمة"),style=page("النص والحركة"),fx=page("المؤثرات"),end=page("الدعاء");
 function field(p,name,str,w){var g=p.add("group");g.alignment="right";var t=g.add("edittext",undefined,str);t.preferredSize=[w||390,27];g.add("statictext",undefined,name);return t;}
 function check(p,name,def){var c=p.add("checkbox",undefined,name);c.value=def;return c;}
 var title=field(info,"عنوان العمل",rows[0].text),sub=field(info,"السطر التوضيحي",rows[1].text),poet=field(info,"اسم الشاعر",""),voice=field(info,"اسم المؤدي","");
 info.add("statictext",undefined,"اترك السطر الاختياري فارغًا لإخفائه. كل شطر طبقة نص مستقلة في MASTER.");
 info.add("statictext",undefined,"حفظ JSON يكتب ملفًا في المكان الذي تختاره. إنشاء المشروع لا يكتب ملفات.");
 var wind=check(info,"رياح البداية",true);
 var face=field(style,"خط الأبيات","Amiri-Bold",305),head=field(style,"خط العنوان","ArefRuqaa-Bold",305);
 if(fonts.length){
 var list=style.add("dropdownlist",undefined,fonts);list.preferredSize=[460,24];list.selection=0;
 var g=style.add("group");g.add("button",undefined,"تطبيق على الأبيات").onClick=function(){if(list.selection)face.text=list.selection.text;};
 g.add("button",undefined,"تطبيق على العنوان").onClick=function(){if(list.selection)head.text=list.selection.text;};
 }
 var sz=field(style,"حجم الأبيات  (٤٠ – ١٦٠)","100.5",90),hs=field(style,"حجم العنوان  (٦٠ – ٢٢٠)","145.5",90),offset=field(style,"إزاحة الأبيات بالإطارات  (−١٢ إلى ١٢)","0",90);
 var move=check(style,"ظهور تدريجي كلمة بكلمة بحركة النسخة المصدّرة",true),gold=check(style,"تمييز الكلمات بالذهبي",true),rev=check(style,"عكس ترتيب الحركة إذا ظهر من اليسار في إصدارك",false);
 var labels=["ظل الكتابة","مطر خفيف في مشاهد البرد والخيام","ضباب خفيف مع المطر","ذرات ضوء متطايرة","لمعات العدسة","وهج ضوئي متحرك","حركة كاميرا إضافية هادئة","تلوين سينمائي إضافي","طيف الصوت أسفل الشاشة"];
 var boxes=[],k;for(k=0;k<labels.length;k++)boxes.push(check(fx,labels[k],k===0));
 var power=field(fx,"قوة المؤثرات الإضافية  (١٠ – ١٥٠ ٪)","75",75);
 fx.add("statictext",undefined,"هذه الإضافات مستقلة عن التلوين والحركة المدمجين في فيديو V5.");
 var dua=[];for(k=0;k<3;k++)dua.push(field(end,"سطر "+(k+1),rows[35+k].text));
 end.add("statictext",undefined,"يمكن تعديل الدعاء وبقية النصوص بأداة الكتابة بعد الإنشاء.");
 var keys=["titleText","subtitle","lyricist","vocalist","lyricsFont","titleFont","lyricsSize","titleSize","shiftFrames","strength","prayer1","prayer2","prayer3","wind","motion","gold","reverse","enableShadow","rain","mist","dust","lens","glow","enableCam3D","enableGrade","enableWaves"];
 var controls=[title,sub,poet,voice,face,head,sz,hs,offset,power,dua[0],dua[1],dua[2],wind,move,gold,rev].concat(boxes);
 var presets=win.add("group");presets.alignment="center";
 var save=presets.add("button",undefined,"حفظ الإعدادات  •  Save Preset");
 var restore=presets.add("button",undefined,"استيراد  •  Import Preset");
 function quote(v){return '"'+String(v).replace(/["\\\x00-\x1f]/g,function(ch){return "\\u"+("0000"+ch.charCodeAt(0).toString(16)).slice(-4);})+'"';}
 function pack(){
  var lines=['  "preset": "Ilahi-V15"'];
  for(var j=0;j<keys.length;j++){
   var v=j>=13?String(!!controls[j].value):(j>=6&&j<=9?String(num(controls[j].text)):quote(controls[j].text));
   lines.push("  "+quote(keys[j])+": "+v);
  }
  return "{\n"+lines.join(",\n")+"\n}";
 }
 function readPreset(f){
  if(f.length>131072)throw Error("الملف أكبر من 128 كيلوبايت. اختر ملف الإعدادات فقط.");
  if(!f.open("r"))throw Error("تعذرت قراءة الملف. اختر نسخة محلية من JSON.");
  var b;
  try{f.encoding="BINARY";f.seek(0,0);b=f.read();}finally{f.close();}
  if(!b.length)throw Error("ملف الإعدادات فارغ. اختر ملفًا آخر.");
  var x=b.charCodeAt(0),y=b.charCodeAt(1),le=x===255&&y===254,be=x===254&&y===255,j,t="";
  if(le||be||x===0||y===0){
   if(b.length%2)throw Error("ملف UTF-16 غير مكتمل");
   var little=le||y===0;
   for(j=le||be?2:0;j<b.length;j+=2){
    var a=b.charCodeAt(j),c=b.charCodeAt(j+1);
    t+=String.fromCharCode(little?a+c*256:a*256+c);
   }
   return t;
  }
  var hex="0123456789ABCDEF",parts=[];
  for(j=0;j<b.length;j++){
   var code=b.charCodeAt(j);
   if(code>255)return b;
   parts.push(code<128&&code!==37?b.charAt(j):"%"+hex.charAt(code>>4)+hex.charAt(code&15));
  }
  try{return decodeURIComponent(parts.join(""));}catch(bad){throw Error("تعذر فك الترميز. احفظ الملف بصيغة UTF-8 أو UTF-16.");}
 }
 function parseFlat(raw){
  var s=String(raw).replace(/\r\n?/g,"\n").replace(/[\uFEFF\u200B\u200E\u200F\u061C\u202A-\u202E\u2066-\u2069]/g,"");
  s=s.replace(/^[\s\u00a0]+|[\s\u00a0]+$/g,"").replace(/^~~~json\s*/i,"").replace(/\s*~~~$/,"");
  var fence=String.fromCharCode(96,96,96);
  if(s.substr(0,3)===fence&&s.slice(-3)===fence)s=s.slice(3,-3).replace(/^json/i,"");
  s=s.replace(/\\[ \t]*\n/g,"\n").replace(/(^|\n)[ \t]*(?:&#x20;|&#32;|&nbsp;)+/gi,"$1 ").replace(/[\u201C\u201D]/g,'"');
  var i=0,out={},fieldName="";
  function fail(msg){
   var before=s.substring(0,i),line=before.split("\n").length;
   throw Error((msg||"خطأ في بنية JSON")+" • السطر "+line+(fieldName?" • "+fieldName:""));
  }
  function space(){while(i<s.length&&/[\s\u00A0]/.test(s.charAt(i)))i++;}
  function quoted(){
   if(s.charAt(i)!=='"')fail("علامة اقتباس مفقودة");i++;
   var r="";
   while(i<s.length){
    var ch=s.charAt(i++);if(ch==='"')return r;
    if(ch==="\\"){
     if(i>=s.length)fail("نهاية النص غير مكتملة");
     ch=s.charAt(i++);
     if(ch==="u"){
      var h=s.substr(i,4);if(!/^[a-f0-9]{4}$/i.test(h))fail("ترميز حرف غير صحيح");
      r+=String.fromCharCode(parseInt(h,16));i+=4;
     }else{
      var pos='"\\/bfnrt'.indexOf(ch);if(pos<0)fail("رمز هروب غير معروف");
      r+='"\\/\b\f\n\r\t'.charAt(pos);
     }
    }else{if(ch.charCodeAt(0)<32)fail("سطر داخل نص غير مغلق");r+=ch;}
   }
   fail("نص غير مغلق");
  }
  space();if(i===s.length)fail("الملف فارغ");
  if(s.charAt(i)==='"'){var inner=quoted();space();if(i!==s.length||!(/^\s*\{/.test(inner)))fail("المطلوب كائن إعدادات JSON");return parseFlat(inner);}
  if(s.charAt(i)!=="{")fail("اختر ملف إعدادات يبدأ بقوس {");i++;
  while(i<s.length){
   space();if(s.charAt(i)==="}")break;
   fieldName=quoted();var key="p_"+fieldName;
   if(typeof out[key]!=="undefined")fail("حقل مكرر");
   space();if(s.charAt(i)!==":")fail("توقّعت : بعد اسم الحقل");i++;space();
   if(s.charAt(i)==='"')out[key]=quoted();
   else{
    var begin=i;while(i<s.length&&!/[\s\u00a0,}]/.test(s.charAt(i)))i++;
    var val=s.substring(begin,i);
    if(val==="true"||val==="false")out[key]=val;
    else if(/^-?[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?$/.test(val))out[key]=Number(val);
    else fail("تحقق من القيمة بعد اسم الحقل");
   }
   space();if(s.charAt(i)==="}")break;
   if(s.charAt(i)!==",")fail("فاصلة مفقودة أو نهاية ملف ناقصة");i++;
  }
  if(s.charAt(i)!=="}")fail("قوس الإغلاق مفقود");i++;space();
  if(i!==s.length)fail("يوجد نص بعد نهاية الإعدادات");
  return out;
 }
 function applyPreset(p){
  var old=p.p_preset===undefined;
  if(!old&&p.p_preset!=="Ilahi-V08"&&p.p_preset!=="Ilahi-V09"&&p.p_preset!=="Ilahi-V10"&&p.p_preset!=="Ilahi-V11"&&p.p_preset!=="Ilahi-V12"&&p.p_preset!=="Ilahi-V13"&&p.p_preset!=="Ilahi-V14"&&p.p_preset!=="Ilahi-V15"&&p.p_preset!=="Ilahi-V07")throw Error("إصدار الإعدادات غير مدعوم");
  if(old){
   if(p.p_titleText===undefined&&p.p_lyricsFont===undefined)throw Error("اختر ملف إعدادات إلهي أو أمامك دار");
   p.p_rain=p.p_mist=p.p_enableRainMist;p.p_dust=p.p_lens=p.p_glow=p.p_enableLightSparkles;
  }
  var vals=[],lo=[40,60,-12,10],hi=[160,220,12,150],j;
  for(j=0;j<keys.length;j++){
   var v=p["p_"+keys[j]];
   if(v===undefined&&old)continue;
   if(v===undefined)throw Error("حقل مفقود "+keys[j]);
   var kind="string";
   if(j>=13){
    var flag=clean(String(v)).toLowerCase();
    if(flag==="true"||flag==="1")v=true;
    else if(flag==="false"||flag==="0")v=false;
    else throw Error("قيمة منطقية غير صالحة "+keys[j]);
    kind="bool";
   }else if(j>=6&&j<=9){kind="number";v=num(String(v));}
   else if(typeof v!=="string")throw Error("نص غير صالح "+keys[j]);
   if(kind=="number"&&(!(v>=lo[j-6]&&v<=hi[j-6])||(j===8&&v!==Math.round(v))))throw Error("راجع نطاق "+keys[j]);
   if(kind=="string"&&((j===0||j===4||j===5)&&!clean(v)||/[\r\n]/.test(v)))throw Error("راجع "+keys[j]);
   vals[j]=v;
  }
  for(j=0;j<keys.length;j++)if(vals[j]!==undefined){if(j>=13)controls[j].value=vals[j];else controls[j].text=String(vals[j]);}
  if(old)alert("استُوردت الحقول المشتركة فقط. بقي الصوت وتزامن الأنشودة والدعاء كما هي.");
 }
 var remember=presets.add("button",undefined,"استرجاع آخر حفظ");
 var transfer=presets.add("button",undefined,"نقل JSON");
 var section="Ilahi_LastPreset";
 function backup(body){
  try{
   var db=app.settings,old=db.haveSetting(section,"head")?db.getSetting(section,"head"):"";
   var bank=old.charAt(0)==="A"?"B":"A",raw=encodeURIComponent(body),count=Math.ceil(raw.length/1100),j;
   if(count>500)return false;
   for(j=0;j<count;j++){
    var part=raw.substr(j*1100,1100);
    db.saveSetting(section,bank+j,part);
    if(db.getSetting(section,bank+j)!==part)return false;
   }
   db.saveSetting(section,"head",bank+count);return db.getSetting(section,"head")===bank+count;
  }catch(unavailable){return false;}
 }
 remember.onClick=function(){
  try{
   var db=app.settings;if(!db.haveSetting(section,"head")){alert("لا توجد نسخة محفوظة بعد.");return;}
   var tag=db.getSetting(section,"head"),n=Number(tag.substring(1)),raw="";
   if(!/^[AB]\d+$/.test(tag)||n<1||n>500)throw Error("تعذر قراءة النسخة");
   for(var j=0;j<n;j++)raw+=db.getSetting(section,tag.charAt(0)+j);
   applyPreset(parseFlat(decodeURIComponent(raw)));alert("تم استرجاع آخر إعدادات محفوظة داخل البرنامج.");
  }catch(e){alert(e.toString());}
 };
 function bridge(body,msg){
  var d=new Window("dialog","نقل الإعدادات • JSON");d.alignChildren="fill";
  d.add("statictext",undefined,msg);
  d.add("statictext",undefined,"للحفظ خارج البرنامج انسخ النص باستخدام Ctrl+A ثم Ctrl+C");
  d.add("statictext",undefined,"افتح Ilahi_Save.html في Chrome والصق النص واختر مكان الحفظ.");
  var area=d.add("edittext",undefined,body,{multiline:true,scrolling:true});area.preferredSize=[520,240];
  var group=d.add("group");
  group.add("button",undefined,"إغلاق",{name:"cancel"});
  group.add("button",undefined,"استيراد النص الملصق").onClick=function(){
   try{applyPreset(parseFlat(area.text));d.close(1);}catch(err){alert(err.toString());}
  };
  area.active=true;d.show();
 }
 transfer.onClick=function(){bridge(valid()?pack():"","يمكنك أيضًا لصق إعدادات سابقة هنا لاستيرادها.");};
 function canWrite(){
  try{
   if(app.preferences.havePref("Main Pref Section","Pref_SCRIPTING_FILE_NETWORK_SECURITY"))
    return app.preferences.getPrefAsLong("Main Pref Section","Pref_SCRIPTING_FILE_NETWORK_SECURITY")!==0;
  }catch(ignore){}
  return true;
 }
 save.onClick=function(){
  if(!valid())return;
  var body=pack(),f;
  try{parseFlat(body);}catch(e){alert(e.toString());return;}
  try{
   if(!canWrite())throw Error("الكتابة معطلة");
   f=File.saveDialog("اختر مكان حفظ الإعدادات","JSON:*.json");if(!f)return;
   if(!/\.json$/i.test(f.name)){f=File(f.fsName+".json");if(f.exists&&!confirm("هل تريد استبدال الملف الموجود؟"))return;}
   f.encoding="UTF-8";if(!f.open("w"))throw Error("تعذر فتح الملف");
   try{if(!f.write(body))throw Error("تعذرت الكتابة");}finally{f.close();}
   f.encoding="UTF-8";if(!f.open("r"))throw Error("تعذر فحص الملف");
   var readBack;try{readBack=f.read();}finally{f.close();}
   if(String(readBack).replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n")!==body)throw Error("لم يتطابق الملف");
   backup(body);alert("تم حفظ الإعدادات والتحقق من الملف\n"+f.fsName);
  }catch(err){
   var ok=backup(body);
   bridge(body,(ok?"حُفظت نسخة داخل البرنامج. ":"")+(f?"تعذّر تأكيد حفظ الملف على القرص.":"لم يُحفظ ملف خارجي. إذن الكتابة غير متاح."));
  }
 };
 restore.onClick=function(){
  try{
   var f=File.openDialog("استيراد الإعدادات","JSON:*.json",false);if(!f)return;
   var text=readPreset(f);
   applyPreset(parseFlat(text));tabs.selection=info;
   alert("تم استيراد الإعدادات من "+f.name);
  }catch(err){alert(err.toString());}
 };

 var defaults=["إلهي كُن بإخواني لطيفًا", "", "د. ماجد الشيبة", "سلمان النجار", "Shubbak-Bold", "Shubbak-Black", 100.5, 145.5, 0, 75, "اللهم كن لأهلنا في غزة عونًا ونصيرًا،", "واحفظهم بحفظك، واربط على قلوبهم،", "وفرّج كربهم", true, true, true, false, true, true, true, true, false, false, true, true, false];
 for(var z=0;z<controls.length;z++){if(z>=13)controls[z].value=defaults[z];else controls[z].text=String(defaults[z]);}
 tabs.selection=info;
 var b=win.add("group"),result=null;b.alignment="right";b.add("button",undefined,"إلغاء",{name:"cancel"});
 var ok=b.add("button",undefined,"إنشاء المونتاج",{name:"ok"});
 function valid(){
 var s=num(sz.text),h=num(hs.text),f=num(offset.text),p=num(power.text);
 if(!(s>=40&&s<=160&&h>=60&&h<=220&&Math.abs(f)<=12&&Math.round(f)===f&&p>=10&&p<=150&&clean(title.text)&&clean(face.text)&&clean(head.text))){alert("تحقق من العنوان والخطوط ونطاق الأرقام");return false;}
 return true;
 }
 ok.onClick=function(){
 if(!valid())return;
 var s=num(sz.text),h=num(hs.text),f=num(offset.text),p=num(power.text);
 result={title:clean(title.text),sub:clean(sub.text),poet:clean(poet.text),voice:clean(voice.text),font:clean(face.text),head:clean(head.text),size:s,hs:h,shift:f,power:p/100,wind:wind.value,motion:move.value,gold:gold.value,reverse:rev.value,fx:[],dua:[]};
 for(var n=0;n<boxes.length;n++)result.fx.push(boxes[n].value);
 for(n=0;n<3;n++)result.dua.push(clean(dua[n].text));win.close(1);
 };
 if(win.show()!==1)return null;return result;
}
function warn(t){for(var j=0;j<notes.length;j++)if(notes[j]===t)return;notes.push(t);}
function locate(){
 var dirs=[base,base.parent],i;
 for(i=0;i<dirs.length;i++){var d=Folder(dirs[i].fsName+"/Assets");if(File(d.fsName+"/Media/Grade.mp4").exists)return d;}
 var selected=Folder.selectDialog("اختر مجلد Assets من حزمة V08");if(!selected)return null;
 if(File(selected.fsName+"/Assets/Media/Grade.mp4").exists)return Folder(selected.fsName+"/Assets");return selected;
}
function fileAt(rel){var f=File(assets.fsName+"/"+rel);if(!f.exists)throw Error("ملف مفقود "+rel);return f;}
var c=setup();if(!c)return;
var pr,main,cut,top,media,track,white=[1,.976,.91],amber=[1,.855,.592],ink=[.02,.055,.10],i;
function T(l,s){return l.property("ADBE Transform Group").property("ADBE "+s);}
function span(l,a,b){l.inPoint=a/fps;l.outPoint=b/fps;}
function pair(p,t,v,u,w){p.setValueAtTime(t,v);p.setValueAtTime(u,w);}
function comp(n){var x=pr.items.addComp(n,W,H,1,D,fps);x.parentFolder=top;return x;}
function loadFile(f){var o=new ImportOptions(f);o.sequence=false;var x=pr.importFile(o);x.parentFolder=media;return x;}
function sound(f,n,t){var l=main.layers.add(loadFile(f));l.name=n;l.startTime=t;l.inPoint=t;l.outPoint=Math.min(D,t+l.source.duration);l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([-.8,-.8]);return l;}
function original(v,a,b){var l=cut.layers.add(v);l.name="V5 · "+a;l.startTime=0;span(l,a,b);var z=100*W/v.width;T(l,"Scale").setValue([z,z]);}
function shape(parent,name){var l=parent.layers.addShape();l.name=name;T(l,"Anchor Point").setValue([0,0]);T(l,"Position").setValue([0,0]);return l;}
function primitive(l,round,w,h,color,x,y,alpha){
 var gr=l.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"),v=gr.property("ADBE Vectors Group");
 var s=v.addProperty(round?"ADBE Vector Shape - Ellipse":"ADBE Vector Shape - Rect");s.property(round?"ADBE Vector Ellipse Size":"ADBE Vector Rect Size").setValue([w,h]);
 var f=v.addProperty("ADBE Vector Graphic - Fill");f.property("ADBE Vector Fill Color").setValue(color);f.property("ADBE Vector Fill Opacity").setValue(alpha);
 var tr=gr.property("ADBE Vector Transform Group");tr.property("ADBE Vector Position").setValue([x,y]);return tr;
}
function solids(name,color,a,b,opacity,parent){
 var l=shape(parent,name);primitive(l,false,W+4,H+4,color,W/2,H/2,100);span(l,a,b);T(l,"Opacity").setValue(opacity);return l;
}
function imageShot(p){
 var item=loadFile(p.file);item.comment=p.url;var l=cut.layers.add(item);l.name=p.name;l.startTime=p.a/fps;span(l,p.a,p.b);
 var k=W*100/item.width,low=k*1.01,high=k*1.07;pair(T(l,"Scale"),p.a/fps,[low,low],p.b/fps,[high,high]);
 var shade=shape(cut,"تظليل أسفل الصورة");span(shade,p.a,p.b);
 for(var j=0;j<21;j++)primitive(shade,false,W+4,550-j*23,ink,W/2,H-(550-j*23)/2,4.8);
 try{var blur=shade.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");blur.property(1).setValue(28);blur.property(3).setValue(1);}catch(ignored){}
}
function selector(l,name,props,formula){
 var group=l.property("ADBE Text Properties").property("ADBE Text Animators"),n=group.numProperties+1;
 try{
 var a=group.addProperty("ADBE Text Animator");a.name=name;
 var bag=a.property("ADBE Text Animator Properties");
 for(var j=0;j<props.length;j++){
  var field=bag.addProperty(props[j][0]),val=props[j][1];
  try{field.setValue(val);}catch(dim){if(val.length===3)field.setValue([val[0],val[1]]);else if(val.length===4)field.setValue([val[0],val[1],val[2]]);else throw dim;}
 }
 var sel=a.property("ADBE Text Selectors").addProperty("ADBE Text Expressible Selector");
 sel.property("ADBE Text Range Type2").setValue(3);
 var amount=sel.property("ADBE Text Expressible Amount");amount.expression=formula;
 if(amount.expressionError)throw Error(amount.expressionError);return true;
 }catch(err){if(group.numProperties>=n)group.property(n).remove();warn("تعذّر تطبيق "+name+"، بقي النص قابلًا للتحرير. "+err.toString());return false;}
}
function textDoc(l){return l.property("ADBE Text Properties").property("ADBE Text Document");}
function measure(l){return l.sourceRectAtTime(l.inPoint+0.95,false);}
function unify(lines){
 var ref=lines[20],doc=textDoc(ref).value,sc=T(ref,"Scale").value[0],j,l,d,rect;
 for(j=0;j<33;j++){
  l=lines[j];d=textDoc(l).value;
  if(d.fontSize!==doc.fontSize||d.font!==doc.font){
   d.font=doc.font;d.fontSize=doc.fontSize;textDoc(l).setValue(d);
  }
  rect=measure(l);
  sc=Math.min(sc,168000/Math.max(1,rect.width));
  T(l,"Anchor Point").setValue([rect.left+rect.width/2,rect.top+rect.height/2]);
 }
 for(j=0;j<33;j++)T(lines[j],"Scale").setValue([sc,sc]);
}
function enlarge(l){
 var rect=measure(l),z=Math.min(T(l,"Scale").value[0]*1.10,151000/Math.max(1,rect.width),18800/Math.max(1,rect.height));
 T(l,"Scale").setValue([z,z]);
}
function labelColors(l){
 var src=textDoc(l),d=src.value;d.applyFill=true;d.fillColor=white;
 var word=d.text.match(/^(كلمات|أداء)/);
 try{
  if(!word)throw Error("label");
  d.characterRange(0,word[0].length).fillColor=amber;
  src.setValue(d);
 }catch(noRange){
  src.setValue(d);
  selector(l,"لون الصفة",[["ADBE Text Fill Color",[1,.855,.592,1]]],"textIndex==1?100:0;");
 }
}
function prayerBlock(l,parts){
 var a=[],j;
 for(j=0;j<parts.length;j++)if(parts[j])a.push(parts[j].replace(/[\r\n]+/g," "));
 var src=textDoc(l),d=src.value;
 d.text=a.join("\r");d.fontSize=78;d.autoLeading=false;d.leading=136;
 d.justification=ParagraphJustification.CENTER_JUSTIFY;d.fillColor=white;
 try{d.direction=ParagraphDirection.DIRECTION_RIGHT_TO_LEFT;}catch(ignored){}
 src.setValue(d);
 var rect=measure(l),z=Math.min(100,146000/Math.max(1,rect.width),47000/Math.max(1,rect.height));
 T(l,"Anchor Point").setValue([rect.left+rect.width/2,rect.top+rect.height/2]);
 T(l,"Scale").setValue([z,z]);
 l.name="الدعاء | كتلة واحدة";
}

function live(r,str,name,sz,y,shift,title){
 if(!str)return;
 var l=main.layers.addText(str.replace(/[\r\n]+/g," "));l.name=name;
 var start=r.a+shift,stop=r.b+shift;
 span(l,start,stop);
 var src=l.property("ADBE Text Properties").property("ADBE Text Document"),d=src.value;
 try{d.resetCharStyle();d.resetParagraphStyle();}catch(ignored){}
 var desired=title?c.head:c.font,opts=[desired,"Amiri-Bold","TraditionalArabic-Bold","Arial-BoldMT"],ok=false;
 for(var j=0;j<opts.length;j++){
  try{d.font=opts[j];src.setValue(d);d=src.value;if(d.font===opts[j]){ok=true;break;}}catch(ign){}
 }
 if(!ok||d.font!==desired)warn("الخط "+desired+" غير متاح. ثبّت الخطوط المرفقة في Assets/Fonts.");
 try{d.composerEngine=ComposerEngine.UNIVERSAL_TYPE_ENGINE;}catch(ign1){}
 try{d.direction=ParagraphDirection.DIRECTION_RIGHT_TO_LEFT;}catch(ign2){}
 d.justification=ParagraphJustification.CENTER_JUSTIFY;d.fontSize=sz;d.applyFill=true;d.fillColor=r.credit?amber:white;d.applyStroke=false;
 try{d.tracking=0;d.baselineShift=0;}catch(ign3){}
 src.setValue(d);
 // Measure the actual glyphs before the word animators change their bounds.
 var rect=l.sourceRectAtTime((start+20)/fps,false);
 var small=r.credit||r.a===5,prayer=start>=3475;
 var maxW=title?1370:r.credit?1080:small?1290:prayer?1420:1250;
 var maxH=title?170:r.credit?65:small?49:prayer?103:112;
 var k=Math.min(100,100*maxW/Math.max(1,rect.width),100*maxH/Math.max(1,rect.height));
 T(l,"Scale").setValue([k,k]);
 T(l,"Anchor Point").setValue([rect.left+rect.width/2,rect.top+rect.height/2]);
 T(l,"Position").setValue([960,y]);
 var idx=c.reverse?"(textTotal-textIndex)":"(textIndex-1)";
 if(c.gold&&r.accent>=0)selector(l,"الكلمة الذهبية",[["ADBE Text Fill Color",[1,.855,.592,1]]],idx+"=="+r.accent+"?100:0;");
 var moving=false,steps=title?12:6;
 if(c.motion&&!r.credit&&!r.block){
 var formula="var f=Math.round((time-inPoint)*24)+1-"+idx+"*"+(title?2:1)+";100*Math.pow(1-Math.max(0,Math.min(1,f/"+steps+")),3);";
 moving=selector(l,"ظهور الكلمات",[["ADBE Text Position 3D",[10.5,21,0]],["ADBE Text Opacity",0]],formula);
 }
 if(!moving){
  for(var f=0;f<=10;f++){
   var t=(start+f)/fps,u=Math.pow(1-f/10,3);
   T(l,"Opacity").setValueAtTime(t,100*(1-u));
   T(l,"Position").setValueAtTime(t,[960,y+14*u]);
  }
 }
 pair(T(l,"Opacity"),(stop-4)/fps,100,stop/fps,0);
 if(c.fx[0])try{var sh=l.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");sh.property(2).setValue(183);sh.property(3).setValue(180);sh.property(4).setValue(4.5);sh.property(5).setValue(13);}catch(x){warn("لم يتوفر ظل النص");}
 return l;
}
var seed=1701;
function random(){seed=(seed*16807)%2147483647;return seed/2147483647;}
function soft(l,v){var bl=l.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");bl.property(1).setValue(v);}
function screen(l){l.blendingMode=BlendingMode.SCREEN;}
function dust(rain){
 var l=shape(main,rain?"مطر • الخيام":"ذرات ضوء");screen(l);
 var j,n=rain?158:53;
 for(j=0;j<n;j++){
  var x=Math.round(random()*2200)-120,y=Math.round(random()*1300)-110,s=1+random()*4;
  var tr=primitive(l,!rain,rain?1.6:s,rain?s*8:s,rain?[.77,.86,1]:amber,x,y,rain?23:62);
  var pos=tr.property("ADBE Vector Position");
  if(rain){tr.property("ADBE Vector Rotation").setValue(9);pos.expression="var q=(time*"+Math.round(740+random()*480)+"+"+(y+140)+")%1340;["+x+"-q*.158,q-120];";}
  else{pos.expression="["+x+"+Math.sin(time*.44+"+j+")*54,1190-((time*"+Math.round(16+random()*33)+"+"+(y+120)+")%1320)];";
  tr.property("ADBE Vector Group Opacity").expression="49+44*Math.sin(time*1.4+"+j+");";}
 }
 soft(l,rain?1.4:2.1);if(rain)weather(l,60);else T(l,"Opacity").setValue(44*c.power);
}
function weather(l,strength){
 var windows=[[0,15.55],[20.3,27.8],[55,69],[123.4,131],[136.3,139.7]],p=T(l,"Opacity");
 for(var j=0;j<windows.length;j++){var w=windows[j];pair(p,w[0],0,w[0]+.65,strength*c.power);pair(p,w[1]-.65,strength*c.power,w[1],0);}
}
function lights(which){
 var fog=which===2,lens=which===4;
 var l=shape(main,fog?"ضباب الشتاء":lens?"انعكاس العدسة":"وهج جانبي");screen(l);
 if(lens){
 primitive(l,true,1200,6,[1,.81,.51],0,0,42);primitive(l,true,320,32,amber,0,0,55);
 for(var j=0;j<10;j++)primitive(l,true,54+j*17,54+j*17,amber,0,0,14);
 primitive(l,true,124,124,[.63,.81,1],-347,144,11);primitive(l,true,71,71,amber,-491,201,16);
 soft(l,12);T(l,"Position").expression="[1570+180*Math.sin(time*.31),207+60*Math.cos(time*.43)];";
 T(l,"Opacity").expression="var q=Math.max(0,Math.cos((time-1)*.39));"+(52*c.power)+"*Math.pow(q,10);";
 }else{
 primitive(l,true,1460,fog?360:920,fog?[.64,.76,.85]:[1,.62,.27],0,0,65);
 soft(l,360);T(l,"Position").expression=fog?"[810+650*Math.sin(time*.23),830+110*Math.cos(time*.31)];":"[1750+460*Math.sin(time*.31),15+135*Math.cos(time*.4)];";
 if(fog)weather(l,31);else T(l,"Opacity").setValue(28*c.power);
 }
}
function wave(){
 var l=main.layers.addSolid([0,0,0],"طيف الأنشودة",W,H,1,D);l.source.parentFolder=media;screen(l);
 var spec=l.property("ADBE Effect Parade").addProperty("ADBE AudSpect");
 spec.property(1).setValue(track.index);spec.property(2).setValue([570,1036]);spec.property(3).setValue([1350,1036]);
 spec.property(5).setValue(70);spec.property(6).setValue(2400);spec.property(7).setValue(78);spec.property(8).setValue(55);
 spec.property(13).setValue([1,.85,.58,1]);spec.property(14).setValue([.75,.86,1,1]);T(l,"Opacity").setValue(55*c.power);span(l,74,3473);
}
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

function cleanShot(bg,upper){
 var layer=bg.duplicate();
 layer.name="لقطة البرد | صورة بلا مؤثرات إضافية";
 layer.moveBefore(upper);
 if(layer.hasAudio)layer.audioEnabled=false;
 layer.inPoint=168/24;layer.outPoint=282/24;
 var alpha=layer.property("ADBE Transform Group").property("ADBE Opacity");
 alpha.setValueAtTime(168/24,0);
 alpha.setValueAtTime(174/24,100);
 alpha.setValueAtTime(276/24,100);
 alpha.setValueAtTime(282/24,0);
 return layer;
}
function extra(id){
 if(!c.fx[id])return;
 var before=main.numLayers;
 try{
 if(id===1||id===3)dust(id===1);
 else if(id===2||id===4||id===5)lights(id);
 else if(id===7){var l=solids("صبغة سينمائية",[.23,.41,.54],0,3696,22*c.power,main);l.blendingMode=BlendingMode.SOFT_LIGHT;}
 else if(id===8)wave();
 }catch(err){if(main.numLayers>before)main.layer(1).remove();warn("تعذر مؤثر "+id+" • "+err.toString());}
}
try{
 assets=locate();if(!assets)return;
 var plateFile=fileAt("Media/Grade.mp4"),audioFile=fileAt("Audio/Master.mp3"),windFile=c.wind?fileAt("Audio/Wind.wav"):null;
 for(i=0;i<pics.length;i++)pics[i].file=fileAt("Ilahi_V06_Stills/"+pics[i].id+".jpg");
}catch(error){alert(error.toString()+"\nاختر مجلد Assets المرفق مع V08.");return;}
app.beginUndoGroup("إلهي • V15");
try{
 if(!app.project)app.newProject();pr=app.project;top=pr.items.addFolder("V15 • "+c.title);media=pr.items.addFolder("المصادر");media.parentFolder=top;
 main=comp("MASTER V15 | "+c.title);cut=comp("Picture V15 | الصورة");var plate=loadFile(plateFile);
 if(plate.duration<D-.02)throw Error("يلزم ملف Grade.mp4 الكامل من V5 Lite");
 var at=0;
 for(i=0;i<pics.length;i++){original(plate,at,pics[i].a);imageShot(pics[i]);at=pics[i].b;}
 original(plate,at,3696);
 track=sound(audioFile,"الأنشودة",1.25);if(windFile)sound(windFile,"الرياح",0);
 var background=main.layers.add(cut);
 if(c.fx[6]){
 T(background,"Scale").setValue([104,104]);T(background,"Position").expression="[960+18*Math.sin(time*.37)*"+c.power+",540+9*Math.sin(time*.47)*"+c.power+"];";
 }
 var order=[7,2,1,3,5,4,8];for(i=0;i<order.length;i++)extra(order[i]);
 if(background.index>1)cleanShot(background,main.layer(1));
 var introEnd=Math.min(74,74+c.shift),both=!!(c.poet&&c.voice);
 var first=c.sub?658:596,solo=first+49;
 var openingVoice=null,openingPoet=null;
 if(c.voice)labelColors(openingVoice=live({a:both?15:9,b:introEnd,credit:true,accent:-1},"أداء  "+c.voice,"المؤدي",52,both?first+112:solo,0,false));
 if(c.poet)labelColors(openingPoet=live({a:9,b:introEnd,credit:true,accent:-1},"كلمات  "+c.poet,"الشاعر",52,both?first:solo,0,false));
 var prayer=live({a:3475,b:3696,block:true,accent:-1},clean(c.dua.join(" ")),"الدعاء",78,540,0,false);
 if(prayer)prayerBlock(prayer,c.dua);
 var verses=[];
 for(i=34;i>=2;i--){
  var r=rows[i];if(i===34&&c.shift>0)r.b=3473-c.shift;verses[i-2]=live(r,r.text,pad(i-1)+"  |  "+r.text,c.size,862,c.shift,false);
  main.markerProperty.setValueAtTime((r.a+c.shift)/fps,new MarkerValue(r.text));
 }
 unify(verses);
 var credits=c.voice||c.poet;
 rows[1].b=rows[0].b=introEnd;
 live(rows[1],c.sub,"وصف المقدمة",34.5,credits?526:609,0,false);
 enlarge(live(rows[0],c.title,"عنوان العمل • "+c.title,c.hs,credits?(c.sub?355:407):430,0,true));
 addEnding(main,openingPoet,openingVoice);
 for(var z=1;z<=main.numLayers;z++)main.layer(z).selected=false;
 main.time=1.5;main.openInViewer();
 alert("تم إنشاء V15. عدّل النص مباشرة في طبقات MASTER. احتفظ بمجلد الصور داخل Assets."+(notes.length?"\n"+notes.join("\n"):""));
}catch(ex){alert("تعذر البناء عند السطر "+ex.line+"\n"+ex.toString());}finally{app.endUndoGroup();}
function pad(n){return (n<10?"0":"")+n;}
})();