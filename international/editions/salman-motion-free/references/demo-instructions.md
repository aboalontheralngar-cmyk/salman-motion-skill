# Editable introduction — original demo

The JSX is a small local example, not an installed plug-in. It needs a licensed After Effects host. Use a disposable project. Open File > Scripts > Run Script File, choose `templates/intro_demo.jsx`, choose orientation and caption language, and explicitly approve the final creation prompt. No files are imported or saved; the script adds one 12-second composition with a background, four shapes and four editable text layers. Undo the group to remove its changes. If the script stops after a host error, inspect or undo the partial comp.

## Native acceptance (not yet executed)
- Run in landscape 1920x1080 and portrait 1080x1920, 30 fps, 12 seconds.
- Run Arabic and English separately; choose a locally installed Arabic-capable font if needed, check shaping and reading direction visually. The script intentionally does not ship a font or alter global text preferences.
- Verify the four ranges 0–3, 3–7, 7–10, 10–12 seconds, nine editable layers, text alignment, shape fill, no clipping, and clean transitions. Check that the final opacity reaches zero at the endpoint.
- Cancel final confirmation: no composition added. Run on a disposable project, then Undo: the composition disappears.
- Render locally only with permission; inspect frames at 1, 4, 8 and 11 seconds. Record AE version, OS, selected font and any visual faults.

The JSX passed Node syntax checking and five mock-host cases (landscape, portrait, cancellation, missing project and synthetic host error). These tests do not establish compatibility with AE's real API, rendering or Arabic typography.

## العربية
افتح مشروعًا تجريبيًا، ثم شغّل السكربت يدويًا واختر المقاس واللغة وأكّد الإنشاء. لا يستورد السكربت ملفات ولا يحفظ المشروع أو يرندر. افحص اتصال الحروف العربية، والخط المثبت محليًا، وحدود النص، والتوقيت، وإمكانية التراجع قبل اعتماد النتيجة. المحاكاة البرمجية لا تعادل اختبار After Effects الفعلي.
