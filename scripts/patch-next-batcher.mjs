// Workaround for opennextjs/opennextjs-cloudflare#1550 on Cloudflare Workers.
// Next's ResponseCache Batcher keeps in-flight renders in a per-isolate map.
// If the request that started a render is cancelled, its promise can never
// settle and every later request for that page in the isolate fails with
// "This promise was created by a request that has since ended".
// Disabling cross-request sharing makes overlapping renders run separately.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'node_modules/next/dist/compiled/next-server');
const match = /let ([A-Za-z_$][\w$]*)=this\.pending\.get\(([A-Za-z_$][\w$]*)\);if\(\1\)return \1;/g;
const patched = /let ([A-Za-z_$][\w$]*)=this\.pending\.get\(([A-Za-z_$][\w$]*)\);if\(\1&&this\.shareAcrossRequests\)return \1;/;

let files = 0;
let patches = 0;
let present = 0;

for (const name of readdirSync(dir)) {
  if (!/\.runtime\.(prod|dev)\.js$/.test(name)) continue;
  const file = join(dir, name);
  const source = readFileSync(file, 'utf8');
  if (patched.test(source)) {
    present += 1;
    continue;
  }
  const count = (source.match(match) || []).length;
  if (count === 0) continue;
  writeFileSync(file, source.replace(match, 'let $1=this.pending.get($2);if($1&&this.shareAcrossRequests)return $1;'));
  files += 1;
  patches += count;
}

if (patches === 0 && present === 0) {
  console.error('patch-next-batcher: Batcher lookup not found in Next runtime files');
  process.exit(1);
}

console.log(`patch-next-batcher: patched ${patches} in ${files} file(s), already patched ${present}`);
