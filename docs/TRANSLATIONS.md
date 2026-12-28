# Translations

The README exists in 23 languages. English is the repository's main language
and the source every translation mirrors; Hindi sits right after English, then
the rest follows opencode's README language order.

Every README starts with the centered `BuyWise AI` text header (no image logo),
badges, and the language bar. Keep that header identical in every translation.

## Single source of truth

[`config/languages.json`](../config/languages.json) defines the language bar:
display order, file names, and labels. Nothing else may define order. The
validator builds the expected language bar from this file and compares it to
every README.

## What CI enforces

[`readme-lint.yml`](../.github/workflows/readme-lint.yml) runs on every PR or
push that touches READMEs, translation tooling, or assets, and executes
`npm run check`, `npm test`, and `node scripts/check-readmes.mjs`. The
validator fails the build when any README has:

- an invalid encoding or a UTF-8 BOM;
- a language bar that differs from `config/languages.json` in order, labels,
  or links, or one that sits after the first `---` separator;
- a heading count or code-fence count that differs from the English README;
- a missing `> [!TIP]` callout;
- relative links that differ from the English README, or links that resolve
  to no file;
- a footer social icon sequence other than
  `instagram, x, linkedin, youtube, whatsapp`;
- a missing README-lint badge;
- untranslated English text (the tagline or the footer heading) in a
  translated file.

## Adding a language

1. Copy `README.md` to `README.<code>.md` using opencode's file naming
   (`gr` for Greek, `br` for Portuguese (Brazil), and so on).
2. Translate the prose only. Keep badges, the centered `BuyWise AI` text
   header (never add an image logo), the language bar, code blocks, command
   examples, link targets, and the footer icons identical.
3. Add the language to `config/languages.json` in display position (English
   first, Hindi second, then the remaining order opencode uses).
4. Add the same language entry to the language bar in **every** README
   (the validator enforces this, so run it locally).
5. Run the checks:

   ```bash
   npm run check
   npm test
   node scripts/check-readmes.mjs
   ```

6. Open a PR with a linked issue; `README multi-language lint` and
   `Issue & label gate` must both pass.

## Local commands

```bash
node scripts/check-readmes.mjs            # validate all READMEs
node scripts/check-readmes.mjs --root dir # validate a staged copy
npm test                                  # README + governance suites
npm run check                             # syntax check for all scripts
```
