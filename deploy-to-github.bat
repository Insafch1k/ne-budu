@echo off
chcp 65001 >nul
echo ========================================
echo Деплой проекта на GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] Инициализация Git репозитория...
git init
if errorlevel 1 (
    echo Ошибка при инициализации Git
    pause
    exit /b 1
)

echo [2/5] Добавление remote репозитория...
git remote remove origin 2>nul
git remote add origin https://github.com/Insafch1k/ne-budu.git
if errorlevel 1 (
    echo Ошибка при добавлении remote
    pause
    exit /b 1
)

echo [3/5] Добавление файлов...
git add .
if errorlevel 1 (
    echo Ошибка при добавлении файлов
    pause
    exit /b 1
)

echo [4/5] Создание коммита...
git commit -m "Initial commit: PWA трекер дней без ставок"
if errorlevel 1 (
    echo Ошибка при создании коммита
    pause
    exit /b 1
)

echo [5/5] Отправка на GitHub...
git branch -M main
git push -u origin main
if errorlevel 1 (
    echo.
    echo Возможно, нужно выполнить: git push -u origin main --force
    pause
    exit /b 1
)

echo.
echo ========================================
echo ✅ Проект успешно загружен на GitHub!
echo ========================================
echo.
echo Репозиторий: https://github.com/Insafch1k/ne-budu.git
echo.
pause
