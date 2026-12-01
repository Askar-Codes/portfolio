# Personal Developer Portfolio

Одностраничный сайт-портфолио студента Software Engineering. Тёмная тема, два языка
(русский по умолчанию и английский), без бэкенда и базы данных — только фронтенд.

**Стек:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·
lucide-react · шрифты Geist и Geist Mono (встроены в Next.js).

---

## 1. Установка и запуск

Нужен Node.js **20.9 или новее** (проект собран и проверен на Node 24.20) и npm.

```bash
npm install        # установить зависимости
npm run dev        # запустить dev-сервер: http://localhost:3000
npm run build      # production-сборка
npm run start      # запустить собранную версию
npm run lint       # проверка ESLint
```

> **Windows / PowerShell.** Если `npm` выдаёт ошибку
> `npm.ps1 cannot be loaded because running scripts is disabled`, используйте
> `npm.cmd` (`npm.cmd run dev`) или один раз разрешите локальные скрипты:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

---

## 2. Структура проекта

```text
src/
├── app/
│   ├── layout.tsx          # <html lang>, шрифты, metadata, LanguageProvider
│   ├── page.tsx            # только композиция секций, без текста
│   ├── globals.css         # дизайн-токены (@theme) и базовые стили
│   └── icon.svg            # favicon
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # sticky-шапка, мобильное меню
│   │   ├── LanguageSwitcher.tsx# переключатель RU / EN
│   │   └── Footer.tsx
│   ├── sections/           # Hero, About, Projects, Skills,
│   │                       # Interests, Learning, Contact
│   └── ui/                 # Container, Section, SectionHeading, Tag,
│                           # Reveal, ExternalLink, ProjectCard, ProjectVisual
├── content/
│   ├── site.ts             # ⭐ личные данные, ссылки, список проектов
│   └── translations/
│       ├── ru.ts           # все русские тексты
│       ├── en.ts           # все английские тексты
│       ├── types.ts        # тип Translation — общий контракт языков
│       └── index.ts        # реестр языков
└── lib/
    ├── i18n/LanguageProvider.tsx  # контекст языка + сохранение в localStorage
    └── utils.ts                   # cn() и displayUrl()
```

Правило проекта: **в компонентах нет текста**. Любую фразу можно найти и изменить
в `src/content/translations/`, не открывая JSX.

---

## 3. Что и где менять

### 3.1. Имя, инициалы и контакты

Файл: `src/content/site.ts`

```ts
export const site = {
  name: "Askar Balakhazy",  // каноническое написание латиницей
  initials: "AB",
  email: "andersmaks44@gmail.com",
  github: "https://github.com/Askar-Codes",
  telegram: "https://t.me/defefuzy",
  availability: { visible: true },
} as const;
```

- Имя для интерфейса локализовано: `meta.name` в `ru.ts` («Аскар Балахазы»)
  и `en.ts` («Askar Balakhazy»). `site.name` — каноническое написание.
- **Пустая строка `""` — это не битая ссылка.** Пока URL не указан, интерфейс
  показывает приглушённое состояние «Ссылка не указана» с подсказкой при наведении.
- `availability.visible: false` полностью скрывает бейдж в hero.
  Сам текст бейджа — `hero.availability` в файлах переводов.

### 3.2. Проекты

Названия, описания и картинки живут в двух местах:

| Что | Где |
|---|---|
| Ссылки, стек, изображение | `src/content/site.ts` → массив `projects` |
| Название и описание | `src/content/translations/ru.ts` и `en.ts` → `projects.items` |

```ts
{
  id: "weather-nn",            // связывает проект с переводом
  image: "",                   // пусто = встроенная абстрактная графика
  repoUrl: "https://github.com/Askar-Codes/Weather_Forecast",
  liveUrl: "",                 // пусто = ссылка «Демо» неактивна
  tech: ["Python", "Pandas", "NumPy", "LSTM", "GRU", "RNN", "CNN"],
}
```

- `tech: []` — строка тегов **скрыта**, ничего не выдумывается. Заполните массив
  реальным стеком, и теги появятся автоматически.
- `liveUrl: ""` оставляет неактивную подпись «Демо» / “Live demo” — битой ссылки нет.
- `id` менять не нужно: он используется как ключ перевода. Если добавляете
  четвёртый проект — добавьте его `id` в тип `ProjectId`, в массив `projects`
  и в `projects.items` обоих языков (TypeScript подскажет, что забыли).

