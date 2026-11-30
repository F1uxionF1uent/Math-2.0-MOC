---
title: "اثبات به مثابه برنامه کامپیوتری (Proofs as Programs)"
english: "Proofs as Programs"
cluster: "06 - تناظر کوری-هاوارد-لمبک (Curry-Howard-Lambek)"
week: "هفته ۶"
difficulty: "L3 — پیشرفته و صوری"
entry_gate: "[[00 - دروازه ورود 02-05 — نظریه نوع‌ها و HoTT]]"
prereq_theory:
  - "[[00 - دروازه ورود 02-05 — نظریه نوع‌ها و HoTT]]"
  - "[[01 - گزاره منطقی به مثابه نوع داده (Propositions as Types)]]"
prereq_tech: "Lean 4 در حالت ترم (Term Mode) + شروع Natural Number Game"
tags:
  - math2
  - foundations
  - curry-howard
  - type-theory
status: complete
---

## تعریف

نیمه دوم تناظر کوری-هاوارد بیان می‌کند هر **اثبات** از گزاره $P$ دقیقاً یک **برنامه (ترم)** `t` با نوع `t : P` است. برای مثال، اثبات $P \to Q$ برنامه‌ای است که اثباتی از $P$ را می‌گیرد و اثباتی از $Q$ تولید می‌کند.

## ایدهٔ اصلی

وقتی در Lean 4 یک برهان می‌نویسید (حتی در حالت تاکتیک)، در پس‌زمینه تاکتیک‌ها صرفاً در حال ساختن یک **ترم لامبدا (برنامه)** هستند که در پایان تحویل هسته Type Checker داده می‌شود.

## کاربردها و نکته‌ها

```lean
-- اثبات (P ∧ Q → Q ∧ P) در حالت ترم به عنوان یک تابع
theorem and_comm_term (P Q : Prop) : P ∧ Q → Q ∧ P :=
  fun h => ⟨h.2, h.1⟩
```

## مطالعهٔ مرتبط

- [[01 - گزاره منطقی به مثابه نوع داده (Propositions as Types)]]
- [[03 - حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)]]

**پیش‌نیاز پیشنهادی**

[[01 - گزاره منطقی به مثابه نوع داده (Propositions as Types)]]
