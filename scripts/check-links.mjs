// يفحص جميع الروابط الموجودة في ملفات البيانات ويطبع الروابط المعطّلة.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : p.endsWith('.js') && files.push(p);
});
walk('src/data');
const urls = [...new Set(files.flatMap((f) => readFileSync(f, 'utf8').match(/https:\/\/[^'"\s`)]+/g) || []))];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

async function check(u) {
  try {
    const res = await fetch(u, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(20000) });
    return { u, status: res.status, final: res.url };
  } catch (e) {
    return { u, status: 'ERR', final: e.cause?.code || e.name };
  }
}

const results = [];
for (let i = 0; i < urls.length; i += 12) results.push(...(await Promise.all(urls.slice(i, i + 12).map(check))));
const bad = results.filter((r) => r.status === 'ERR' || r.status >= 400);
console.log(`checked ${results.length} urls, ${bad.length} problems`);
bad.forEach((r) => console.log(r.status, r.u, '->', r.final));
if (process.argv.includes('--redirects')) results.filter((r) => r.final !== r.u && r.status < 400).forEach((r) => console.log('REDIRECT', r.u, '->', r.final));
