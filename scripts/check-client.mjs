#!/usr/bin/env node
/** Static contract checks for the timer-aware fork of the DSH voice-input client. */
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const source = readFileSync(join(root, 'src/voice-ui.client.js'), 'utf8');
const built = readFileSync(join(root, 'lib/voice-ui.client.js'), 'utf8');
if (source !== built) throw new Error('lib/voice-ui.client.js is stale; run npm run build');

const required = [
  'Modified fork of @deepseek-ai/dsh-experimental-client-ui-voice-input',
  '@deepseek-ai/dsh-experimental-client-ui-voice-input 0.4.1-alpha.2',
  'const FIBER_FAILED=3;',
  'typeof ui.settle===`function`',
  'settled.state===FIBER_FAILED',
  'try{await ui}catch(error){await ui.dispose();await disposeRemote();throw error}',
  `id:\`${pkg.name}\``,
  `key:\`${pkg.name}\``,
  `openBundle(\`${pkg.name}\`)`,
  'function formatRecordingClock',
  'setInterval(tick,250)',
  'role:`timer`',
  'remainingSeconds<=30',
  'finish(true)',
  'DURATION_STORAGE_KEY="dsh.tinyasr-voice.maxDurationSeconds"',
  'DURATION_OPTIONS=[60,120,180,300,600]',
  'function readRecordingDuration()',
  'function saveRecordingDuration(value)',
  'maxDurationSeconds:effectiveDuration',
  'maxAudioBytes:Math.min(catalog.maxAudioBytes,Math.ceil(effectiveDuration*32000+44))',
  'value:durationSeconds',
  'props.t(`durationTitle`)',
  'props.t(`durationMinutes`,{minutes:seconds/60})',
  'for(const code of languages){if(languageNames[code])continue',
  'new Intl.DisplayNames([locale],{type:`language`,fallback:`none`})',
  't(`recordingAutoStopped`)',
  'recordingWarning:`Auto-stop in {remaining}`',
  'recordingWarning:`Автостоп через {remaining}`',
  'recordingWarning:`{remaining} 后自动停止`',
  '"recordingWarning":`あと {remaining} で自動停止`',
  'recordingWarning:`Detención automática en {remaining}`',
  'recordingWarning:`Arrêt automatique dans {remaining}`',
  'recordingWarning:`Automatischer Stopp in {remaining}`',
  'recordingWarning:`Paragem automática em {remaining}`',
  'recordingAutoStopped:`Recording limit reached.',
  'recordingAutoStopped:`Достигнут лимит записи.',
  'recordingAutoStopped:`已达到录音上限。',
  '"recordingAutoStopped":`録音の上限に達しました。',
  'recordingAutoStopped:`Se alcanzó el límite de grabación.',
  'recordingAutoStopped:`Limite d’enregistrement atteinte.',
  'recordingAutoStopped:`Aufnahmelimit erreicht.',
  'recordingAutoStopped:`Limite de gravação atingido.',
  'border-radius:var(--dsw-radius-md)',
  'border-radius:var(--dsw-radius-xl)',
  'border-radius:var(--dsw-radius-sm)',
];
for (const marker of required) {
  if (!built.includes(marker)) throw new Error(`Client fork is missing marker: ${marker}`);
}
if (built.includes('@deepseek-ai/dsh-experimental-voice-input-bundle')) {
  throw new Error('Client fork still points settings at the stock Voice Input bundle');
}
if (!built.includes(`id:\`${pkg.name}\``)) throw new Error('Client module id does not match package name');
if (!source.includes(`id:\`${pkg.name}\``)) throw new Error('Client source id does not match package name');
if ((built.match(/recordingAutoStopped/g) ?? []).length < 9) {
  throw new Error('Client fork must contain auto-stop strings for all eight DSH locales plus the component usage');
}
for (const key of ['durationTitle', 'durationMinutes', 'durationHint']) {
  if ((built.match(new RegExp(key, 'g')) ?? []).length < 9) {
    throw new Error(`Client fork must localize ${key} for all eight DSH locales plus the settings control`);
  }
}

for (const file of ['lib/index.js', 'lib/worker.js', 'lib/voice-ui.client.js']) {
  const content = readFileSync(join(root, file), 'utf8');
  if (content.length === 0) throw new Error(`${file} is empty`);
}
console.log(`PASS client fork checks (${required.length} markers, package ${pkg.name}@${pkg.version})`);
