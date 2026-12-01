import fs from 'fs';
import path from 'path';

// Read the site config to get all external URLs
const configPath = path.join(process.cwd(), 'src/data/site.ts');
const configContent = fs.readFileSync(configPath, 'utf-8');

// Extract URLs from the config (simple regex approach)
const urlRegex = /https?:\/\/[^\s'"]+/g;
const urls = [...configContent.matchAll(urlRegex)].map(m => m[0]);

// Filter unique URLs
const uniqueUrls = [...new Set(urls)];

// Domains that return 403/999 but are OK
const unverifiableDomains = ['linkedin.com', 'credly.com'];

async function checkUrl(url) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      redirect: 'follow',
    });
    clearTimeout(timeout);

    const isUnverifiable = unverifiableDomains.some(d => url.includes(d));
    if (isUnverifiable && (response.status === 403 || response.status === 999)) {
      return { url, status: response.status, ok: true, note: 'Unverifiable (expected)' };
    }

    return { url, status: response.status, ok: response.ok, note: response.ok ? 'OK' : 'Failed' };
  } catch (error) {
    return { url, status: 'ERROR', ok: false, note: error.message };
  }
}

async function main() {
  console.log(`Checking ${uniqueUrls.length} unique URLs...\n`);

  const results = await Promise.all(uniqueUrls.map(checkUrl));

  let failed = 0;
  let unverifiable = 0;

  for (const result of results) {
    const status = result.ok ? '✅' : result.note.includes('Unverifiable') ? '⚠️' : '❌';
    console.log(`${status} ${result.url} — ${result.status} (${result.note})`);

    if (!result.ok && !result.note.includes('Unverifiable')) {
      failed++;
    }
    if (result.note.includes('Unverifiable')) {
      unverifiable++;
    }
  }

  console.log(`\n--- Summary ---`);
  console.log(`Total: ${results.length}`);
  console.log(`Passed: ${results.length - failed - unverifiable}`);
  console.log(`Unverifiable: ${unverifiable}`);
  console.log(`Failed: ${failed}`);

  if (failed > 0) {
    process.exit(1);
  }
}

main();