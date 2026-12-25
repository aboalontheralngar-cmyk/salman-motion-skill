## 7. قواعد التوافق والأداء المتقدمة لـ After Effects 2024–2026 (GPU & Camera Fixes — V06–V08)

1. **إصلاح إزاحة الكاميرا في After Effects 2026 (`One-Node Camera [-960, -540] Bug Fix`)**:
   في إصدارات After Effects الحديثة (2025/2026)، تنشئ الدالة `comp.layers.addCamera(name, [960, 540])` كاميرا من نوع `One-Node` في النقطة العالمية `[0, 0, -zoom]`؛ وعند ربطها بطبقة `CAM_CTRL` (`Position = [960, 540, 0]`) يتحول موقع الكاميرا المحلي إلى `[-960, -540, -zoom]` فينزاح المشهد إلى زاوية الشاشة!
   - **الحل الإلزامي**: اضبط `Anchor Point` للـ`Null` على `[0, 0, 0]` وموقعه على `[comp.width * 0.5, comp.height * 0.5, 0]` قبل الربط، ثم **بعد** تنفيذ `cam.parent = camNull;` اضبط صراحةً موقع الكاميرا المحلي `ADBE Position` على **`[0, 0, -zoomDist]`** ونقطة ارتكازها على `[0, 0, 0]` واتجاهها `ADBE Orientation` على `[0, 0, 0]`.
2. **تصفير نقاط ارتكاز طبقات الأشكال (`Shape Layer Anchor Point Reset`)**:
   بسبب خيار *"Center Anchor Point in New Shape Layers"* في إعدادات After Effects، يجب دائمًا تعيين `safeSetVal(safeProp(tr, "ADBE Anchor Point"), [0, 0, 0])` لكل طبقة `Shape Layer` بعد الانتهاء من بناء مجموعات الفيكتور داخلها.
3. **التحجيم التلقائي لملء الشاشة (`Dynamic Footage Auto-Fit 1920x1080 / 1080x1920`)**:
   احسب دائمًا معامل التكبير الأساسي من أبعاد الأصل المستورد (`Math.max(comp.width / footageItem.width, comp.height / footageItem.height) * 100.0`) مع هامش حركة (`1.06x - 1.09x`) لمنع ظهور أي حواف سوداء.
4. **تفعيل تسريع كرت الشاشة (`CUDA GPU`) ومنع اختناق المعالج (`CPU Bottlenecks`)**:
   - فعّل تسريع كرت الشاشة برمجيًا في بداية السكربت عبر `app.project.gpuAccelType = GpuAccelType.CUDA;` (مع بدائل `VULKAN` و`OPENCL` داخل `try/catch`).
   - استخدم عمق `16-Bit` (`app.project.bitsPerChannel = 16`) مع توهج خفيف جدًا (`ADBE Glo2`: `Threshold = 82%`, `Radius = 26-50`, `Intensity = 0.12-0.15`) لمنع انفجار الإضاءة الساطعة في وضع `32-Bit Float`.
   - تجنب الفلاتر القديمة أحادية النواة مثل `ADBE Noise2` على طول التايملاين أو تكرار `ADBE Drop Shadow` عشرات المرات على الكلمات؛ استعمل حدود النص الأصلية (`doc.applyStroke = true; doc.strokeOverFill = false;`) لضمان معاينة فورية وسلسة.

---
