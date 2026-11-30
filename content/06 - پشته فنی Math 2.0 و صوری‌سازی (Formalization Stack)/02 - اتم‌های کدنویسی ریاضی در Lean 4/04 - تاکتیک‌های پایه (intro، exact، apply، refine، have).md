---
title: "تاکتیک‌های پایه (intro، exact، apply، refine، have)"
english: "Core Tactics: intro, exact, apply, refine & have"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[03 - حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)]]"
prereq_tech: "VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*"
tags:
  - math2
  - lean4
  - formalization
  - lean4
  - tactics
status: complete
---

# تاکتیک‌های پایه (intro، exact، apply، refine، have)

> **معادل انگلیسی:** Core Tactics: intro, exact, apply, refine & have | **خوشه:** 02 - اتم‌های کدنویسی ریاضی در Lean 4 | **برنامه درسی:** هفته ۱۷

> [!info]- پیش‌نیازهای ورود به این یادداشت
> - **دروازه ورود بخش:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]
> - **پیش‌نیاز نظری:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]، [[03 - حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)]]
> - **پیش‌نیاز فنی:** VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*
> - **سطح تسلط هدف:** L2 — عملی و صوری

## تعریف دقیق و صورت‌بندی

پنج تاکتیک پرکاربرد روزمره در Lean 4:
- `intro x h`: معرفی متغیر برای `∀ x` یا فرض برای `P → Q`.
- `exact e`: بستن کامل هدف هنگامی که عبارت `e` دقیقاً هم‌نوع هدف است.
- `apply h`: اعمال استلزام `h : A → B` به صورت معکوس روی هدف `B` (تبدیل هدف به `A`).
- `refine e`: مانند `exact` اما با اجازه گذاشتن جای‌خالی (`?_`) که به زیرهدف جدید تبدیل می‌شود.
- `have h : T := ...`: اثبات یک لم میانی محلی (استدلال روبه‌جلو).

## شهود و تصویر ذهنی

`apply` استدلال روبه‌عقب (از هدف به پیش‌نیازها) و `have` استدلال روبه‌جلو (از فرض‌ها به نتایج میانی) است.

## نکات کلیدی، ساختار و مثال

```lean
example (P Q R : Prop) (h1 : P → Q) (h2 : Q → R) : P → R := by
  intro hp
  have hq : Q := h1 hp
  exact h2 hq
```

## جایگاه در معماری Math 2.0

این ۵ تاکتیک ترجمه مستقیم قواعد استنتاج طبیعی گنتسن هستند و اسکلت ۹۰٪ اثبات‌های Lean را می‌سازند.

## پیوندهای مرتبط

- [[00 - نقشه اصلی (Math 2.0 Master MOC)]]
- [[05 - تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)]]
- [[04 - استنتاج طبیعی (Natural Deduction) گنتسن]]
