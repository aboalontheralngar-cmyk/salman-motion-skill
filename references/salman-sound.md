## 5. المؤثرات الصوتية المتزامنة (`Synchronized 48kHz Stereo WAV SFX` — للأنماط A وB وC وE)

- في مشاريع الإنفوجرافيك وتحريك الشعارات والبطاقات والخرائط العقارية (الأنماط `A`, `B`, `C`, `E` — وليس في الأناشيد `Style D` إلا بطلب صريح)، يتضمن مجلد `Assets/Audio_SFX/` مسارًا صوتيًا شاملًا (`sfx_00_master_dive_soundtrack.wav`) بالإضافة إلى 6 مؤثرات صوتية منفصلة مصممة برمجيًا بدقة `48000 Hz, 16-bit Stereo WAV` ومتزامنة بالإطار (`Frame-Accurate`) مع أحداث المشهد:
  1. `sfx_01_intro_map_reveal.wav`: هواء افتتاحي عميق مع ظهور الخريطة الإقليمية.
  2. `sfx_02_dive1_whoosh_boom.wav`: اندفاع هوائي وضربة Sub-Bass للغوص الأول بالكاميرا.
  3. `sfx_03_pin_drop_radar_heartbeat.wav`: ارتداد دبوس الموقع متبوعًا بنغمات سونار الرادار ونبضات إيقاعية عميقة (`Lub-Dub Sub Heartbeat`).
  4. `sfx_04_dive2_masterplan_whoosh.wav`: اندفاع هوائي للغوص الثاني داخل الدبوس نحو المخطط الهندسي.
  5. `sfx_05_parcels_1_2_3_pop.wav`: نقرات تقنية متناغمة (`Pentatonic UI Pops`) عند إضاءة القطع/المسارات الثلاثة.
  6. `sfx_06_dive3_logo_split_lockup.wav`: غوص ختامي متبوع برنين توافقي دافئ (`Harmonic Brand Chord`) لحظة التحام نصفي الشعار.
- يتم استيراد جميع ملفات الصوت ووضعها في أسفل التايملاين (`moveToEnd()`) مع `audioEnabled = true`.

---
