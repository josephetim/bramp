const fs = require('fs');
const path = require('path');

const directoryPath = './'; 

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error('Error reading directory:', err);
    return;
  }

  const fileNames = files.filter(file => {
    const fullPath = path.join(directoryPath, file);
    return fs.statSync(fullPath).isFile(); // Filters out folders
  });

  console.log('Files:', fileNames);
});
