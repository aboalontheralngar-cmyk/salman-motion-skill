## 8. المراجع والقوالب المرفقة داخل المهارة (Bundled Skill Resources)

- [references/spatial-arena-camera-and-ui.md](spatial-arena-camera-and-ui.md): Style G؛ دمج حزم V10/V11 ودروس المشروعين، الجيمبال والمحطات ومجال الرؤية ودورة الحياة ووصفات الواجهات والتخطيط والصوت وحدود المصدر.
- `templates/salman_spatial_arena_helpers.js`: وحدة عامة للجيمبال والمحطات ونوافذ العرض وبطاقات 2.5D وإطار التحديد وحسابات التغطية والشبكة.

- [references/soft-3d-continuous-transitions.md](soft-3d-continuous-transitions.md): دروس سجام وتجربة أثر الخير؛ الخامات والتدرج والوصلات والكاميرا والعوم والارتداد وحدود اعتماد الحركة.
- `templates/salman_motion_timing_helpers.js`: حساب منحنيات وتدرجات وعوم وزوم وعينات زمنية بأسلوب ES3؛ يحتاج ربطًا بخصائص المشروع.

- [references/prebuild-dialog-and-timed-nasheed.md](prebuild-dialog-and-timed-nasheed.md): نافذة قبل البناء، توقيت الموال واللازمة بعد الإزاحة، وفحوص الطيف والشريط وحدود مثال غروب العمر.
- [references/reference-ledger-and-render-review.md](reference-ledger-and-render-review.md): تحليل المرجع كاملًا ومصفوفة المقارنة ومراجعة الرندر ونسبة المصدر.
- `templates/salman_prebuild_setup.jsx`: وحدة ScriptUI عامة بإلغاء وفحص مدخلات، لا تبني المشروع وحدها.
- `scripts/validate_motion_project.py`: فاحص JSON للتوقيت والإزاحة وlayout وصياغة JSX دون تنفيذ AE.
- `scripts/review_motion_render.py`: عينات مؤرخة من فيديو محلي وأوراق مراجعة وتقرير بيانات، دون حكم جودة تلقائي.


- [references/nasheed-layout-and-i2v.md](nasheed-layout-and-i2v.md): خمسة توزيعات، أربع وصفات للأبيات، تنويع التكرار الصوتي، ودليل تسليم I2V واستبدال Footage.

- [references/calligraphy-dual-path-and-shine.md](calligraphy-dual-path-and-shine.md): فصل الكشف عن الريشة، تكييف السرعة والومضة واللمعة، ومراجعة قالب V08 المستورد وحدود إثبات التغطية والرندر.
- `templates/salman_calligraphy_glass_shine_v08_template.jsx`: المثال الخاص بشعار سلمان من حزمة V10 المرفقة، محفوظ كما ورد للمراجعة والتكييف؛ ليس بديلًا تلقائيًا للقالب الدفاعي العام.

- [references/brand-led-scene-review.md](brand-led-scene-review.md): قواعد V14 لتوحيد الهوية في العناصر، تفسير الأبيات، ملف التدريبات العقلية، مراجعة العربية والمصحف، وإعداد ZIP الصور وPDF الملاحظات.

- `references/extendscript-defensive-rules.md`: الدليل التفصيلي لقواعد ExtendScript ES3 ومحرك V8 وإصلاحات AE 2026 للكاميرا والـGPU وحارس نقاط الـBezier (`Dual-Schema Bezier Guard`).
- `references/motion-styles-and-choreography.md`: خرائط التحريك التفصيلية للأنماط الخمسة (`Style A` إلى `Style E`) وحركة تلاحم الشعار المنزلقة (`Split-Slide Diagonal Logo Lockup`).
- `references/packaging-and-windows-zip-rules.md`: قواعد بناء الحزمة المضغوطة وضمان ظهور ملف `.jsx` في جميع أنظمة التشغيل.
- `references/PRE_DELIVERY_CHECKLIST.md`: قائمة الفحص البرمجية الإلزامية قبل تسليم أي مشروع (بما فيها فحص `Shape.vertices` الصارم في Node.js).
- `templates/salman_motion_starter_template.js`: القالب البرمجي الدفاعي الجاهز (شامل دوال الغوص بالكاميرا عبر الخرائط، دبوس الرادار، وحركة تلاحم الشعار `buildSplitSlideLogoLockup`).
- `templates/svg_to_ae_bezier_parser.py`: أداة بايثون لتحويل بيانات المسارات M/L/H/V/C/S/Q/T/Z إلى مسارات Bezier أصلية؛ تتطلب معالجة الأقواس والتحويلات الخارجية مسبقًا.
- `templates/stereo_wav_sfx_generator.py`: مولّد المؤثرات الصوتية (`48kHz Stereo WAV`) المتزامنة مع الموشن جرافيك والغوص البصري.
- `templates/mp3_vocal_onset_analyzer.py`: غلاف طاقة RMS محلي عبر FFmpeg بعد ترشيح 250–3400Hz للمساعدة في المحاذاة؛ يستخدم ملفات مؤقتة منفصلة ويحافظ على الأصل، ولا يستخرج كلمات أو توقيت أشطر بمفرده.

- [references/logo-animation-gallery-ae.md](logo-animation-gallery-ae.md): فهرس 17 حركة مع خطط توقيت مقترحة وتحويلها إلى أدوات AE.
- [references/logo-animation-production.md](logo-animation-production.md): إعداد الشعار، المسارات الوسطية، توافق Morph، الشفافية، أداء الجزيئات وفحص الختام.

- [references/direction-rhythm-and-render-review.md](direction-rhythm-and-render-review.md): مبادئ إخراج منتقاة من motionmaxxing ومكيّفة لـAE والعربية، مع مراجعة رندر مستقلة عن أدوات الويب.
