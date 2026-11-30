---
title: "انواع استقرایی (Inductive Types) و قوانین حذف (Eliminators)"
english: "Inductive Types & Eliminators"
cluster: "05 - نظریه نوع‌ها و بنیادهای نوین (Type Theory & HoTT)"
week: "هفته ۶"
difficulty: "L3 — پیشرفته و صوری"
entry_gate: "[[00 - دروازه ورود 02-05 — نظریه نوع‌ها و HoTT]]"
prereq_theory:
  - "[[00 - دروازه ورود 02-05 — نظریه نوع‌ها و HoTT]]"
  - "[[05 - سلسله‌مراتب جهان‌های نوع (Type Universes) و پارادوکس ژیرار]]"
prereq_tech: "محیط فعال Lean 4 در VS Code + توابع بی‌نام (`fun =>`)"
tags:
  - math2
  - foundations
  - type-theory
  - inductive
status: complete
---

## تعریف

**نوع استقرایی** نوعی است که با فهرست کردن تمام راه‌های ساخت اعضای آن (**سازنده‌ها / Constructors**) تعریف می‌شود. کامپایلر به‌طور خودکار برای هر نوع استقرایی یک **قانون حذف / بازگشتگر (Eliminator / Recursor)** تولید می‌کند که هم بازگشت و هم استقرا را ممکن می‌سازد.

## ایدهٔ اصلی

برای ساخت `Nat` کافی است دو دکمه تعریف کنید: `zero : Nat` و `succ : Nat → Nat`. قانون حذف آن دقیقاً همان اصل استقرای پئانو است!

## کاربردها و نکته‌ها

```lean
inductive MyNat where
  | zero : MyNat
  | succ : MyNat → MyNat
```
- **شرط مثبت بودن اکید (Strict Positivity):** برای حفظ سازگاری منطقی، نام نوع استقرایی نباید در سمت چپ پیکانِ ورودی سازنده خودش ظاهر شود.

## پیوند با مباحث دیگر

از `Bool` و `Nat` تا `List`، `And`، `Or` و حتی خودِ تساوی `Eq` در Lean 4 همگی انواع استقرایی هستند.

## مطالعهٔ مرتبط

- [[01 - تعریف اشیاء (def، structure، class، inductive، abbrev)]]
- [[01 - پل ۰۱ — اصل تالی (n+1) و تاکتیک induction در Lean 4]]

**پیش‌نیاز پیشنهادی**

[[05 - سلسله‌مراتب جهان‌های نوع (Type Universes) و پارادوکس ژیرار]]
