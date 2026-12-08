---
title: "سطح ۱ — نصب و آماده‌سازی Graphify"
description: "نصب Graphify و ثبت آن در Cursor برای ساخت Knowledge Graph."
language: fa
pubDate: 2026-12-06
category: Graphify
tags: [graphify, cursor, installation]
featured: true
series:
  name: "راهنمای Graphify"
  part: 1
  total: 5
---

**هدف:** Graphify روی سیستم شما نصب شود و برای Cursor ثبت شود.  
**زمان:** حدود ۱۰–۱۵ دقیقه  
**بعد از این سطح:** می‌توانید گراف بسازید (سطح ۲).

---

## در یک نگاه

Graphify کد و مستندات را به یک Knowledge Graph قابل جست‌وجو تبدیل می‌کند. این سطح فقط نصب و ثبت است؛ هنوز گراف ساخته نمی‌شود.

---

## پیش‌نیازها

- Python 3.10 یا بالاتر
- Git
- پروژهٔ محلی برای تحلیل
- Cursor (یا دستیار پشتیبانی‌شده)
- ترمینال

---

## گام ۱ — نصب Graphify

روش پیشنهادی با `uv`:

```bash
uv tool install graphifyy
```

اگر `uv` ندارید، ابتدا آن را از مستندات رسمی نصب کنید. برای کار روزمره، نصب ایزوله با `uv tool` یا `pipx` بهتر از `pip` خام است.

بررسی:

```bash
graphify --version
```

---

## گام ۲ — ثبت در Cursor

از ریشهٔ پروژه‌ای که می‌خواهید با Cursor باز کنید:

```bash
graphify install --platform cursor
```

اگر Cursor باز است و `/graphify` پیدا نشد، Cursor را ببندید و دوباره باز کنید.

---

## گام ۳ — اسکریپت آماده‌سازی (اختیاری)

از ریشهٔ همین بسته یا پروژه‌ای که اسکریپت را کپی کرده‌اید:

```bash
chmod +x scripts/setup-graphify-for-Cursor.sh
./scripts/setup-graphify-for-Cursor.sh
```

اسکریپت CLI را چک می‌کند و Graphify را برای Cursor ثبت می‌کند. **گراف نمی‌سازد.**

---

## گام ۴ — کپی قواعد Cursor

قواعد این بسته در `cursor/rules/` هستند. آن‌ها را به پوشهٔ واقعی Cursor در پروژه ببرید:

```bash
mkdir -p .cursor/rules
cp cursor/rules/*.mdc .cursor/rules/
```

جزئیات قواعد در [سطح ۳](/blog/graphify-03-cursor-rules/) است.

---

## حریم خصوصی

استخراج ساختاری کد معمولاً محلی (AST) است. در تحلیل معنایی اسناد، PDF و فایل‌های غیرکدی ممکن است محتوا از طریق مدل دستیار ارسال شود. قبل از تحلیل مخازن محرمانه، سیاست و backend نسخهٔ خود را بررسی کنید.

---

## بررسی موفقیت

همهٔ این‌ها باید جواب بدهند:

```bash
command -v graphify
graphify --version
graphify --help
```

| چک | وضعیت موفق |
|---|---|
| `graphify` در PATH | پیدا می‌شود |
| نسخه چاپ می‌شود | بدون خطا |
| `/graphify` در Cursor | بعد از restart دیده می‌شود |
| `.cursor/rules/*.mdc` | فایل‌ها کپی شده‌اند |

اگر یکی شکست خورد → [سطح ۵ — عیب‌یابی](/blog/graphify-05-troubleshooting/)

---

**قبلی:** [فهرست سطوح](/blog/) · **بعدی:** [سطح ۲ — ساخت و پرس‌وجو](/blog/graphify-02-build-and-query/)

منابع: [CLI](https://www.graphiffy.com/docs/cli) · [Tutorial](https://www.graphiffy.com/docs/tutorial)
