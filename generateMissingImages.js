// generateMissingImages.js
const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, './assets/images');
const INDEX_FILE = path.join(IMAGES_DIR, 'images.ts');
const OUTPUT_FILE = path.join(IMAGES_DIR, 'generatedImages.ts');

function getCamelCaseName(fileName) {
  return fileName
    .replace(/[-_ ]+([a-zA-Z])/g, (_, c) => c.toUpperCase())
    .replace(/\.[a-zA-Z]+$/, '') // Remove file extension
    .replace(/^[0-9]/, '_$&'); // Prefix digits with underscore
}

function extractRequiredImages(indexContent) {
  const requireRegex = /require\(\'\.\/([^)']+)\'\)/g;
  const imported = new Set();
  let match;
  while ((match = requireRegex.exec(indexContent)) !== null) {
    imported.add(match[1]);
  }
  return imported;
}

function getAllImageFiles() {
  const allowedExtensions = ['.png', '.jpg', '.jpeg', '.svg', '.webp'];
  return fs.readdirSync(IMAGES_DIR).filter(file =>
    allowedExtensions.includes(path.extname(file))
  );
}

function main() {
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error('Images folder not found:', IMAGES_DIR);
    return;
  }

  const indexContent = fs.readFileSync(INDEX_FILE, 'utf-8');
  const importedImages = extractRequiredImages(indexContent);
  const allImages = getAllImageFiles();

  const missingImages = allImages.filter(file => !importedImages.has(file));

  // Ensure output file is cleared if it exists
  if (fs.existsSync(OUTPUT_FILE)) {
    fs.writeFileSync(OUTPUT_FILE, '', 'utf-8'); // Clear content
    console.log('⚠️ Existing generatedImages.ts found. Contents cleared.');
  }

  if (missingImages.length === 0) {
    console.log('✅ No missing image imports found.');
    return;
  }

  const newEntries = missingImages.map(file => {
    const key = getCamelCaseName(file);
    return `  ${key}: require('./${file}'),`;
  });

  const output = `import { ImageSourcePropType } from 'react-native';

const generatedImages: Record<string, ImageSourcePropType> = {
${newEntries.join('\n')}
};

export default generatedImages;
`;

  fs.writeFileSync(OUTPUT_FILE, output);
  console.log(`🧠 ${missingImages.length} missing images written to generatedImages.ts`);
}

main();
