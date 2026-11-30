---
title: "تعریف اشیاء (def، structure، class، inductive، abbrev)"
english: "Defining Objects in Lean 4"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_tech: "VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*"
tags:
  - math2
  - lean4
  - formalization
  - lean4
  - syntax
status: complete
---

## تعریف

پنج کلیدواژه اصلی برای ساخت مفاهیم ریاضی در Lean 4:
- `def`: تعریف تابع یا شیء عادی.
- `abbrev`: مخفف شفاف (Reducible) که بررسی‌کننده نوع به‌طور خودکار آن را باز می‌کند.
- `inductive`: تعریف نوع استقرایی با سازنده‌ها (مانند `Nat`, `List`).
- `structure`: نوع استقرایی تک‌سازنده با فیلدهای نام‌گذاری‌شده (مانند زوج، نقطه یا گروه).
- `class`: مانند `structure` اما با جست‌وجوی خودکار نمونه (Typeclass Synthesis) در پس‌زمینه.

## ایدهٔ اصلی

از `structure` برای بسته‌بندی داده‌ها و از `class` برای ساختارهای ریاضی که روی یک نوع «یکتا و متعارف»اند (مثل `Group G` یا `TopologicalSpace X`) استفاده می‌کنیم.

## کاربردها و نکته‌ها

```lean
class MyMonoid (α : Type) where
  mul : α → α → α
  one : α
  mul_assoc : ∀ a b c, mul (mul a b) c = mul a (mul b c)
  one_mul : ∀ a, mul one a = a
```

## پیوند با مباحث دیگر

انتخاب درست میان `structure` و `class` مهم‌ترین تصمیم معماری هنگام طراحی کتابخانه در Lean 4 است.

## مطالعهٔ مرتبط

- [[02 - صورت‌بندی گزاره (theorem، lemma، example، sorry)]]
- [[02 - سلسله‌مراتب کلاس‌های نوع (Typeclass Hierarchy) و مسئله لوزی]]
