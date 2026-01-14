# 📋 Команды Git для загрузки на GitHub

Выполните эти команды в терминале из папки `net`:

## Вариант 1: Автоматический (Windows)

Просто запустите файл:
```bash
deploy-to-github.bat
```

## Вариант 2: Вручную

### Шаг 1: Перейдите в папку проекта
```bash
cd "C:\Users\eXC24\Desktop\Рабочий стол\Инсаф проекты\net"
```

### Шаг 2: Инициализация Git (если еще не сделано)
```bash
git init
```

### Шаг 3: Добавление remote репозитория
```bash
git remote add origin https://github.com/Insafch1k/ne-budu.git
```

Если remote уже существует:
```bash
git remote set-url origin https://github.com/Insafch1k/ne-budu.git
```

### Шаг 4: Добавление всех файлов
```bash
git add .
```

### Шаг 5: Создание коммита
```bash
git commit -m "Initial commit: PWA трекер дней без ставок"
```

### Шаг 6: Отправка на GitHub
```bash
git branch -M main
git push -u origin main
```

Если репозиторий не пустой и нужно перезаписать:
```bash
git push -u origin main --force
```

## ⚠️ Если возникли проблемы

### Ошибка аутентификации
Если Git запрашивает логин/пароль:
1. Используйте Personal Access Token вместо пароля
2. Или настройте SSH ключи

### Репозиторий не пустой
Если на GitHub уже есть файлы:
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Проверка статуса
```bash
git status
git remote -v
```

## ✅ После успешного пуша

1. Проверьте репозиторий: https://github.com/Insafch1k/ne-budu
2. Для автоматического деплоя подключите к Vercel:
   - Зайдите на vercel.com
   - Импортируйте репозиторий
   - Vercel автоматически определит настройки
