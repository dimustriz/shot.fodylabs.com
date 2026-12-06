# FodyShot — план запуска и продвижения

> Каналы, порядок и KPI на первые недели после публикации.
> Готовые тексты — в `launch-copy.md`. Листинг и legal — в соседней папке `store/`.

## Цель
- Первые **50–100 установок** расширения (Chrome Web Store) за 2–3 недели.
- **5–10 отзывов** (5★) в Chrome Web Store (+ оценки в App Store по мере выхода desktop).
- Первые **Pro-продажи** ($29 one-time, lifetime).

## Позиционирование (кратко)
- **Суть:** быстрый, лёгкий, локальный скриншот-аннотатор — «CleanShot X-качество» без облака и аккаунта.
- **Ключевая ценность:** мгновенный захват, красивые векторные стрелки/подписи, приватность (локально, без загрузки).
- **Отстройка от CleanShot X / Snagit / Awesome Screenshot:** local-first, без аккаунта, кроссплатформенно (Chrome сейчас; нативные macOS/Windows/Linux в работе), lifetime-цена $29.

## Аудитории (для таргетинга постов)
- **Dev / QA** — баг-репорты со стрелками и нумерованными шагами.
- **Дизайнеры / PM / маркетинг** — «beautify» для постов и презентаций.
- **Поддержка / обучение** — пошаговые инструкции.
- **Приватно-чувствительные** — локально + авто-блюр секретов.

## Каналы (по приоритету)
1. **Reddit** — r/chrome_extensions, r/macapps, r/SideProject, r/webdev, r/programming.
2. **Product Hunt** — лонч.
3. **Hacker News (Show HN)** — технический угол (MV3, local-first, .NET/Avalonia).
4. **X/Twitter** — dev/designer-аудитория.
5. **SEO-угол:** «CleanShot X alternative», «Awesome Screenshot alternative», «screenshot annotator».

## Порядок (таймлайн)
- **Неделя 1:** Product Hunt + r/chrome_extensions + r/macapps + личные просьбы об отзывах.
- **Неделя 2:** Show HN + X-тред + r/SideProject; ответы на «best screenshot annotator» треды.
- **Неделя 3+:** аналитика воронки, анонс нативных desktop-сборок (macOS/Windows/Linux), масштабирование.

## Отзывы (только настоящие)
- In-extension: мягкая просьба оставить отзыв после N использований (без поощрений).
- Личные просьбы первым реальным пользователям.
- Фейковые отзывы — бан. Не делать.

## KPI и аналитика
- **Сайт:** Cloudflare Web Analytics — визиты, referrers, топ-страницы.
- **Установки:** Chrome Web Store Developer Dashboard.
- **Desktop-скачивания:** `downloads.fodylabs.com` (R2) + App Store Connect (по мере выхода).
- **Upgrade-интенты / активации:** payments-воркер (`/buy`, `/api/verify`).
- **Покупки:** Paddle (прямая раздача) + App Store IAP.

## Готовые тексты
См. `launch-copy.md` (Product Hunt, Reddit, X-тред, Show HN).
