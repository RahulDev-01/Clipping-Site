const fs = require('fs');
const path = require('path');
const https = require('https');

const binDir = path.join(__dirname, '..', 'bin');
if (!fs.existsSync(binDir)) {
  fs.mkdirSync(binDir, { recursive: true });
}

const dest = path.join(binDir, 'yt-dlp.exe');
console.log('Downloading yt-dlp.exe to ' + dest);

function download(url, filePath) {
  https.get(url, (response) => {
    // Handle redirects
    if (response.statusCode === 302 || response.statusCode === 301) {
      download(response.headers.location, filePath);
      return;
    }
    
    if (response.statusCode !== 200) {
      console.error('Failed to download, status code:', response.statusCode);
      process.exit(1);
    }

    const file = fs.createWriteStream(filePath);
    response.pipe(file);
    
    file.on('finish', () => {
      file.close();
      console.log('yt-dlp.exe download complete!');
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('Error downloading:', err.message);
    process.exit(1);
  });
}

download('https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe', dest);
