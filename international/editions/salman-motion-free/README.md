# Salman Motion Free — V21 RC4
A bilingual motion-design planning skill for Arabic and multilingual projects. Read SKILL.md and its references. It creates storyboards, simple motion plans and draft JSX; it is not an After Effects plug-in or a render service.
## الاستخدام
استخدم المهارة لعمل ستوري بورد وتصميم المشاهد وتحريك النصوص والشعارات البسيطة. تحتاج إلى After Effects مرخصًا لتنفيذ سكربت JSX، ولا تدّعي المهارة الرندر أو التشغيل دون اختبار فعلي. لا تتضمن أي ملفات عملاء أو تسجيلات أو خطوطًا.
Release candidate: not approved for public distribution until release gates and license review pass.

## Optional local timing test
With Python 3, run `python scripts/storyboard_check.py examples/storyboard.json` from the skill directory. The 12-second, 30 fps synthetic example has four continuous scenes. The tool reports timing issues but does not render or inspect video. / يفحص التوقيت والفجوات والتداخلات، ولا يتحقق من الرندر أو التزامن السمعي.

## Editable AE demo
Open a disposable project in After Effects and manually run `templates/intro_demo.jsx` via File > Scripts > Run Script File. Choose orientation, caption language and confirm creation. See [demo instructions](references/demo-instructions.md). / نموذج أصلي قابل للتعديل بمقاسين ولغتين؛ لم يُرندر داخل After Effects بعد.
