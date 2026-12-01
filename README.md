# Math 2.0

اطلس فارسی از مبانی ریاضی تا اثبات صوری، mathlib و عامل‌های استدلال‌گر.

- [اطلس Math 2.0](https://f1uxionf1uent.github.io/Math-2.0-MOC/)
- [خط مطالعهٔ توسعه‌دهنده](https://f1uxionf1uent.github.io/Math-2.0-MOC/review)
- [راهنمای بازبینی و نگهداری ترتیب](docs/editorial-review.md)

یادداشت‌های Obsidian در پوشهٔ «content» و قالب مشترک Quartz 4 و قلم استعداد در «quartz-overlay» قرار دارند. از ریشهٔ یک کپی تازه، با نسخهٔ Node مشخص‌شده در «.node-version» اجرا کن.

~~~sh
bash scripts/prepare-quartz.sh
(cd .quartz-build && npm ci && npx tsc --noEmit && npx quartz build)
node scripts/review-site.mjs
~~~

GitHub Actions پس از وارسی خروجی، پوشهٔ «.quartz-build/public» را روی GitHub Pages منتشر می‌کند.
