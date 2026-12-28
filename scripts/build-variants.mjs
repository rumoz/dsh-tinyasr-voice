#!/usr/bin/env node
/**
 * Generate one lightweight Discover edition per upstream TinyASR language pack.
 * Each edition is a metadata-only DSH bundle that depends on the shared core
 * package at the same release tag and preselects its language pack.
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const catalog = JSON.parse(await readFile(join(root, 'packs.json'), 'utf8'));
const locales = ['de', 'en', 'es', 'fr', 'ja', 'pt', 'ru', 'zh'];
const messages = {
  en: 'TinyASR voice input with the {languages} language pack preselected. Installs the shared plugin and downloads this pack automatically; other TinyASR languages can be added later in the plugin card.',
  ru: 'Голосовой ввод TinyASR с предварительно выбранным языковым пакетом: {languages}. Устанавливает общий плагин и автоматически скачивает этот пакет; другие языки TinyASR можно добавить позже в карточке плагина.',
  zh: '预选 {languages} 语言包的 TinyASR 语音输入。安装共享插件并自动下载此语言包；之后可在插件卡片中添加其他 TinyASR 语言。',
  ja: '{languages} の言語パックを選択した TinyASR 音声入力です。共通プラグインをインストールし、このパックを自動的にダウンロードします。他の TinyASR 言語は後からプラグインカードで追加できます。',
  es: 'Entrada de voz TinyASR con el paquete de idioma {languages} preseleccionado. Instala el complemento compartido y descarga este paquete automáticamente; otros idiomas de TinyASR pueden añadirse después en la tarjeta del complemento.',
  fr: 'Saisie vocale TinyASR avec le pack de langue {languages} présélectionné. Installe le plugin partagé et télécharge automatiquement ce pack ; d’autres langues TinyASR peuvent être ajoutées plus tard dans la fiche du plugin.',
  de: 'TinyASR-Spracheingabe mit vorausgewähltem Sprachpaket {languages}. Installiert das gemeinsame Plugin und lädt dieses Paket automatisch herunter; weitere TinyASR-Sprachen können später in der Plugin-Karte hinzugefügt werden.',
  pt: 'Entrada de voz TinyASR com o pacote de idioma {languages} pré-selecionado. Instala o plugin partilhado e descarrega automaticamente este pacote; outras línguas TinyASR podem ser adicionadas mais tarde no cartão do plugin.',
};
const titleBase = {};
for (const code of locales) {
  titleBase[code] = JSON.parse(await readFile(join(root, 'locale', `${code}.json`), 'utf8')).meta.title;
}
function languageLabel(locale, code) {
  const base = code.replaceAll('_', '-').split('-')[0];
  try {
    const value = new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' }).of(base);
    return value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : code;
  } catch {
    return code;
  }
}
function languageList(locale, pack) {
  const bases = [...new Set(pack.languages.map(code => code.replaceAll('_', '-').split('-')[0]))];
  const names = bases.map(code => languageLabel(locale, code));
  try {
    return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(names);
  } catch {
    return names.join(', ');
  }
}

const output = join(root, 'packs');
await rm(output, { recursive: true, force: true });
for (const pack of catalog.packs) {
  const id = `dsh-tinyasr-voice-${pack.id}`;
  const dir = join(output, pack.id);
  await mkdir(join(dir, 'locale'), { recursive: true });
  await mkdir(join(dir, 'docs'), { recursive: true });
  for (const code of locales) {
    const languages = languageList(code, pack);
    const meta = {
      title: `${titleBase[code]} — ${languages}`,
      description: messages[code].replace('{languages}', languages),
      detail: 'docs/DETAIL.md',
    };
    await writeFile(join(dir, 'locale', `${code}.json`), `${JSON.stringify({ meta }, null, 2)}\n`);
  }
  await copyFile(join(root, 'icon.svg'), join(dir, 'icon.svg'));
  await copyFile(join(root, 'docs/preview.webp'), join(dir, 'docs/preview.webp'));
  await writeFile(
    join(dir, 'docs/DETAIL.md'),
    '![TinyASR Voice Input preview: dictated text and highlighted microphone beside Send in the DeepSeek Harness composer](preview.webp)\n',
  );
  await writeFile(join(dir, 'cordis.patch.yml'), `# Generated TinyASR language-pack edition: ${pack.name} (${pack.file}).
- insert:
    - id: tinyasr-voice
      name: 'dsh-tinyasr-voice'
      config:
        providerId: tinyasr-local
        idleTimeoutMs: 300000
        maxPending: 4
        maxDurationSeconds: 600
        defaultPack: '${pack.id}'
        autoDownload: true
    - id: speech-to-text
      name: '@deepseek-ai/dsh-experimental-speech-to-text'
      config:
        defaultProvider: tinyasr-local
        autoOrder:
          - tinyasr-local
        language: auto
    - id: api-speech-to-text
      name: '@deepseek-ai/dsh-experimental-api-speech-to-text'
      config:
        maxAudioBytes: 20971520
        maxDurationSeconds: 600
`);
  const manifest = {
    name: id,
    version: pkg.version,
    description: `TinyASR voice input for DeepSeek Harness — ${pack.name} language pack (${pack.file})`,
    license: pkg.license,
    author: pkg.author,
    homepage: pkg.homepage,
    repository: { type: 'git', url: pkg.repository.url },
    icon: './icon.svg',
    files: ['cordis.patch.yml', 'locale', 'docs', 'icon.svg'],
    dependencies: { 'dsh-tinyasr-voice': `github:rumoz/dsh-tinyasr-voice#v${pkg.version}` },
    engines: pkg.engines,
    dsh: { bundle: { patch: './cordis.patch.yml' } },
  };
  await writeFile(join(dir, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
}
console.log(`Generated ${catalog.packs.length} language-pack editions for ${pkg.name}@${pkg.version} in packs/`);
