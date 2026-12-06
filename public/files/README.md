# Файлове за сайта

- `presiyan-nedev.png` — профилна снимка (About, Contact, CV)
- `Presiyan-Nedev-Marketing-Portfolio-2026.pdf` — резервен PDF, ако някое кейс стъди няма собствен PDF (по желание)

## CV

CV-то **не се качва ръчно**. При всяко публикуване `scripts/build-cv.mjs` го генерира
от съдържанието на сайта (`src/content/en.ts`, `bg.ts`, `education.ts`) като
`Presiyan-Nedev-CV.pdf` (EN) и `Presiyan-Nedev-CV-BG.pdf` (BG). Шаблонът е в
`src/cv-print/`. Нов сертификат или кейс стъди в сайта = обновено CV.

## Case studies

`case-studies/en/<slug>.pdf` и `case-studies/bg/<slug>.pdf` — PDF за всяко кейс стъди.
Сайтът дава PDF-а на езика на посетителя, а ако го няма — другия. Откриват се автоматично при build.
