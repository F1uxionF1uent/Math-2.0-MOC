---
title: "ترجمه خودکار متون LaTeX و کتاب‌های درسی به Lean 4"
english: "Translating LaTeX & Textbooks to Lean 4"
cluster: "04 - خودکارسازی صوری (Autoformalization)"
week: "هفته ۱۹"
difficulty: "L3 — پیشرفته و صوری"
entry_gate: "[[00 - دروازه ورود 06 — پشته فنی Math 2.0]]"
prereq_theory:
  - "[[00 - دروازه ورود 06 — پشته فنی Math 2.0]]"
  - "[[01 - مانیفست Autoformalization (Christian Szegedy)]]"
prereq_tech: "ترکیب LLM + کامپایلر محلی Lean 4 برای اصلاح خطاهای ترجمه"
tags:
  - math2
  - lean4
  - formalization
  - autoformalization
  - latex
status: complete
---

## تعریف

خط لوله ترجمه خودکار متون ریاضی غیرصوری (LaTeX / زبان طبیعی) به کد Lean 4 شامل چند مرحله است: استخراج ساختار تعاریف و قضایا $\leftarrow$ بازیابی تعاریف متناظر در `Mathlib4` (RAG / Premise Retrieval) $\leftarrow$ تولید کد Lean با LLM $\leftarrow$ پالایش تکراری با پیام‌های خطای کامپایلر و **راستی‌آزمایی هم‌ارزی معنایی**.

## ایدهٔ اصلی

سخت‌ترین بخش ترجمه، تبدیل نماد `$\sum$` نیست؛ بلکه کشف **فرض‌های پنهان و نانوشته** است! کتاب درسی می‌نویسد «تابع $f$ را در نظر بگیرید»، اما منظورش «تابع پیوسته و مشتق‌پذیر روی بازه بسته $[a,b]$ با $a < b$» است!

## کاربردها و نکته‌ها

- **معیار ارزیابی کیفیت:** ترجمه هم باید کامپایل شود (Syntactic Validity) و هم با ترجمه معکوس (Back-Translation / Informalization) دقیقاً به همان معنای اصلی برگردد.

## مطالعهٔ مرتبط

- [[03 - بازتولید متن شهودی از کد (Informalization)]]
- [[06 - ممیزی مشخصات صوری (Formal Specification Auditing)]]

**پیش‌نیاز پیشنهادی**

[[01 - مانیفست Autoformalization (Christian Szegedy)]]
