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

## تعریف

پنج تاکتیک پرکاربرد روزمره در Lean 4:
- `intro x h`: معرفی متغیر برای `∀ x` یا فرض برای `P → Q`.
- `exact e`: بستن کامل هدف هنگامی که عبارت `e` دقیقاً هم‌نوع هدف است.
- `apply h`: اعمال استلزام `h : A → B` به صورت معکوس روی هدف `B` (تبدیل هدف به `A`).
- `refine e`: مانند `exact` اما با اجازه گذاشتن جای‌خالی (`?_`) که به زیرهدف جدید تبدیل می‌شود.
- `have h : T := ...`: اثبات یک لم میانی محلی (استدلال روبه‌جلو).

## ایدهٔ اصلی

`apply` استدلال روبه‌عقب (از هدف به پیش‌نیازها) و `have` استدلال روبه‌جلو (از فرض‌ها به نتایج میانی) است.

## کاربردها و نکته‌ها

```lean
example (P Q R : Prop) (h1 : P → Q) (h2 : Q → R) : P → R := by
  intro hp
  have hq : Q := h1 hp
  exact h2 hq
```

## پیوند با مباحث دیگر

این ۵ تاکتیک ترجمه مستقیم قواعد استنتاج طبیعی گنتسن هستند و اسکلت ۹۰٪ اثبات‌های Lean را می‌سازند.

## مطالعهٔ مرتبط

- [[05 - تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)]]
- [[04 - استنتاج طبیعی (Natural Deduction) گنتسن]]

**پیش‌نیاز پیشنهادی**

[[03 - حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)]]
