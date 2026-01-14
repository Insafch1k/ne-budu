# Создание иконок для PWA

Для работы PWA нужны PNG иконки размером 192x192 и 512x512 пикселей.

## Быстрый способ

1. Используйте онлайн-конвертер SVG → PNG:
   - https://convertio.co/svg-png/
   - https://cloudconvert.com/svg-to-png

2. Используйте файл `public/icon.svg` как источник

3. Создайте два размера:
   - `icon-192x192.png` (192x192px)
   - `icon-512x512.png` (512x512px)

4. Поместите файлы в папку `public/`

## Альтернативный способ (Node.js)

Если у вас установлен Node.js, можно использовать `sharp`:

```bash
npm install -D sharp
```

Создайте файл `scripts/generate-icons.js`:

```javascript
const sharp = require('sharp');
const fs = require('fs');

const svgBuffer = fs.readFileSync('public/icon.svg');

sharp(svgBuffer)
  .resize(192, 192)
  .png()
  .toFile('public/icon-192x192.png')
  .then(() => console.log('Created icon-192x192.png'));

sharp(svgBuffer)
  .resize(512, 512)
  .png()
  .toFile('public/icon-512x512.png')
  .then(() => console.log('Created icon-512x512.png'));
```

Запустите:
```bash
node scripts/generate-icons.js
```

## Временное решение

Для тестирования можно использовать любые PNG изображения нужного размера или создать простые цветные квадраты.
