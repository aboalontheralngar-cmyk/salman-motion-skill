# V21 International release engineering
V20 remains the source of truth. This branch is a public review branch, not a private Pro repository. Do not publish a commercial package until the gates below pass. No client assets, original recordings or third-party templates may be redistributed without clearance.
## Build
Run `python tools/build_international.py --edition free --out dist` or `--edition pro`. The builder refuses unapproved files and requires a reviewed SHA-256 manifest. See RELEASE-GATES.md. The initial manifest deliberately has no approved V20 files.
## العربية
هذا مسار تجهيز الإصدار العالمي. لا يُعد الإصدار جاهزًا حتى مراجعة الحقوق والخصوصية وتشغيل After Effects فعليًا. لا تُرفع النسخة المدفوعة إلى المستودع العام. تتطلب الأدوات المحلية Python وNode وFFmpeg بحسب الوظيفة، وAfter Effects مرخصًا لتنفيذ JSX.
