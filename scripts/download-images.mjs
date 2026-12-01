import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const images = [
  {
    url: 'https://github.com/sharmaprashant1696/Portfolio/blob/main/Gemini_Generated_Image_tvldcutvldcutvld.png',
    dest: 'public/images/hero-portrait.jpg',
    // Note: GitHub blob URLs need to be raw
    rawUrl: 'https://raw.githubusercontent.com/sharmaprashant1696/Portfolio/main/Gemini_Generated_Image_tvldcutvldcutvld.png',
  },
  {
    url: 'https://raw.githubusercontent.com/sharmaprashant1696/Portfolio/main/2.png',
    dest: 'public/images/about-portrait.jpg',
  },
  {
    url: 'https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/1.Source%20data_Dashboard.png',
    dest: 'public/images/projects/1.Source_data_Dashboard.png',
  },
  {
    url: 'https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/2.AMAZON_Dashboard.png',
    dest: 'public/images/projects/2.AMAZON_Dashboard.png',
  },
  {
    url: 'https://raw.githubusercontent.com/sharmaprashant1696/Data-Science/main/Excel%20Dashboards/3.coffee_data_Dashboard.png',
    dest: 'public/images/projects/3.coffee_data_Dashboard.png',
  },
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const client = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(dest);

    client.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Follow redirect
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          file.close();
          fs.unlink(dest, () => {});
          downloadFile(redirectUrl, dest).then(resolve).catch(reject);
          return;
        }
      }

      if (response.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✅ Downloaded: ${dest}`);
        resolve();
      });
    }).on('error', (err) => {
      file.close();
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  console.log('Downloading portfolio images...\n');

  for (const img of images) {
    const url = img.rawUrl || img.url;
    try {
      await downloadFile(url, img.dest);
    } catch (error) {
      console.error(`❌ Failed to download ${img.dest}:`, error.message);
    }
  }

  console.log('\nDone! Check public/images/ for the downloaded files.');
}

main();