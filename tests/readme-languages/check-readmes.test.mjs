import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SCRIPT = path.join(REPO_ROOT, 'scripts', 'check-readmes.mjs');
const ICONS = ['instagram', 'x', 'linkedin', 'youtube', 'whatsapp'];

function run(root) {
  const args = root ? [SCRIPT, '--root', root] : [SCRIPT];
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  return { status: result.status, output: `${result.stdout ?? ''}${result.stderr ?? ''}` };
}

function bar() {
  return [
    '<p align="center">',
    '  <a href="README.md">English</a> |',
    '  <a href="README.hi.md">हिन्दी</a>',
    '</p>',
  ].join('\n');
}

function englishFixture() {
  return `${bar()}
<p align="center">The Foundation Behind Every Project.</p>
<p align="center">
  <a href=".github/workflows/readme-lint.yml"><img alt="lint" src="https://img.shields.io/github/actions/workflow/status/owner/repo/readme-lint.yml?style=flat-square" /></a>
</p>

---

### Install

\`\`\`bash
npm test
\`\`\`

> [!TIP]
> Keep existing files unless forced.

### Community

<p align="center">
  <strong>Join our community</strong>&nbsp;
${ICONS.map((icon) => `  <a href="https://example.com/${icon}"><img src=".github/assets/icons/${icon}.svg" alt="" width="16" height="16"> ${icon}</a> |`).join('\n')}
</p>
`;
}

function hindiFixture() {
  return `${bar()}
<p align="center">हर प्रोजेक्ट की नींव।</p>
<p align="center">
  <a href=".github/workflows/readme-lint.yml"><img alt="lint" src="https://img.shields.io/github/actions/workflow/status/owner/repo/readme-lint.yml?style=flat-square" /></a>
</p>

---

### इंस्टॉलेशन

\`\`\`bash
npm test
\`\`\`

> [!TIP]
> मौजूदा फ़ाइलें तब तक नहीं बदलतीं जब तक \`--force\` न दें।

### कम्युनिटी

<p align="center">
  <strong>हमारी कम्युनिटी से जुड़ें</strong>&nbsp;
${ICONS.map((icon) => `  <a href="https://example.com/${icon}"><img src=".github/assets/icons/${icon}.svg" alt="" width="16" height="16"> ${icon}</a> |`).join('\n')}
</p>
`;
}

function makeFixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'readme-lint-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, '.github/assets/icons'), { recursive: true });
  fs.mkdirSync(path.join(root, '.github/workflows'), { recursive: true });
  fs.mkdirSync(path.join(root, 'config'), { recursive: true });
  for (const icon of ICONS) {
    fs.writeFileSync(path.join(root, `.github/assets/icons/${icon}.svg`), '<svg></svg>\n');
  }
  fs.writeFileSync(path.join(root, '.github/workflows/readme-lint.yml'), 'name: lint\n');
  fs.writeFileSync(
    path.join(root, 'config/languages.json'),
    JSON.stringify({
      languages: [
        { code: 'en', file: 'README.md', label: 'English' },
        { code: 'hi', file: 'README.hi.md', label: 'हिन्दी' },
      ],
    }),
  );
  fs.writeFileSync(path.join(root, 'README.md'), englishFixture(), 'utf8');
  fs.writeFileSync(path.join(root, 'README.hi.md'), hindiFixture(), 'utf8');
  return root;
}

test('valid fixture passes', () => {
  const root = makeFixture({ after: () => {} });
  const { status, output } = run(root);
  assert.equal(status, 0, output);
  assert.match(output, /PASS: 2 READMEs validated/);
});

test('swapped language bar order fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'README.hi.md');
  const swapped = [
    '<p align="center">',
    '  <a href="README.hi.md">हिन्दी</a> |',
    '  <a href="README.md">English</a>',
    '</p>',
  ].join('\n');
  fs.writeFileSync(file, hindiFixture().replace(bar(), swapped));
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /language bar (not found|mismatch)/);
});

test('wrong translation label fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'README.hi.md');
  fs.writeFileSync(file, hindiFixture().replace('<a href="README.hi.md">हिन्दी</a>', '<a href="README.hi.md">Hindi</a>'));
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /language bar mismatch/);
});

test('missing translation file fails', (t) => {
  const root = makeFixture(t);
  fs.rmSync(path.join(root, 'README.hi.md'));
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /README\.hi\.md: file missing/);
});

test('broken relative link fails', (t) => {
  const root = makeFixture(t);
  for (const name of ['README.md', 'README.hi.md']) {
    const file = path.join(root, name);
    fs.appendFileSync(file, '\n[broken](docs/missing.md)\n');
  }
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /broken relative link: docs\/missing\.md/);
});

test('untranslated English footer fails', (t) => {
  const root = makeFixture(t);
  const file = path.join(root, 'README.hi.md');
  fs.writeFileSync(
    file,
    hindiFixture().replace(
      '<strong>हमारी कम्युनिटी से जुड़ें</strong>',
      '<strong>Join our community</strong>',
    ),
  );
  const { status, output } = run(root);
  assert.equal(status, 1, output);
  assert.match(output, /untranslated English text/);
});

test('repository READMEs pass', () => {
  const { status, output } = run();
  assert.equal(status, 0, output);
  assert.match(output, /PASS: \d+ READMEs validated/);
});
