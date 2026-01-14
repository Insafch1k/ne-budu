# 🚀 Инструкция по деплою на GitHub

## Шаг 1: Инициализация Git репозитория

Если Git еще не инициализирован, выполните:

```bash
cd net
git init
```

## Шаг 2: Добавление remote репозитория

```bash
git remote add origin https://github.com/Insafch1k/ne-budu.git
```

Если remote уже существует, обновите его:

```bash
git remote set-url origin https://github.com/Insafch1k/ne-budu.git
```

## Шаг 3: Добавление всех файлов

```bash
git add .
```

## Шаг 4: Создание первого коммита

```bash
git commit -m "Initial commit: PWA трекер дней без ставок"
```

## Шаг 5: Пуш на GitHub

```bash
git branch -M main
git push -u origin main
```

Если репозиторий не пустой, используйте:

```bash
git push -u origin main --force
```

## ⚠️ Важно

Перед пушем убедитесь, что:
- ✅ Все файлы добавлены в `.gitignore` (node_modules, dist и т.д.)
- ✅ Проект собирается без ошибок (`npm run build`)
- ✅ Все необходимые файлы на месте

## После пуша

1. Проверьте репозиторий на GitHub
2. Подключите к Vercel для автоматического деплоя:
   - Зайдите на vercel.com
   - Импортируйте репозиторий
   - Vercel автоматически определит настройки Vite
