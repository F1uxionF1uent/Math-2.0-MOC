# Math 2.0

اطلس فارسی از مبانی ریاضی تا اثبات صوری، mathlib و عامل‌های استدلال‌گر.

- [اطلس Math 2.0](https://f1uxionf1uent.github.io/Math-2.0-MOC/)
- [خط مطالعهٔ توسعه‌دهنده](https://f1uxionf1uent.github.io/Math-2.0-MOC/review)
- [معماری و همگامی ویکی با مخزن](content/طراحی-و-توسعه/architecture.md)
- [نمایهٔ تطابق فایل‌های محتوا و صفحه‌های سایت](https://f1uxionf1uent.github.io/Math-2.0-MOC/static/source-mirror.json)
- [راهنمای بازبینی و نگهداری ترتیب](docs/editorial-review.md)

یادداشت‌های Obsidian در پوشهٔ «content» و قالب مشترک Quartz 5.4.2 و قلم استعداد در «quartz-overlay» قرار دارند. از ریشهٔ یک کپی تازه، با نسخهٔ Node مشخص‌شده در «.node-version» اجرا کن.

~~~sh
bash tooling/quartz/stage-workspace.sh
(cd .quartz-build && npm ci && npm ci --prefix quartz/components/atlas-graph && npx tsc --noEmit && npx quartz build)
node tooling/quartz/verify-publication.mjs
~~~

GitHub Actions پس از وارسی خروجی، پوشهٔ «.quartz-build/public» را روی GitHub Pages منتشر می‌کند.
