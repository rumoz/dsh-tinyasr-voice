#!/usr/bin/env node
/**
 * Build the DSH plugin-market index for all generated language-pack editions.
 * Usage: node scripts/build-index.mjs --commit <40-hex commit containing packs/>
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const catalog = JSON.parse(readFileSync(join(root, 'packs.json'), 'utf8'));
const locales = ['en', 'ru', 'zh', 'ja', 'es', 'fr', 'de', 'pt'];
const commitArg = process.argv.indexOf('--commit');
const commit = commitArg >= 0 ? process.argv[commitArg + 1] : execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('--commit requires a full 40-character commit SHA');

const topTitle = {
  en: 'TinyASR voice input — language packs',
  ru: 'Голосовой ввод TinyASR — языковые пакеты',
  zh: 'TinyASR 语音输入 — 语言包',
  ja: 'TinyASR 音声入力 — 言語パック',
  es: 'Entrada de voz TinyASR — paquetes de idioma',
  fr: 'Saisie vocale TinyASR — packs de langue',
  de: 'TinyASR-Spracheingabe — Sprachpakete',
  pt: 'Entrada de voz TinyASR — pacotes de idioma',
};
const topDescription = {
  en: 'Choose a TinyASR language pack before installation. 37 packs cover 75 languages and script variants; more packs can be added in the plugin card after install.',
  ru: 'Выберите языковой пакет TinyASR ещё до установки. 37 пакетов охватывают 75 языков и вариантов письменности; другие пакеты можно добавить в карточке плагина после установки.',
  zh: '安装前选择 TinyASR 语言包。37 个语言包覆盖 75 种语言和文字变体；安装后可在插件卡片中添加更多语言包。',
  ja: 'インストール前に TinyASR の言語パックを選択できます。37 のパックが 75 言語と文字体系の変種に対応し、追加のパックはインストール後にプラグインカードから追加できます。',
  es: 'Elige un paquete de idioma TinyASR antes de instalar. 37 paquetes cubren 75 idiomas y variantes de escritura; se pueden añadir más paquetes en la tarjeta del complemento después de instalar.',
  fr: 'Choisissez un pack de langue TinyASR avant l’installation. 37 packs couvrent 75 langues et variantes d’écriture ; d’autres packs peuvent être ajoutés dans la fiche du plugin après installation.',
  de: 'Wählen Sie vor der Installation ein TinyASR-Sprachpaket. 37 Pakete decken 75 Sprachen und Schreibvarianten ab; weitere Pakete können nach der Installation in der Plugin-Karte hinzugefügt werden.',
  pt: 'Escolha um pacote de idioma TinyASR antes de instalar. 37 pacotes cobrem 75 idiomas e variantes de escrita; mais pacotes podem ser adicionados no cartão do plugin após a instalação.',
};
const label = {
  local: { en: 'Local', ru: 'Локально', zh: '本地', ja: 'ローカル', es: 'Local', fr: 'Local', de: 'Lokal', pt: 'Local' },
  multilingual: { en: 'Multilingual', ru: 'Многоязычный', zh: '多语言', ja: '多言語', es: 'Multilingüe', fr: 'Multilingue', de: 'Mehrsprachig', pt: 'Multilíngue' },
  free: { en: 'Free', ru: 'Бесплатно', zh: '免费', ja: '無料', es: 'Gratis', fr: 'Gratuit', de: 'Kostenlos', pt: 'Gratuito' },
  offline: { en: 'Offline', ru: 'Офлайн', zh: '离线', ja: 'オフライン', es: 'Sin conexión', fr: 'Hors ligne', de: 'Offline', pt: 'Offline' },
};
const localized = values => Object.fromEntries(locales.map(locale => [locale, values[locale]]));
const icon = `data:image/svg+xml;base64,${readFileSync(join(root, 'icon.svg')).toString('base64')}`;

const plugins = catalog.packs.map(pack => {
  const dir = join(root, 'packs', pack.id);
  const locale = JSON.parse(readFileSync(join(dir, 'locale', 'en.json'), 'utf8')).meta;
  const titles = {}, descriptions = {};
  for (const code of locales) {
    const localizedMeta = JSON.parse(readFileSync(join(dir, 'locale', `${code}.json`), 'utf8')).meta;
    titles[code] = localizedMeta.title;
    descriptions[code] = localizedMeta.description;
  }
  return {
    name: `dsh-tinyasr-voice-${pack.id}`,
    title: titles,
    description: descriptions,
    icon,
    author: 'Viktor (rumoz)',
    homepage: `${pkg.homepage}`,
    repository: { url: 'https://github.com/rumoz/dsh-tinyasr-voice' },
    metadata: { category: 'voice-input', labels: ['local', 'multilingual', 'free', 'offline'] },
    versions: [{
      version: pkg.version,
      publishTimestamp: Math.floor(Date.now() / 1000),
      source: { type: 'git', url: 'https://github.com/rumoz/dsh-tinyasr-voice', commit, path: `packs/${pack.id}` },
      engines: { dsh: pkg.engines.dsh },
    }],
  };
});

const index = {
  format: 1,
  title: localized(topTitle),
  description: localized(topDescription),
  metadata: {
    categories: { 'voice-input': { title: localized({ en: 'Voice input', ru: 'Голосовой ввод', zh: '语音输入', ja: '音声入力', es: 'Entrada de voz', fr: 'Saisie vocale', de: 'Spracheingabe', pt: 'Entrada de voz' }) } },
    labels: Object.fromEntries(Object.entries(label).map(([id, values]) => [id, { title: localized(values) }])),
  },
  plugins,
};
writeFileSync(join(root, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
console.log(`Wrote index.json: ${plugins.length} language-pack editions at ${pkg.version} (source commit ${commit})`);
