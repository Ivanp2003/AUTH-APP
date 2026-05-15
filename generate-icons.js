const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const assetsDir = path.join(__dirname, 'assets', 'images');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const createIcon = async (filename, size, color = '#E6F4FE') => {
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 230, g: 244, b: 254, alpha: 1 }
    }
  })
  .png()
  .toFile(path.join(assetsDir, filename));
  console.log(`Created ${filename}`);
};

const createColoredIcon = async (filename, size, color) => {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r, g, b, alpha: 1 }
    }
  })
  .png()
  .toFile(path.join(assetsDir, filename));
  console.log(`Created ${filename}`);
};

async function generate() {
  await createIcon('icon.png', 1024);
  await createIcon('android-icon-foreground.png', 1024, '#4A90D9');
  await createIcon('android-icon-background.png', 1024, '#E6F4FE');
  await createIcon('android-icon-monochrome.png', 1024, '#4A90D9');
  await createIcon('splash-icon.png', 1284, '#ffffff');
  await createIcon('favicon.png', 48);
  console.log('All icons generated!');
}

generate().catch(console.error);