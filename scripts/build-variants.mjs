#!/usr/bin/env node
/**
 * Generate one self-contained Discover edition per current upstream TinyASR
 * language pack. Each edition carries the shared plugin code and assets and
 * preselects its pack for automatic download. Identical shared assets use the
 * same Git blobs, so duplicating them in the worktree does not multiply repo size.
 */
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const catalog = JSON.parse(await readFile(join(root, 'packs.json'), 'utf8'));
const locales = ['de', 'en', 'es', 'fr', 'ja', 'pt', 'ru', 'zh'];
const messages = {
  en: 'TinyASR voice input with the {languages} language pack preselected. Installs the self-contained plugin and downloads this pack automatically; other TinyASR languages can be added later in the plugin card.',
  ru: 'Голосовой ввод TinyASR с предварительно выбранным языковым пакетом: {languages}. Устанавливает самодостаточный плагин и автоматически скачивает этот пакет; другие языки TinyASR можно добавить позже в карточке плагина.',
  zh: '预选 {languages} 语言包的 TinyASR 语音输入。安装自包含插件并自动下载此语言包；之后可在插件卡片中添加其他 TinyASR 语言。',
  ja: '{languages} の言語パックを選択した TinyASR 音声入力です。自己完結型のプラグインをインストールし、このパックを自動的にダウンロードします。他の TinyASR 言語は後からプラグインカードで追加できます。',
  es: 'Entrada de voz TinyASR con el paquete de idioma {languages} preseleccionado. Instala el complemento autocontenido y descarga este paquete automáticamente; otros idiomas de TinyASR pueden añadirse después en la tarjeta del complemento.',
  fr: 'Saisie vocale TinyASR avec le pack de langue {languages} présélectionné. Installe le plugin autonome et télécharge automatiquement ce pack ; d’autres langues TinyASR peuvent être ajoutées plus tard dans la fiche du plugin.',
  de: 'TinyASR-Spracheingabe mit vorausgewähltem Sprachpaket {languages}. Installiert das eigenständige Plugin und lädt dieses Paket automatisch herunter; weitere TinyASR-Sprachen können später in der Plugin-Karte hinzugefügt werden.',
  pt: 'Entrada de voz TinyASR com o pacote de idioma {languages} pré-selecionado. Instala o plugin autónomo e descarrega automaticamente este pacote; outras línguas TinyASR podem ser adicionadas mais tarde no cartão do plugin.',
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
async function copyRewritten(source, target, from, to) {
  const text = await readFile(source, 'utf8');
  await writeFile(target, text.replaceAll(from, to));
}

const output = join(root, 'packs');
await rm(output, { recursive: true, force: true });
for (const pack of catalog.packs) {
  const id = `dsh-tinyasr-voice-${pack.id}`;
  const dir = join(output, pack.id);
  await mkdir(join(dir, 'lib'), { recursive: true });
  await mkdir(join(dir, 'src'), { recursive: true });
  await mkdir(join(dir, 'locale'), { recursive: true });
  await mkdir(join(dir, 'docs'), { recursive: true });
  await mkdir(join(dir, 'models'), { recursive: true });
  await mkdir(join(dir, 'runtime'), { recursive: true });
  for (const code of locales) {
    const languages = languageList(code, pack);
    const meta = {
      title: `${titleBase[code]} — ${languages}`,
      description: messages[code].replace('{languages}', languages),
      detail: 'docs/DETAIL.md',
    };
    await writeFile(join(dir, 'locale', `${code}.json`), `${JSON.stringify({ meta }, null, 2)}\n`);
  }
  for (const file of ['index.js', 'packs.js', 'worker.js']) {
    await copyFile(join(root, 'lib', file), join(dir, 'lib', file));
    await copyFile(join(root, 'src', file), join(dir, 'src', file));
  }
  // The browser module id and settings keys must match the edition package name.
  await copyRewritten(join(root, 'lib', 'voice-ui.client.js'), join(dir, 'lib', 'voice-ui.client.js'), 'dsh-tinyasr-voice', id);
  await copyRewritten(join(root, 'src', 'voice-ui.client.js'), join(dir, 'src', 'voice-ui.client.js'), 'dsh-tinyasr-voice', id);
  for (const file of ['silero_vad.onnx.gz', 'tinylid.bin.gz', 'tinypar.tpar.gz', 'README.md']) {
    await copyFile(join(root, 'models', file), join(dir, 'models', file));
  }
  for (const file of ['tinyasr-relaxed.wasm', 'tinyasr.wasm', 'README.md']) {
    await copyFile(join(root, 'runtime', file), join(dir, 'runtime', file));
  }
  for (const file of ['packs.json', 'icon.svg', 'LICENSE', 'LICENSE.tinyasr', 'LICENSE.silero-vad', 'LICENSE.dsh-client-ui-voice-input', 'THIRD_PARTY_NOTICES.md']) {
    await copyFile(join(root, file), join(dir, file));
  }
  await copyFile(join(root, 'docs/preview.webp'), join(dir, 'docs/preview.webp'));
  await writeFile(
    join(dir, 'docs/DETAIL.md'),
    '![TinyASR Voice Input preview: dictated text and highlighted microphone beside Send in the DeepSeek Harness composer](preview.webp)\n',
  );
  await writeFile(join(dir, 'cordis.patch.yml'), `# Generated TinyASR language-pack edition: ${pack.name} (${pack.file}).
- insert:
    - id: tinyasr-voice
      name: '${id}'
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
    type: 'module',
    main: './lib/index.js',
    exports: {
      '.': './lib/index.js',
      './client': './lib/voice-ui.client.js',
      './src/*': './src/*',
      './cordis.patch.yml': './cordis.patch.yml',
      './locale/*.json': './locale/*.json',
      './icon': './icon.svg',
      './package.json': './package.json',
    },
    files: ['lib', 'src', 'models', 'runtime', 'packs.json', 'locale', 'docs', 'icon.svg', 'cordis.patch.yml', 'LICENSE*', 'THIRD_PARTY_NOTICES.md'],
    engines: pkg.engines,
    publishConfig: { access: 'public' },
    dsh: { bundle: { patch: './cordis.patch.yml' }, client: pkg.dsh.client },
  };
  await writeFile(join(dir, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
}
console.log(`Generated ${catalog.packs.length} self-contained language-pack editions for ${pkg.name}@${pkg.version} in packs/`);
