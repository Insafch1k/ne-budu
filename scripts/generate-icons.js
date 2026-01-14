// Скрипт для генерации PNG иконок из SVG
// Требует: npm install -D sharp

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '../public/icon.svg');

if (!fs.existsSync(svgPath)) {
  console.error('Файл icon.svg не найден!');
  process.exit(1);
}

const svgBuffer = fs.readFileSync(svgPath);

Promise.all([
  sharp(svgBuffer)
    .resize(192, 192)
    .png()
    .toFile(path.join(__dirname, '../public/icon-192x192.png'))
    .then(() => console.log('✅ Создан icon-192x192.png')),
  
  sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.join(__dirname, '../public/icon-512x512.png'))
    .then(() => console.log('✅ Создан icon-512x512.png'))
]).catch(err => {
  console.error('Ошибка при создании иконок:', err);
  console.log('\n💡 Установите sharp: npm install -D sharp');
});
