import { readFileSync } from 'node:fs';
for (const file of ['index.html','content.js','app.js']) {
  if (/[\u2013\u2014]/u.test(readFileSync(new URL(file, import.meta.url),'utf8'))) {
    throw new Error('Unexpected dash in ' + file);
  }
}
