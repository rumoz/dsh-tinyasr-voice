#!/usr/bin/env node
/** Verify all eight DSH locales, README translations and the single-image plugin detail document. */
import { readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const languages = ['de', 'en', 'es', 'fr', 'ja', 'pt', 'ru', 'zh'];
// Each README's cordis.patch.yml example must pin the language of that document.
// zh-Hans is the exact TinyASR code for Simplified Chinese; plain "zh" is not listed by the provider.
const exampleLanguage = { de: 'de', en: 'en', es: 'es', fr: 'fr', ja: 'ja', pt: 'pt', ru: 'ru', zh: 'zh-Hans' };
const preview = join(root, 'docs/preview.webp');
const previewBytes = readFileSync(preview);
if (previewBytes.length === 0 || previewBytes.length > 5 * 1024 * 1024) {
  throw new Error('docs/preview.webp must be non-empty and at most 5 MiB');
}
if (previewBytes.subarray(0, 4).toString('ascii') !== 'RIFF' || previewBytes.subarray(8, 12).toString('ascii') !== 'WEBP') {
  throw new Error('docs/preview.webp is not a WebP image');
}
if (statSync(preview).size <= 0) throw new Error('docs/preview.webp is empty');

for (const code of languages) {
  const locale = JSON.parse(readFileSync(join(root, `locale/${code}.json`), 'utf8'));
  const { title, description, detail } = locale.meta ?? {};
  if (typeof title !== 'string' || title.trim() === '') throw new Error(`locale/${code}.json: missing title`);
  if (typeof description !== 'string' || description.trim() === '') throw new Error(`locale/${code}.json: missing description`);
  if (!description.includes('TinyASR') || !description.includes('8') || !description.includes('75') || !description.includes('38')) {
    throw new Error(`locale/${code}.json: description must name TinyASR, its 38 packs / 75 languages and the 8 interface languages`);
  }
  if (detail !== `docs/DETAIL${code === 'en' ? '' : `.${code}`}.md`) {
    throw new Error(`locale/${code}.json: unexpected meta.detail ${detail}`);
  }
  const detailPath = join(root, detail);
  const lines = readFileSync(detailPath, 'utf8').trimEnd().split('\n');
  if (lines.length !== 1 || !/^!\[[^\]]+\]\(preview\.webp\)$/.test(lines[0])) {
    throw new Error(`${detail}: plugin detail must be exactly one image line referencing preview.webp`);
  }
  const readmePath = join(root, `README${code === 'en' ? '' : `.${code}`}.md`);
  const readme = readFileSync(readmePath, 'utf8');
  const switcher = readme.split('\n').slice(0, 16).join('\n');
  for (const target of languages) {
    if (target === code) continue;
    const file = `README${target === 'en' ? '' : `.${target}`}.md`;
    if (!switcher.includes(file)) throw new Error(`${readmePath}: language switcher does not link ${file}`);
  }
  if (!readme.includes('](docs/preview.webp)')) throw new Error(`${readmePath}: missing preview image for GitHub`);
  if (!readme.includes('GPL-3.0-or-later')) throw new Error(`${readmePath}: missing free/open-source license reference`);
  if (!readme.includes('0.4.1-alpha.2')) throw new Error(`${readmePath}: missing DSH compatibility version`);
  if (!readme.includes('https://img.shields.io/badge/DSH-0.4.1--alpha.2-6f7cf6.svg')) {
    throw new Error(`${readmePath}: DSH badge image URL must name 0.4.1-alpha.2`);
  }
  if (!readme.includes('engines.dsh: ^0.4.0-rc.1')) throw new Error(`${readmePath}: missing declared DSH range`);
  if (!readme.includes(`\n    language: ${exampleLanguage[code]}\n`)) {
    throw new Error(`${readmePath}: config example must pin language: ${exampleLanguage[code]} for this documentation locale`);
  }
}

const english = readFileSync(join(root, 'README.md'), 'utf8');
for (const marker of [
  '## Why TinyASR voice input?',
  '**A preselected pack never removes or disables languages.**',
  '**Free and open source.**',
  '**Fast on-device recognition.**',
  '**Clear, accurate text.**',
  '**75 languages, one plugin.**',
  '**Choose any supported language.**',
  '**Interface and documentation in 8 languages.**',
  '**Private by design.**',
  '## TinyASR upstream vs this plugin',
  '**75 languages and script variants**',
  '38 current INT4 language packs',
  '| Speech recognition languages |',
  '### Language-pack cache',
  '38 language-pack editions',
  '**One Discover edition per installation.**',
  '**First use of a new pack needs a download.**',
]) {
  if (!english.includes(marker)) throw new Error(`README.md: missing documentation highlight ${marker}`);
}

if (statSync(preview).size > 5 * 1024 * 1024) throw new Error('preview exceeds DSH detail image limit');

console.log(`PASS localization: ${languages.length} locales, ${languages.length} README translations, ${languages.length} one-image detail documents, preview ${previewBytes.length} bytes`);
