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

# تاکتیک‌های ساختاری (induction، cases، rcases، constructor)

> **معادل انگلیسی:** Structural Tactics: induction, cases, rcases & constructor | **خوشه:** 02 - اتم‌های کدنویسی ریاضی در Lean 4 | **برنامه درسی:** هفته ۱۷

> [!info]- پیش‌نیازهای ورود به این یادداشت
> - **دروازه ورود بخش:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]
> - **پیش‌نیاز نظری:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]، [[05 - تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)]]
> - **پیش‌نیاز فنی:** VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*
> - **سطح تسلط هدف:** L2 — عملی و صوری

## تعریف دقیق و صورت‌بندی

تاکتیک‌هایی که بر ساختار انواع استقرایی و ادوات منطقی عمل می‌کنند:
- `constructor`: شکستن هدف‌های ترکیبی (`P ∧ Q`, `P ↔ Q`) به زیرهدف‌های سازنده‌شان.
- `cases h`: تحلیل حالت‌ها بر روی یک فرض استقرایی (مثل `P ∨ Q` یا `Bool` یا `Nat`).
- `rcases h with ⟨a, b⟩ | c`: نسخه فوق‌پیشرفته و بازگشتی `cases` برای باز کردن هم‌زمان زوج‌ها، سورهای وجودی و فصل‌ها.
- `induction n with | zero => ... | succ k ih => ...`: اثبات با استقرا و دریافت فرض استقرا `ih`.

## شهود و تصویر ذهنی

برای ساختن یک هدف ترکیبی از `constructor` و برای شکستن یک فرض ترکیبی از `rcases` استفاده می‌کنیم.

## نکات کلیدی، ساختار و مثال

- **تاکتیک مکمل `use a`:** برای اثبات هدف وجودی `∃ x, P x`، شاهد `a` را معرفی کرده و هدف را به `P a` تبدیل می‌کند.

## جایگاه در معماری Math 2.0

این تاکتیک‌ها پیوند مستقیم میان منطق و ساختار داده استقرایی در Lean 4 هستند.

## پیوندهای مرتبط

- [[00 - نقشه اصلی (Math 2.0 Master MOC)]]
- [[07 - تاکتیک‌های تصمیم‌گیر جبری و منطقی (ring، linarith، omega، norm_num)]]
- [[01 - پل ۰۱ — اصل تالی (n+1) و تاکتیک induction در Lean 4]]
