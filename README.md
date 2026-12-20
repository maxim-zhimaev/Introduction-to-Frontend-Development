# Личный сайт-портфолио студента СКФУ (профиль ИСПС)

Итоговый учебный веб-проект по дисциплине **«Введение во frontend-разработку»** (лабораторные работы № 1–9).
**Автор:** Жимаев Максим Юрьевич, группа **ПИЖ-б-о-26-2(1)**, ФГАОУ ВО «СКФУ» (Институт перспективной инженерии).

## Опубликованный сайт

- **GitHub Pages (HTTPS, автодеплой CI/CD):** https://maxim-zhimaev.github.io/Introduction-to-Frontend-Development/
- **Собственный домен:** https://site.doncelab.keenetic.pro/Introduction-to-Frontend-Development/LR_9/index.html

## Используемые технологии

- **HTML5:** семантическая разметка, формы с валидацией, доступные таблицы.
- **CSS3:** Flexbox, CSS Grid, адаптивная вёрстка (Mobile First), тёмная тема, тени, градиенты, 3D-трансформации и анимации.
- **JavaScript:** работа с DOM, события, клиентская валидация, `localStorage`, `setInterval`, `IntersectionObserver`.
- **Публикация и CI/CD:** Git, GitHub Pages, GitHub Actions, SEO (`robots.txt`, `sitemap.xml`).

## Структура итогового проекта (`LR_9/`)

- `index.html` — главная страница, приветствие и форма обратной связи с JS-валидацией.
- `about.html` — биография с переключением видимости, интерактивная карта кампуса СКФУ и таблица навыков.
- `friends.html` — список друзей с динамическим добавлением (DOM) и таблица контактов.
- `hobbies.html` — галерея по миниатюрам, слайдер, 3D-карточки и To-Do список (`localStorage`).
- `group.html` — расписание занятий с кнопкой скрытия и живой поиск по таблице студентов.
- `sps.html` — профильная страница «Инженерия сложных программных систем»: интерактивная схема C4, подсветка связей, фильтрация реестра компонентов, настройка датчика и телеметрия.
- `style.css`, `script.js` — единые стили и скрипты.
- `robots.txt`, `sitemap.xml` — файлы для SEO-индексации.
- `.github/workflows/deploy.yml` — workflow автоматического развёртывания на GitHub Pages.

## Локальный запуск

1. Склонируйте репозиторий командой `git clone https://github.com/maxim-zhimaev/Introduction-to-Frontend-Development.git`.
2. Откройте `LR_9/index.html` в браузере (или запустите через расширение **Live Server** в Visual Studio Code).
