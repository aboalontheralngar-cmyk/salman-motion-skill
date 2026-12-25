## 6. القواعد الهندسية الصارمة لـExtendScript وV8 (Defensive Engineering Rules)

1. **التوافق الصارم مع ES3**: يُمنع استخدام `let`, `const`, Arrow Functions `=>`, `.forEach()`, `.map()`, `.filter()`, Template Literals, أو Optional Chaining `?.`.
2. **استخدام Match Names حصريًا**: للعمل على جميع لغات واجهة After Effects (`ADBE Transform Group`, `ADBE Root Vectors Group`, `ADBE Vector Shape - Group`, `ADBE Vector Filter - Trim`, إلخ).
3. **إعادة جلب المراجع بعد `addProperty()` (حماية من `Object is invalid`)**:
   إضافة عنصر جديد داخل مجموعة مفهرسة (`ADBE Root Vectors Group` أو `ADBE Vectors Group` أو `ADBE Effect Parade`) يُبطل مراجع العناصر الشقيقة. أضف جميع العناصر وسمِّها أولًا، ثم أعد جلب المجموعة والعناصر بالاسم قبل تعيين القيم.
4. **دعم الصيغتين الكاملة والمختصرة لمسارات الـBezier (`Dual-Schema Bezier Vertices Guard — حماية من خطأ Unable to set vertices`)**:
   - قد تأتي بيانات الفيكتور المستخرجة من `SVG` بصيغة مفاتيح كاملة (`{ vertices, inTangents, outTangents, closed }`) أو مختصرة (`{ v, i, o, c }`)، وقد تكون مغلفة داخل `.subpaths` أو ككائن مسار مباشر.
   - **القاعدة الإلزامية**: يجب على دالة `addBezierSubpathsGroup` قبول الصيغتين تلقائيًا (`var verts = spData.vertices || spData.v;`) وفحص `if (pathProp && verts && verts.length)` قبل إنشاء `new Shape()`، كما يجب فحص السكربت في Node.js عبر محاكي يرفض أي تعيين فارغ أو `undefined` لخاصية `Shape.vertices`.
5. **توافق محرك التعبيرات الحديث (V8 Expression Engine)**:
   - لا تكتب أبدًا `value + [dx, dy, dz]` لأن محرك V8 يحول المصفوفات إلى نص؛ اكتب دائمًا `[value[0] + dx, value[1] + dy, value[2] + dz]`.
   - أضف `.value` عند قراءة أي Slider Control داخل التعبير: `effect("...")("ADBE Slider Control-0001").value`.
6. **أبعاد الـTemporal Ease للخصائص المكانية**:
   - الخصائص المكانية (`ADBE Position` من نوع `TwoD_SPATIAL` أو `ThreeD_SPATIAL`) تقبل مصفوفة من **عنصر واحد فقط** `[inEase], [outEase]` في `setTemporalEaseAtKey`.
   - الخصائص غير المكانية (`ADBE Scale` ثنائية أو ثلاثية الأبعاد) تقبل عنصرين أو 3 عناصر.
   - صفّر المماسات المكانية `setSpatialTangentsAtKey(k, [0,0,0], [0,0,0])` أثناء فترات الثبات لمنع الانجراف التلقائي (`Auto-Bezier Drift`).

---
