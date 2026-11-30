---
title: "صورت‌بندی گزاره (theorem، lemma، example، sorry)"
english: "Stating Propositions: theorem, lemma, example & sorry"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[01 - تعریف اشیاء (def، structure، class، inductive، abbrev)]]"
prereq_tech: "VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*"
tags:
  - math2
  - lean4
  - formalization
  - lean4
  - syntax
status: complete
---

# صورت‌بندی گزاره (theorem، lemma، example، sorry)

> **معادل انگلیسی:** Stating Propositions: theorem, lemma, example & sorry | **خوشه:** 02 - اتم‌های کدنویسی ریاضی در Lean 4 | **برنامه درسی:** هفته ۱۷

> [!info]- پیش‌نیازهای ورود به این یادداشت
> - **دروازه ورود بخش:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]
> - **پیش‌نیاز نظری:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]، [[01 - تعریف اشیاء (def، structure، class، inductive، abbrev)]]
> - **پیش‌نیاز فنی:** VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*
> - **سطح تسلط هدف:** L2 — عملی و صوری

## تعریف دقیق و صورت‌بندی

- `theorem` و `lemma` (در Mathlib): تعریف یک گزاره نام‌گذاری‌شده با نوعی در جهان `Prop` که اثبات آن به دلیل Proof Irrelevance هنگام کامپایل پاک می‌شود.
- `example`: گزاره‌ای بی‌نام برای تمرین یا تست سریع.
- `sorry`: یک **اصل موضوع موقت جعلی** که هر هدفی را می‌بندد اما هشدار کامپایلر ایجاد می‌کند — ابزار کلیدی برای طراحی اسکلت (Blueprint) اثبات پیش از پر کردن جزئیات!

## شهود و تصویر ذهنی

`sorry` مثل گذاشتن یک «جعبه خالی برچسب‌دار» در نقشه ساختمان است تا اول مطمئن شوی کل معماری سر هم می‌شود، و بعد تیم یا AI هر جعبه را جداگانه پر کند.

## نکات کلیدی، ساختار و مثال

```lean
theorem add_zero_right (n : Nat) : n + 0 = n := by
  rfl
```
- **قانون طلایی تحویل:** یک پروژه صوری تنها زمانی کامل است که هیچ `sorry` در کل درخت وابستگی آن باقی نمانده باشد.

## جایگاه در معماری Math 2.0

کل گردش کار `Draft-Sketch-Prove` و پروژه‌های جمعی روی GitHub حول شکستن یک قضیه به لم‌های `sorry`-دار و پر کردن آن‌ها می‌چرخد.

## پیوندهای مرتبط

- [[00 - نقشه اصلی (Math 2.0 Master MOC)]]
- [[03 - حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)]]
- [[05 - تجزیه سلسله‌مراتبی زیرهدف‌ها (Draft-Sketch-Prove)]]
