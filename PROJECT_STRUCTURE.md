# 📁 Структура проекта

```
ne-stavlyu-dni/
├── public/                    # Статические файлы
│   ├── icon.svg              # SVG иконка (источник для PNG)
│   ├── generate-icons.html   # Генератор иконок через браузер
│   ├── manifest.json         # PWA манифест
│   ├── favicon.ico           # Favicon
│   ├── vercel.svg            # Иконка Vercel
│   └── netlify.svg           # Иконка Netlify
│
├── src/                       # Исходный код
│   ├── components/           # React компоненты
│   │   ├── StreakCounter.tsx    # Главный счётчик стрика
│   │   ├── TrackerButton.tsx    # Кнопка отметки дня
│   │   ├── HeatCalendar.tsx     # Календарь активности
│   │   ├── StatsCards.tsx       # Карточки статистики
│   │   └── ShareButton.tsx      # Кнопка поделиться
│   │
│   ├── hooks/                # React хуки
│   │   └── useHabitTracker.ts  # Хук для логики трекера
│   │
│   ├── lib/                  # Утилиты
│   │   └── localStorage.ts     # Работа с localStorage
│   │
│   ├── App.tsx               # Главный компонент
│   ├── main.tsx              # Точка входа
│   └── index.css             # Глобальные стили
│
├── scripts/                  # Вспомогательные скрипты
│   └── generate-icons.js    # Генератор PNG иконок
│
├── index.html                # HTML шаблон
├── package.json              # Зависимости и скрипты
├── vite.config.ts            # Конфигурация Vite + PWA
├── tailwind.config.js        # Конфигурация TailwindCSS
├── tsconfig.json             # Конфигурация TypeScript
├── postcss.config.js         # Конфигурация PostCSS
│
├── README.md                 # Основная документация
├── QUICKSTART.md             # Быстрый старт
├── ICONS.md                  # Инструкции по иконкам
└── PROJECT_STRUCTURE.md      # Этот файл
```

## 🎯 Основные файлы

### Конфигурация
- `vite.config.ts` - настройка Vite и PWA плагина
- `tailwind.config.js` - настройка TailwindCSS
- `tsconfig.json` - настройка TypeScript

### Компоненты
- `StreakCounter` - отображает текущий стрик с градиентами
- `TrackerButton` - кнопка для отметки дня с конфетти
- `HeatCalendar` - визуальный календарь активности
- `StatsCards` - статистика (всего дней, лучший стрик, месяц, сбережения)
- `ShareButton` - поделиться стриком

### Логика
- `useHabitTracker` - основной хук для работы с данными
- `localStorage` - утилиты для сохранения данных

## 📦 Зависимости

### Production
- `react` + `react-dom` - UI библиотека
- `date-fns` - работа с датами
- `canvas-confetti` - эффекты конфетти

### Development
- `vite` - сборщик
- `typescript` - типизация
- `tailwindcss` - стилизация
- `vite-plugin-pwa` - PWA функциональность
