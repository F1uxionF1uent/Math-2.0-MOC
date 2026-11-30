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

# تاکتیک‌های بازنویسی و ساده‌سازی (rw، simp، dsimp، calc)

> **معادل انگلیسی:** Rewriting & Simplification: rw, simp, dsimp & calc | **خوشه:** 02 - اتم‌های کدنویسی ریاضی در Lean 4 | **برنامه درسی:** هفته ۱۷

> [!info]- پیش‌نیازهای ورود به این یادداشت
> - **دروازه ورود بخش:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]
> - **پیش‌نیاز نظری:** [[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]، [[04 - تاکتیک‌های پایه (intro، exact، apply، refine، have)]]
> - **پیش‌نیاز فنی:** VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*
> - **سطح تسلط هدف:** L2 — عملی و صوری

## تعریف دقیق و صورت‌بندی

- `rw [h]` (و جهت معکوس `rw [← h]`): جایگزینی سمت چپ تساوی `h : a = b` با سمت راست در هدف (یا در فرض با `rw [h] at hp`).
- `simp`: ساده‌سازی خودکار و تکراری با استفاده از هزاران لم برچسب‌خورده `@[simp]` در Mathlib.
- `dsimp`: ساده‌سازی صرفاً تعریفی (کاهش بتا بدون نیاز به لم تساوی).
- `calc`: بلوک محاسباتی چندخطی و خوانا برای زنجیره‌ای از تساوی‌ها و نامساوی‌ها (`=`, `≤`, `<`).

## شهود و تصویر ذهنی

`calc` همان سبک نگارش زنجیره‌ای روی کاغذ ($a = b \le c = d$) است که اثبات‌های Lean را برای خواننده انسانی شفاف و زیبا می‌کند.

## نکات کلیدی، ساختار و مثال

```lean
example (a b : Nat) (h1 : a = b) (h2 : b = 5) : a + 1 = 6 := by
  calc a + 1 = b + 1 := by rw [h1]
    _ = 5 + 1 := by rw [h2]
    _ = 6 := rfl
```

## جایگاه در معماری Math 2.0

ترکیب `rw` و `calc` ابزار اصلی کنترل دقیق روی اثبات‌های جبری و تحلیلی است.

## پیوندهای مرتبط

- [[00 - نقشه اصلی (Math 2.0 Master MOC)]]
- [[06 - تاکتیک‌های ساختاری (induction، cases، rcases، constructor)]]
- [[03 - رابطه تساوی (=) و اصول جایگزینی لایبنیتس]]
