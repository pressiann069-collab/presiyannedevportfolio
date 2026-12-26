# Presiyan Nedev — личен сайт / портфолио

Двуезичен (EN/BG) статичен сайт: Vite + React + TanStack Router + Tailwind CSS.
Публикува се безплатно на **GitHub Pages** автоматично при всеки push в `main`.

## Локално

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # проверки на съдържанието
npm run build    # готов сайт в dist/
```

## Къде се редактира съдържанието

| Какво | Файл |
| --- | --- |
| Всички текстове EN / BG | `src/content/en.ts`, `src/content/bg.ts` |
| Имейл, LinkedIn, GitHub, линкове към сертификати | `src/content/site.ts` |
| Проекти (портфолио) | `src/content/portfolio.ts` |
| Образование в процес | `src/content/education.ts` |
| Снимка и PDF-и | `public/files/` (виж README там) |
| Страници | `src/routes/` (един файл = една страница) |
| AI агенти (отделни страници на `/ai-agents/`) | `ai-agents/`, `src/ai-agents/`, картите: `src/components/AiAgents.tsx` |
| Цветове и шрифтове | `src/styles.css` |

## Публикуване в GitHub Pages

1. Създай репо в GitHub и push-ни този код в клон `main`.
2. В репото: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow-ът `.github/workflows/deploy.yml` билдва и публикува сайта.
   Адресът е `https://<username>.github.io/<repo>/`
   (или `https://<username>.github.io/`, ако репото се казва `<username>.github.io`).

Пътят (base path) се настройва автоматично, а `404.html` позволява директни линкове към вътрешни страници.