### 3.3. Скриншоты проектов

1. Положите файл в `public/images/projects/`, например `weather-nn.png`
   (рекомендуемое соотношение — 16:10, около 1600×1000 px).
2. Укажите путь в `site.ts`: `image: "/images/projects/weather-nn.png"`.

Пока `image` пустой, карточка показывает векторную заглушку из
`src/components/ui/ProjectVisual.tsx`. Как только путь задан, используется
`next/image` с `sizes` и ленивой загрузкой.

### 3.4. Тексты и переводы

- `ru.ts` — русский (язык по умолчанию), `en.ts` — английский.
- Оба файла типизированы как `Translation`, поэтому **забытый или лишний ключ —
  ошибка сборки**, а не пустое место на сайте.
- Технологии, названия проектов, университет и имена собственные намеренно
  не переводятся.
- Новый язык: создайте `kk.ts` с тем же типом, добавьте его в
  `src/content/translations/index.ts` — тип `Language` обновится сам.

### 3.5. Цвета, шрифты, отступы

Файл: `src/app/globals.css`, блок `@theme`.

```css
--color-canvas: #0a0a0b;  /* фон страницы */
--color-surface: #111113; /* карточки */
--color-line: #232327;    /* границы */
--color-ink: #f4f4f5;     /* основной текст */
--color-muted: #8c8c95;   /* вторичный текст */
--color-accent: #5eb9ae;  /* единственный акцент */
```

Tailwind автоматически создаёт утилиты `bg-canvas`, `text-muted`, `border-line`,
`text-accent` и т.д. Смена акцента — одна строка.

---

## 4. Как работает мультиязычность

- Язык хранится в React-контексте (`LanguageProvider`), поэтому переключение
  мгновенное — **без перезагрузки страницы**.
- Выбор сохраняется в `localStorage` под ключом `portfolio-language`
  и восстанавливается при следующем визите.
- Значение читается через `useSyncExternalStore` — официальный способ React
  читать внешнее состояние. Это даёт два плюса:
  1. нет ошибок гидратации: сервер и первый клиентский рендер всегда русские;
  2. выбор синхронизируется между вкладками (событие `storage`).
- `document.documentElement.lang` всегда соответствует языку — это важно для
  скринридеров и поисковых систем.

Ограничение: `<title>` и `<meta description>` генерируются на этапе сборки и
поэтому всегда русские. Для SEO-портфолио на один язык это нормальный компромисс.

---

## 5. Доступность и качество

- Skip-link «Перейти к содержанию», видимый при фокусе с клавиатуры.
- Единый `:focus-visible` стиль для всех интерактивных элементов.
- `aria-expanded` / `aria-controls` у мобильного меню, закрытие по `Escape`,
  блокировка прокрутки при открытом меню.
- `aria-pressed` у переключателя языка.
- Смысловые `alt` у изображений и `role="img"` + `aria-label` у векторных визуалов.
- Все анимации отключаются при `prefers-reduced-motion: reduce`.
- Контраст текста проверен: Lighthouse Accessibility — **100**.

Проверки, выполненные в проекте:

```text
npm run lint    → без ошибок
npm run build   → успешно, маршрут / статический
Lighthouse      → Accessibility 100 · Best Practices 100 · SEO 100
```

---

## 6. Что осталось заполнить

- [x] `name`, `initials` в `src/content/site.ts`
- [x] `email`, `github`, `telegram`
- [x] реальный стек каждого проекта (`tech`)
- [x] ссылки `repoUrl`
- [ ] `liveUrl` — демо-ссылки, если проекты будут опубликованы
- [ ] по желанию — скриншоты проектов вместо векторных заглушек
- [ ] по желанию — текст бейджа доступности (`hero.availability`)

Пустые необязательные поля отображаются как аккуратные неактивные подписи,
а не как битые ссылки.

---

## 7. Деплой

Проект статический, поэтому проще всего Vercel:

1. Загрузите репозиторий на GitHub.
2. На [vercel.com](https://vercel.com) → **Add New Project** → выберите репозиторий.
3. Framework определится автоматически (Next.js), настройки менять не нужно.

Публикация выполняется только по вашему решению — в рамках разработки
ничего не коммитилось и не публиковалось.
