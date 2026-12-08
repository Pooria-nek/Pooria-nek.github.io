---
title: "سطح ۳ — قواعد Cursor"
description: "فعال‌سازی قواعد آماده Cursor و گردش‌کار قبل/بعد از تغییر."
language: fa
pubDate: 2026-12-06
category: Graphify
tags: [graphify, cursor, rules]
featured: false
series:
  name: "راهنمای Graphify"
  part: 3
  total: 5
---

**هدف:** قواعد آماده را در پروژه فعال کنید و گردش‌کار ثابت قبل/بعد از تغییر را بلد باشید.  
**زمان:** حدود ۱۰ دقیقه  
**پیش‌نیاز:** [سطح ۱](/blog/graphify-01-installation/) (کپی قواعد) و ترجیحاً [سطح ۲](/blog/graphify-02-build-and-query/).

---

## در یک نگاه

Cursor Rules دستورالعمل پایدار پروژه برای Agent هستند. تضمین فنی صددرصد نیستند؛ برای اجبار واقعی از تست، CI یا Hook استفاده کنید. `alwaysApply: true` فقط یعنی قاعده همیشه به Agent داده می‌شود.

---

## گام ۱ — محل فایل‌ها

در این بسته:

```text
cursor/rules/
├── graphify-first.mdc
├── architecture.mdc
├── code-quality.mdc
├── testing.mdc
├── debugging.mdc
├── documentation.mdc
├── security.mdc
└── dependencies.mdc
```

در پروژهٔ واقعی باید اینجا باشند:

```text
.cursor/rules/
```

اگر هنوز کپی نکرده‌اید:

```bash
mkdir -p .cursor/rules
cp cursor/rules/*.mdc .cursor/rules/
```

---

## گام ۲ — هر قاعده چه می‌گوید

| فایل | نقش |
|---|---|
| `graphify-first.mdc` | قبل و بعد از تغییر، گراف را ببین / به‌روز کن |
| `architecture.mdc` | معماری موجود را حفظ کن |
| `code-quality.mdc` | خوانایی و نگهداشت |
| `testing.mdc` | تست و اعتبارسنجی |
| `debugging.mdc` | علت اصلی خطا، نه وصلهٔ سطحی |
| `documentation.mdc` | همگام‌سازی مستندات |
| `security.mdc` | ملاحظات امنیتی |
| `dependencies.mdc` | مدیریت وابستگی‌ها |

قواعد زبان/سخت‌افزار (مثل Embedded یا CMake) را جدا بگذارید و فقط روی فایل‌های مرتبط فعال کنید؛ روی همهٔ پروژه‌ها `alwaysApply` نکنید.

---

## گام ۳ — گردش‌کار پیشنهادی

### قبل از تغییر

1. `GRAPH_REPORT.md` را نگاه کنید.
2. با `graphify query` بخش مرتبط را پیدا کنید.
3. در صورت نیاز `graphify explain` و `graphify path`.
4. سورس واقعی را بخوانید.
5. وابستگی، اثر جانبی و تست لازم را مشخص کنید.

### بعد از تغییر

1. تست و Build مرتبط را اجرا کنید.
2. در Cursor Agent: `/graphify . --update`
3. موفقیت به‌روزرسانی را چک کنید.
4. اگر شکست خورد، صریح بگویید؛ ادعا نکنید گراف تازه است.

---

## بررسی موفقیت

| چک | وضعیت موفق |
|---|---|
| `.cursor/rules/*.mdc` | حداقل `graphify-first.mdc` موجود است |
| Agent | قواعد را در زمینه می‌بیند / رعایت می‌کند |
| بعد از تغییر | گراف به‌روز شده یا شکست گزارش شده |

---

**قبلی:** [سطح ۲ — ساخت و پرس‌وجو](/blog/graphify-02-build-and-query/) · **بعدی:** [سطح ۴ — Git و تیم](/blog/graphify-04-team-and-git/)
