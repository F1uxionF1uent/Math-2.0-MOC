---
title: "تاکتیک‌های ساختاری (induction، cases، rcases، constructor)"
english: "Structural Tactics: induction, cases, rcases & constructor"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[05 - تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)]]"
prereq_tech: "VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*"
tags:
  - math2
  - lean4
  - formalization
  - lean4
  - tactics
status: complete
---

## تعریف

تاکتیک‌هایی که بر ساختار انواع استقرایی و ادوات منطقی عمل می‌کنند:
- `constructor`: شکستن هدف‌های ترکیبی (`P ∧ Q`, `P ↔ Q`) به زیرهدف‌های سازنده‌شان.
- `cases h`: تحلیل حالت‌ها بر روی یک فرض استقرایی (مثل `P ∨ Q` یا `Bool` یا `Nat`).
- `rcases h with ⟨a, b⟩ | c`: نسخه فوق‌پیشرفته و بازگشتی `cases` برای باز کردن هم‌زمان زوج‌ها، سورهای وجودی و فصل‌ها.
- `induction n with | zero => ... | succ k ih => ...`: اثبات با استقرا و دریافت فرض استقرا `ih`.

## ایدهٔ اصلی

برای ساختن یک هدف ترکیبی از `constructor` و برای شکستن یک فرض ترکیبی از `rcases` استفاده می‌کنیم.

## کاربردها و نکته‌ها

- **تاکتیک مکمل `use a`:** برای اثبات هدف وجودی `∃ x, P x`، شاهد `a` را معرفی کرده و هدف را به `P a` تبدیل می‌کند.

## پیوند با مباحث دیگر

این تاکتیک‌ها پیوند مستقیم میان منطق و ساختار داده استقرایی در Lean 4 هستند.

## مطالعهٔ مرتبط

- [[07 - تاکتیک‌های تصمیم‌گیر جبری و منطقی (ring، linarith، omega، norm_num)]]
- [[01 - پل ۰۱ — اصل تالی (n+1) و تاکتیک induction در Lean 4]]

**پیش‌نیاز پیشنهادی**

[[05 - تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)]]
