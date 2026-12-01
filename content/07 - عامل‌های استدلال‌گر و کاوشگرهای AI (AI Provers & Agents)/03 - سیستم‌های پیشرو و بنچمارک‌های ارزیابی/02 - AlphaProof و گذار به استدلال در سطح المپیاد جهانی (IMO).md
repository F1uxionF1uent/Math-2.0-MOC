---
title: "AlphaProof و گذار به استدلال در سطح المپیاد جهانی (IMO)"
english: "AlphaProof & IMO-Level Formal Reasoning"
cluster: "03 - سیستم‌های پیشرو و بنچمارک‌های ارزیابی"
week: "هفته ۲۱"
difficulty: "L3 — پیشرفته و مهندسی AI"
entry_gate: "[[00 - دروازه ورود 07 — عامل‌های استدلال‌گر AI]]"
prereq_theory:
  - "[[00 - دروازه ورود 07 — عامل‌های استدلال‌گر AI]]"
  - "[[01 - AlphaGeometry و تولید داده‌های هندسی مصنوعی]]"
prereq_tech: "Python پایه (Z3 / LeanDojo) + تاکتیک‌های `aesop`/`omega` در Lean 4"
tags:
  - math2
  - ai-provers
  - alphaproof
  - IMO
status: complete
---

در المپیاد ۲۰۲۴، AlphaProof سه مسئله و AlphaGeometry 2 یک مسئله را حل کردند. امتیاز مجموع دو سامانه ۲۸ از ۴۲ و در حد مدال نقره بود. انسان‌ها صورت مسئله‌ها را به زبان صوری ترجمه کردند و حل بعضی مسئله‌ها تا چند روز طول کشید. [گزارش آزمایش ۲۰۲۴](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/)

## چه چیزی در Lean بررسی شد؟

AlphaProof برای صورت ترجمه‌شده به دنبال برهان می‌گشت. پذیرش برهان در Lean دربارهٔ همان صورت صوری است. برای انطباق آن با پرسش مسابقه، باید ترجمه را نیز با متن اصلی مقایسه کرد. امتیاز هندسه به سامانهٔ جداگانهٔ AlphaGeometry 2 تعلق داشت.

## دو نوع نتیجه را چگونه مقایسه کنیم؟

در ۲۰۲۵، نسخهٔ پیشرفتهٔ Gemini با Deep Think در زمان رسمی، پاسخ‌های زبان طبیعی ارائه داد و ۳۵ از ۴۲ گرفت. ارزیابی را داوران المپیاد انجام دادند. هنگام مقایسهٔ گزارش‌ها سه چیز را کنار امتیاز ثبت کن: زبان پاسخ، زمان حل و روش داوری. [گزارش آزمایش ۲۰۲۵](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/)

## مطالعهٔ مرتبط

- [[01 - یادگیری تقویتی با پاداش قابل‌راستی‌آزمایی (RLVR)|یادگیری از نتیجهٔ وارسی]]
- [[04 - مقیاس‌پذیری محاسبات زمان آزمون (Test-Time Compute)|بودجهٔ محاسبه هنگام حل]]
