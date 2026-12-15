# Darkin — демо-сайт

Статический сайт (HTML/CSS/JS, без фреймворков и сборки). Готов к загрузке на GitHub и деплою на Vercel.

## Структура

```
darkin/
├── index.html
├── css/style.css
├── js/main.js
└── assets/images/   — фотографии букетов
```

## Публикация на GitHub

```bash
cd darkin
git init
git add .
git commit -m "Darkin demo site"
git branch -M main
git remote add origin https://github.com/ВАШ_АККАУНТ/darkin-demo.git
git push -u origin main
```

## Деплой на Vercel

1. Зайдите на vercel.com и нажмите **Add New → Project**.
2. Выберите репозиторий `darkin-demo` из GitHub.
3. Framework Preset — **Other** (сайт статический, сборка не нужна).
4. Build Command и Output Directory оставьте пустыми — Vercel отдаст файлы как есть.
5. Нажмите **Deploy**. Через минуту сайт будет доступен по адресу вида `darkin-demo.vercel.app`.

После первого деплоя любой `git push` в main будет автоматически обновлять сайт.

## Что доработать перед продажей клиенту

- Кнопка «Заказать» сейчас кладёт товар в демо-корзину (localStorage не используется, счётчик сбрасывается при обновлении страницы) — для боевой версии нужно подключить приём заявок: Telegram-бот, WhatsApp-ссылка с текстом заказа или CRM.
- Карта встроена через OpenStreetMap без API-ключа — при желании можно заменить на Яндекс.Карты с собственным API-ключом клиента.
- Цены и состав каталога взяты с текущей страницы клиента — перед запуском стоит свериться с актуальным прайсом.
