---
title: "سطح ۵ — عیب‌یابی"
description: "رفع مشکلات رایج Graphify و Cursor."
language: fa
pubDate: 2026-12-06
category: Graphify
tags: [graphify, troubleshooting]
featured: false
series:
  name: "راهنمای Graphify"
  part: 5
  total: 5
---

**هدف:** مشکل رایج را از روی علامت پیدا کنید و سریع درست کنید.  
**زمان:** فقط وقتی گیر کرده‌اید  
**پیش‌نیاز:** بسته به مورد، سطوح ۱–۴

هر بخش: **علامت → کارهایی که بکنید → چه وقت بروید جلو.**

---

## ۱) فرمان `graphify` پیدا نمی‌شود

**علامت:** `command not found: graphify`

```bash
command -v graphify
graphify --version
```

**کارها:**

1. مطمئن شوید نصب شده (`uv tool install graphifyy`).
2. مسیر executable مربوط به `uv tool` یا `pipx` در `PATH` باشد.
3. ترمینال را ببندید و دوباره باز کنید.

**موفق:** `graphify --version` چاپ می‌شود. → برگردید به [سطح ۱](/blog/graphify-01-installation/)

---

## ۲) دستور `/graphify` در Cursor نیست

**علامت:** Agent دستور `/graphify` را نمی‌شناسد

```bash
graphify install --platform cursor
```

سپس Cursor را کاملاً ببندید و دوباره باز کنید. Workspace باید ریشهٔ مخزن باشد.

**موفق:** `/graphify` در Agent دیده می‌شود. → [سطح ۲](/blog/graphify-02-build-and-query/)

---

## ۳) گراف وجود ندارد

**علامت:** پوشهٔ `graphify-out/` نیست یا خالی است

در Cursor Agent از ریشهٔ مخزن:

```text
/graphify .
```

سپس:

```bash
ls -lh graphify-out/
```

**موفق:** حداقل `graph.json` و ترجیحاً `GRAPH_REPORT.md` موجودند.

---

## ۴) پرس‌وجو نتیجه‌ای ندارد

**علامت:** جواب خالی، خیلی کلی، یا نامرتبط

```bash
graphify query "Ask a specific question about a known module"
```

پرسش را دقیق‌تر کنید و نام واقعی کلاس، تابع یا فایل را بگذارید. اگر پروژه عوض شده، اول گراف را به‌روز کنید.

**موفق:** جواب به ماژول/نماد شناخته‌شده اشاره می‌کند.

---

## ۵) گراف قدیمی است

**علامت:** گزارش با کد فعلی نمی‌خواند؛ مسیرها اشتباه‌اند

در Cursor Agent:

```text
/graphify . --update
```

اگر تغییر خیلی بزرگ است یا نتیجه قابل اعتماد نیست:

```text
/graphify .
```

**موفق:** خروجی با سورس فعلی هم‌خوان است. فقط وجود `graph.json` به‌معنی تازه بودن نیست.

---

## ۶) فایل‌های محلی ناخواسته در Git

**علامت:** `cache/` یا فایل‌های machine-specific در `git status`

```bash
git status --short
```

فقط cache و فایل‌های واقعاً وابسته به ماشین را Ignore کنید. کل `graphify-out/` را Ignore نکنید.

جزئیات Commit → [سطح ۴](/blog/graphify-04-team-and-git/)

---

## قانون مهم

وجود `graph.json` یعنی Snapshot هست؛ یعنی الزاماً با سورس امروز یکی نیست. قبل از اتکا، با گزارش و یک `query` کوتاه صحتش را بسنجید.

---

**قبلی:** [سطح ۴ — Git و تیم](/blog/graphify-04-team-and-git/) · **فهرست سطوح:** [/blog/](/blog/)
