# 🔥 Настройка Firebase для синхронизации

Для работы синхронизации между браузерами нужно настроить Firebase Firestore.

## Шаг 1: Создание проекта Firebase

1. Перейдите на https://console.firebase.google.com/
2. Нажмите "Add project" (Добавить проект)
3. Введите название проекта: `ne-stavlyu-dni` (или любое другое)
4. Отключите Google Analytics (не обязательно)
5. Нажмите "Create project"

## Шаг 2: Настройка Firestore Database

1. В меню слева выберите "Firestore Database"
2. Нажмите "Create database"
3. Выберите режим: **"Start in test mode"** (для начала)
4. Выберите регион (ближайший к вам, например `europe-west`)
5. Нажмите "Enable"

## Шаг 3: Получение конфигурации

1. В меню слева выберите "Project settings" (⚙️)
2. Прокрутите вниз до раздела "Your apps"
3. Нажмите на иконку веб-приложения (`</>`)
4. Введите название приложения: `ne-stavlyu-dni`
5. Скопируйте конфигурацию Firebase (объект `firebaseConfig`)

## Шаг 4: Обновление конфигурации в проекте

Откройте файл `src/lib/firebase.ts` и замените значения в `firebaseConfig`:

```typescript
const firebaseConfig = {
  apiKey: "ВАШ_API_KEY",
  authDomain: "ВАШ_PROJECT_ID.firebaseapp.com",
  projectId: "ВАШ_PROJECT_ID",
  storageBucket: "ВАШ_PROJECT_ID.appspot.com",
  messagingSenderId: "ВАШ_SENDER_ID",
  appId: "ВАШ_APP_ID"
};
```

## Шаг 5: Настройка правил безопасности Firestore

1. Перейдите в "Firestore Database" → "Rules"
2. Замените правила на:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Разрешаем чтение и запись для всех (так как используется один пароль)
      allow read, write: if true;
    }
  }
}
```

3. Нажмите "Publish"

## Шаг 6: Установка зависимостей

```bash
npm install
```

## ✅ Готово!

После настройки:
- Данные будут синхронизироваться между всеми браузерами
- Изменения будут видны в реальном времени
- Данные сохраняются в Firebase и локально (fallback)

## 🔒 Безопасность

**Важно:** Текущая реализация использует один пароль для всех. Для большей безопасности можно:
- Добавить Firebase Authentication
- Использовать уникальные токены для каждого пользователя
- Настроить более строгие правила безопасности Firestore

## 📝 Проверка работы

1. Откройте приложение в одном браузере
2. Отметьте день
3. Откройте в другом браузере (или на другом устройстве)
4. Данные должны синхронизироваться автоматически
