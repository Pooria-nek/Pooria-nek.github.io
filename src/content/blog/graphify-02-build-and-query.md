---
title: "سطح ۲ — ساخت، خواندن و به‌روزرسانی گراف"
description: "ساخت اولین Knowledge Graph، پرس‌وجو و به‌روزرسانی بعد از تغییر کد."
language: fa
pubDate: 2026-12-06
category: Graphify
tags: [graphify, cursor, query]
featured: false
series:
  name: "راهنمای Graphify"
  part: 2
  total: 5
---

**هدف:** اولین Knowledge Graph را بسازید، بخوانید و بعد از تغییر کد به‌روز کنید.  
**زمان:** حدود ۱۵–۳۰ دقیقه (بسته به اندازهٔ پروژه)  
**پیش‌نیاز:** [سطح ۱](/blog/graphify-01-installation/) تمام شده باشد.

---

## در یک نگاه

| کار | کجا | دستور |
|---|---|---|
| ساخت کامل | Cursor Agent | `/graphify .` |
| به‌روزرسانی | Cursor Agent | `/graphify . --update` |
| پرس‌وجو | ترمینال | `graphify query "..."` |
| توضیح یک جزء | ترمینال | `graphify explain "..."` |
| مسیر بین دو جزء | ترمینال | `graphify path "A" "B"` |

ساخت کامل از Cursor Agent انجام می‌شود؛ فرض نکنید هر نسخهٔ CLI همان کار را با یک دستور ترمینالی ثابت دارد.

---

## گام ۱ — ساخت اولیه

1. پروژه را در Cursor باز کنید.
2. Workspace را روی ریشهٔ مخزن بگذارید.
3. در Cursor Agent:

```text
/graphify .
```

خروجی معمولاً در `graphify-out/` می‌آید.

---

## گام ۲ — خروجی‌ها را بشناسید

```text
graphify-out/
├── graph.html
├── graph.json
├── GRAPH_REPORT.md
├── manifest.json
└── cache/
```

| فایل | کاربرد |
|---|---|
| `graph.json` | گراف ماشین‌خوان؛ منبع پرس‌وجوی CLI |
| `GRAPH_REPORT.md` | گزارش متنی معماری |
| `graph.html` | نمایش تعاملی در مرورگر |
| `manifest.json` | ردیابی و به‌روزرسانی |
| `cache/` | موقت؛ Commit نشود |

نام و جزئیات خروجی ممکن است بین نسخه‌ها فرق کند.

---

## گام ۳ — خواندن از ترمینال

از ریشهٔ پروژه:

```bash
graphify query "Describe the overall architecture of this project"
graphify explain "MainController"
graphify path "MainController" "MotorDriver"
```

نام‌های نمونه را با کلاس، تابع یا ماژول واقعی پروژه عوض کنید.

### روش استفاده

1. برای دید کلی → `GRAPH_REPORT.md`
2. برای یک کار مشخص → `graphify query` با پرسش محدود
3. برای یک نماد → `graphify explain`
4. برای ارتباط دو بخش → `graphify path`
5. همیشه نتیجه را با سورس واقعی چک کنید؛ گراف جایگزین خواندن کد نیست

---

## گام ۴ — به‌روزرسانی بعد از تغییر کد

در Cursor Agent:

```text
/graphify . --update
```

اگر گراف نیست یا خراب است، اول `/graphify .` بزنید.

از `graphify update .` در اسکریپت استفاده نکنید مگر `graphify --help` نسخهٔ شما آن را نشان دهد.

---

## بررسی موفقیت

| چک | وضعیت موفق |
|---|---|
| `graphify-out/graph.json` | وجود دارد |
| `GRAPH_REPORT.md` | باز می‌شود و محتوا دارد |
| `graphify query "..."` | جواب مرتبط می‌دهد |
| بعد از تغییر کد | `/graphify . --update` بدون خطا |

اگر پرس‌وجو خالی است یا گراف قدیمی است → [سطح ۵](/blog/graphify-05-troubleshooting/)

---

**قبلی:** [سطح ۱ — نصب](/blog/graphify-01-installation/) · **بعدی:** [سطح ۳ — قواعد Cursor](/blog/graphify-03-cursor-rules/)

منابع: [CLI](https://www.graphiffy.com/docs/cli) · [Tutorial](https://www.graphiffy.com/docs/tutorial)
