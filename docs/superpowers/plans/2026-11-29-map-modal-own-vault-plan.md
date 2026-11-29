# نمایش مخزن گنج در مدال نقشه Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** نمایش مخزن گنج بازیکن فعال در مدال کارت «نقشه» با همان کارت برتر هر نماد و شمارندهٔ موجود در بازی.

**Architecture:** از شرط موجود ساخت `playerVault` در `ask()` استفاده می‌شود و فقط عنوان «نقشه» به فهرست قابلیت‌های فعال‌کنندهٔ آن اضافه می‌شود. هیچ ساختار HTML یا سبک جدیدی ساخته نمی‌شود.

**Tech Stack:** JavaScript مرورگر، HTML تولیدشده در runtime، تست‌های قراردادی Node.js.

**Spec:** `docs/superpowers/specs/2026-11-29-map-modal-own-vault-design.md`

## Global Constraints

- بخش کارت‌های رو‌شدهٔ نوبت جاری باید بدون تغییر بماند.
- نمایش مخزن باید از `decision-own-vault` و `topCard` موجود استفاده کند.
- منطق انتخاب کارت‌های سوخته و سایر قابلیت‌ها نباید تغییر کند.

## Review Focus

- مدال نقشه باید بخش مخزن گنج را فعال کند؛ تست قراردادی شرط «نقشه» را بررسی می‌کند.
- قابلیت‌هایی که قبلاً مخزن را نشان می‌دادند باید همچنان فعال بمانند؛ همان تست فهرست کامل را بررسی می‌کند.
- قابلیت‌هایی که نباید مخزن را نشان دهند نباید ناخواسته تغییر کنند؛ تست شرط دقیق را بررسی می‌کند.

### Task 1: فعال‌کردن مخزن گنج در مدال نقشه

**Files:**
- Modify: `games/zir-khaki/app.js:156-160`
- Test: `tests/zir-map-modal-vault.cjs`

**Interfaces:**
- Consumes: شرط عنوان قابلیت در تابع `ask()` و بخش HTML موجود `playerVault`.
- Produces: مدال «نقشه» شامل بخش `decision-own-vault` پیش از شبکهٔ انتخاب کارت.

- [ ] **Step 1: Write the failing test**

  تست باید فایل `app.js` را بخواند و بررسی کند که شرط فعال‌سازی مخزن شامل «خنجر»، «نعل»، «رند و نعل» و «نقشه» است.

- [ ] **Step 2: Run test to verify it fails**

  Run: `node tests/zir-map-modal-vault.cjs`
  Expected: FAIL چون «نقشه» هنوز در شرط نیست.

- [ ] **Step 3: Implement the minimal code change**

  در شرط `playerVault` فقط `'نقشه'` را به آرایهٔ عنوان‌های مجاز اضافه کن.

- [ ] **Step 4: Run targeted verification**

  Run: `node tests/zir-map-modal-vault.cjs; node --check games/zir-khaki/app.js`
  Expected: PASS و بدون خطای syntax.

- [ ] **Step 5: Run the project test command and inspect the diff**

  Run: `npm test` و `git diff --check`
  Expected: تست جدید و تست‌های مرتبط سبز باشند؛ هر شکست محیطی یا نامرتبط در گزارش نهایی ذکر شود.

- [ ] **Step 6: Commit**

  ```bash
  git add games/zir-khaki/app.js tests/zir-map-modal-vault.cjs
  git commit -m "Show player vault in map modal"
  ```
