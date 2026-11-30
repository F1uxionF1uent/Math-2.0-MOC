---
title: "آزمایشگاه بازی اعداد طبیعی (Natural Number Game)"
english: "The Natural Number Game (NNG4)"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[07 - تاکتیک‌های تصمیم‌گیر جبری و منطقی (ring، linarith، omega، norm_num)]]"
prereq_tech: "VS Code + Lean 4 Infoview + مخزن *Mathematics in Lean*"
tags:
  - math2
  - lean4
  - formalization
  - lean4
  - practice
  - NNG
status: complete
---

## تعریف

**بازی اعداد طبیعی (NNG4)** طراحی‌شده توسط کوین بازارد و جان اوگنیو یک محیط تعاملی تحت وب در Lean 4 است که کاربر در آن بدون هیچ پیش‌زمینه‌ای، تمام قوانین حساب (جمع، ضرب، توان، نامساوی و استلزام) را صرفاً از اصول پئانو (`zero`, `succ`) با تاکتیک‌های `rw`, `induction`, `apply`, `intro` اثبات می‌کند.

## ایدهٔ اصلی

NNG4 مثل «بازی پازل ویدیویی» برای مغز ریاضی است: پس از چند ساعت بازی، ناگهان معنای واقعی `rw`، استقرا و حس کامپایل شدن سبز یک قضیه در رگ‌های ذهنتان می‌نشیند.

## کاربردها و نکته‌ها

- **سیر جهان‌های بازی:** Tutorial $\to$ Addition $\to$ Multiplication $\to$ Power $\to$ Implication $\to$ Advanced Addition/Multiplication $\to$ `≤` World.
- **جایگاه در برنامه ۲۴ هفته‌ای:** شروع در هفته ۶ و اتمام کامل تمام جهان‌ها در هفته ۷.

## مطالعهٔ مرتبط

- [[02 - کوین بازارد — پروژه Xena و تحول آموزش دانشگاهی ریاضی]]
- [[03 - اعداد طبیعی (ℕ) و تعریف بازگشتی جمع و ضرب]]

**پیش‌نیاز پیشنهادی**

[[07 - تاکتیک‌های تصمیم‌گیر جبری و منطقی (ring، linarith، omega، norm_num)]]
