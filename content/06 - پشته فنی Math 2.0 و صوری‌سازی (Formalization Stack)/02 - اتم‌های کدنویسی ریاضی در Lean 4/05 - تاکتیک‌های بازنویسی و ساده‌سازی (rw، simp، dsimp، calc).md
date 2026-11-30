---
title: "تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)"
english: "Rewriting & Simplification: rw, simp, dsimp & calc"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[04 - تاکتیک‌های پایه (intro، exact، apply، refine، have)]]"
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

- `rw [h]` (و جهت معکوس `rw [← h]`): جایگزینی سمت چپ تساوی `h : a = b` با سمت راست در هدف (یا در فرض با `rw [h] at hp`).
- `simp`: ساده‌سازی خودکار و تکراری با استفاده از هزاران لم برچسب‌خورده `@[simp]` در Mathlib.
- `dsimp`: ساده‌سازی صرفاً تعریفی (کاهش بتا بدون نیاز به لم تساوی).
- `calc`: بلوک محاسباتی چندخطی و خوانا برای زنجیره‌ای از تساوی‌ها و نامساوی‌ها (`=`, `≤`, `<`).

## ایدهٔ اصلی

`calc` همان سبک نگارش زنجیره‌ای روی کاغذ ($a = b \le c = d$) است که اثبات‌های Lean را برای خواننده انسانی شفاف و زیبا می‌کند.

## کاربردها و نکته‌ها

```lean
example (a b : Nat) (h1 : a = b) (h2 : b = 5) : a + 1 = 6 := by
  calc a + 1 = b + 1 := by rw [h1]
    _ = 5 + 1 := by rw [h2]
    _ = 6 := rfl
```

## پیوند با مباحث دیگر

ترکیب `rw` و `calc` ابزار اصلی کنترل دقیق روی اثبات‌های جبری و تحلیلی است.

## مطالعهٔ مرتبط

- [[06 - تاکتیک‌های ساختاری (induction، cases، rcases، constructor)]]
- [[03 - رابطه تساوی (=) و اصول جایگزینی لایبنیتس]]

**پیش‌نیاز پیشنهادی**

[[04 - تاکتیک‌های پایه (intro، exact، apply، refine، have)]]
