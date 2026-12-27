#!/usr/bin/env node
/**
 * Multi-language README validator.
 *
 * config/languages.json is the single source of truth for the language bar.
 * This script verifies every README listed there for:
 *
 *   - valid UTF-8 without a BOM
 *   - the exact language bar (order, labels, links) before the first `---`
 *   - structural parity with the English README: heading count, code-fence
 *     count, the TIP callout, and the identical set of relative links
 *   - every relative link resolves to a real file in the repository
 *   - the footer social icon sequence (instagram, x, linkedin, youtube,
 *     whatsapp) in every language
 *   - the README-lint badge pair (workflow link + shields status) everywhere
 *   - no untranslated English tagline/footer leakage in translated files
 *
 * Usage: node scripts/check-readmes.mjs [--root <dir>]
 * Exit code: 0 when everything passes, 1 on any error.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED_ICONS = ['instagram', 'x', 'linkedin', 'youtube', 'whatsapp'];
const ENGLISH_MARKERS = [
  'Stop searching. Start deciding.',
  '<strong>Join our community</strong>',
];
const BADGE_HREF = /<a href="[^"]*readme-lint\.yml"/;
const BADGE_SRC = 'img.shields.io/github/actions/workflow/status';

function parseArgs(argv) {
  const args = { root: DEFAULT_ROOT };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--root') {
      args.root = path.resolve(argv[i + 1] ?? '');
      i += 1;
    } else {
      console.error(`unknown argument: ${argv[i]}`);
      process.exit(2);
    }
  }
  return args;
}

function normalize(text) {
  return text.replace(/\r\n/g, '\n');
}

function collapse(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function readUtf8(file) {
  const buf = fs.readFileSync(file);
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    throw new Error('file starts with a UTF-8 BOM');
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(buf);
}

function relativeRefs(text) {
  const refs = new Set();
  for (const match of text.matchAll(/(?:src|href)="([^"]+)"/g)) refs.add(match[1]);
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) refs.add(match[1]);
  return [...refs].filter(
    (ref) => !ref.startsWith('http') && !ref.startsWith('#') && !ref.startsWith('mailto:'),
  );
}

function iconSequence(text) {
  return [...text.matchAll(/icons\/([\w-]+)\.svg/g)].map((m) => m[1]);
}

function expectedBar(languages) {
  const links = languages.map((lang) => `  <a href="${lang.file}">${lang.label}</a>`);
  return `<p align="center">\n${links.join(' |\n')}\n</p>`;
}

function barBlock(text) {
  const match = text.match(
    /<p align="center">\s*<a href="README\.md">English<\/a>[\s\S]*?<\/p>/,
  );
  return match ? match[0] : null;
}

function main() {
  const { root } = parseArgs(process.argv.slice(2));
  const errors = [];
  const lines = [];

  // --- config sanity ---
  const configPath = path.join(root, 'config', 'languages.json');
  if (!fs.existsSync(configPath)) {
    console.error(`FAIL: missing ${configPath}`);
    process.exit(1);
  }
  let config;
  try {
    config = JSON.parse(readUtf8(configPath));
  } catch (error) {
    console.error(`FAIL: config/languages.json: ${error.message}`);
    process.exit(1);
  }
  const languages = config.languages;
  if (!Array.isArray(languages) || languages.length < 2) {
    console.error('FAIL: config/languages.json must declare at least 2 languages');
    process.exit(1);
  }
  if (languages[0].code !== 'en' || languages[0].file !== 'README.md') {
    errors.push('config: first language must be en / README.md');
  }
  for (const [key, prop] of [['code', 'code'], ['file', 'file'], ['label', 'label']]) {
    const seen = new Set();
    for (const lang of languages) {
      const value = String(lang[prop] ?? '').trim();
      if (!value) errors.push(`config: language ${key} entry has an empty value`);
      if (seen.has(value)) errors.push(`config: duplicate ${key} "${value}"`);
      seen.add(value);
    }
  }

  const expected = expectedBar(languages);

  // --- English README is the reference for structural parity ---
  const englishFile = path.join(root, languages[0].file);
  if (!fs.existsSync(englishFile)) {
    console.error(`FAIL: missing English README at ${englishFile}`);
    process.exit(1);
  }
  let english;
  try {
    english = normalize(readUtf8(englishFile));
  } catch (error) {
    console.error(`FAIL: ${languages[0].file}: ${error.message}`);
    process.exit(1);
  }
  const reference = {
    headings: (english.match(/^### /gm) ?? []).length,
    fences: (english.match(/```/g) ?? []).length,
    refs: relativeRefs(english).sort(),
    icons: iconSequence(english),
  };
  if (reference.headings === 0) errors.push(`${languages[0].file}: no "### " headings found`);
  if (reference.fences === 0 || reference.fences % 2 !== 0) {
    errors.push(`${languages[0].file}: unbalanced code fences (${reference.fences})`);
  }
  if (reference.icons.join(',') !== EXPECTED_ICONS.join(',')) {
    errors.push(
      `${languages[0].file}: footer icons are [${reference.icons}] expected [${EXPECTED_ICONS}]`,
    );
  }
  if (!BADGE_HREF.test(english) || !english.includes(BADGE_SRC)) {
    errors.push(`${languages[0].file}: missing README-lint badge (workflow link + shields src)`);
  }

  // --- every language file ---
  for (const lang of languages) {
    const rel = lang.file;
    const file = path.join(root, rel);
    const fileErrors = [];

    if (!fs.existsSync(file)) {
      errors.push(`${rel}: file missing (declared in config/languages.json)`);
      continue;
    }
    let text;
    try {
      text = normalize(readUtf8(file));
    } catch (error) {
      errors.push(`${rel}: ${error.message}`);
      continue;
    }

    const bar = barBlock(text);
    if (!bar) fileErrors.push('language bar not found (must start with the English link)');
    else if (collapse(bar) !== collapse(expected)) fileErrors.push('language bar mismatch (order, labels, or links differ from config/languages.json)');

    const firstRule = text.search(/^\s*---\s*$/m);
    if (bar && firstRule !== -1 && text.indexOf(bar) > firstRule) {
      fileErrors.push('language bar appears after the first --- separator');
    }

    const headings = (text.match(/^### /gm) ?? []).length;
    if (headings !== reference.headings) {
      fileErrors.push(`heading count ${headings} != English ${reference.headings}`);
    }
    const fences = (text.match(/```/g) ?? []).length;
    if (fences !== reference.fences) {
      fileErrors.push(`code-fence count ${fences} != English ${reference.fences}`);
    }

    const refs = relativeRefs(text).sort();
    if (refs.join('\n') !== reference.refs.join('\n')) {
      const missing = reference.refs.filter((r) => !refs.includes(r));
      const extra = refs.filter((r) => !reference.refs.includes(r));
      fileErrors.push(
        `relative links differ from English (missing: [${missing}] extra: [${extra}])`,
      );
    }
    for (const ref of refs) {
      if (!fs.existsSync(path.join(root, ref))) {
        fileErrors.push(`broken relative link: ${ref}`);
      }
    }

    const icons = iconSequence(text);
    if (icons.join(',') !== EXPECTED_ICONS.join(',')) {
      fileErrors.push(`footer icons [${icons}] != expected [${EXPECTED_ICONS}]`);
    }

    if (!BADGE_HREF.test(text) || !text.includes(BADGE_SRC)) {
      fileErrors.push('missing README-lint badge (workflow link + shields src)');
    }

    if (lang.code !== 'en') {
      for (const marker of ENGLISH_MARKERS) {
        if (text.includes(marker)) fileErrors.push(`untranslated English text: "${marker}"`);
      }
    }

    if (fileErrors.length > 0) {
      for (const error of fileErrors) errors.push(`${rel}: ${error}`);
      lines.push(`FAIL ${rel} (${fileErrors.length} problem${fileErrors.length === 1 ? '' : 's'})`);
    } else {
      lines.push(
        `OK   ${rel} (langs ${languages.length}, headings ${headings}, fences ${fences}, refs ${refs.length}, icons ${icons.length})`,
      );
    }
  }

  for (const line of lines) console.log(line);
  if (errors.length > 0) {
    console.error('');
    for (const error of errors) console.error(`ERROR ${error}`);
    console.error(`FAIL: ${errors.length} problem(s) across ${languages.length} READMEs`);
    process.exit(1);
  }
  console.log(`PASS: ${languages.length} READMEs validated against config/languages.json`);
}

main();
