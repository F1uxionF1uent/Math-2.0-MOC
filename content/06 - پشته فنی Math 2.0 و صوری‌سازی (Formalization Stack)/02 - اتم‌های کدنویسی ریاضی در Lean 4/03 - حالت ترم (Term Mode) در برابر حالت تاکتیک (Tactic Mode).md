---
title: "حالت ترم (Term Mode) در برابر حالت تاکتیک (Tactic Mode)"
english: "Term Mode vs. Tactic Mode in Lean 4"
cluster: "02 - اتم‌های کدنویسی ریاضی در Lean 4"
week: "هفته ۱۷"
difficulty: "L2 — عملی و صوری"
entry_gate: "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
prereq_theory:
  - "[[00 - دروازه ورود 06-02 — کدنویسی در Lean 4]]"
  - "[[02 - صورت‌بندی گزاره (theorem، lemma، example، sorry)]]"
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

در Lean 4 دو سبک برای نوشتن اثبات وجود دارد:
- **حالت ترم (Term Mode):** ساخت مستقیم عبارت لامبدا/تابع که دقیقاً نوع گزاره را داشته باشد (فشرده، سریع و شفاف برای اثبات‌های کوتاه).
- **حالت تاکتیک (Tactic Mode با کلیدواژه `by`):** نوشتن دنباله‌ای از فرمان‌های تعاملی گام‌به‌گام که هدف (`Goal`) را از عقب به جلو یا فرض‌ها را از جلو به عقب تغییر می‌دهند.

## ایدهٔ اصلی

حالت ترم مانند ساخت مستقیم مجسمه با دست است؛ حالت تاکتیک مانند دادن دستورهای گام‌به‌گام به یک ربات مجسمه‌ساز در حالی که هر لحظه نتیجه را در Infoview می‌بینید!

## کاربردها و نکته‌ها

```lean
-- حالت ترم:
example (P Q : Prop) (hp : P) (hq : Q) : Q ∧ P := ⟨hq, hp⟩

-- حالت تاکتیک:
example (P Q : Prop) (hp : P) (hq : Q) : Q ∧ P := by
  constructor
  · exact hq
  · exact hp
```

## پیوند با مباحث دیگر

بخش اعظم اثبات‌های پژوهشی و عامل‌های AI در حالت تاکتیک کار می‌کنند، چون در هر گام «حالت هدف» مشخصی برای یادگیری تقویتی وجود دارد.

## مطالعهٔ مرتبط

- [[04 - تاکتیک‌های پایه (intro، exact، apply، refine، have)]]
- [[02 - اثبات به مثابه برنامه کامپیوتری (Proofs as Programs)]]

**پیش‌نیاز پیشنهادی**

[[02 - صورت‌بندی گزاره (theorem، lemma، example، sorry)]]
