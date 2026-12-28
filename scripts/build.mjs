#!/usr/bin/env node
/**
 * Build the publishable artifacts from src/ into lib/.
 *
 * The plugin is plain ESM on the Host, while the browser half is a prebuilt DSH-compatible
 * module. Copying both into lib/ keeps the package layout aligned with DSH packages: authored
 * runtime files live in src/, and package exports load the built files from lib/.
 */
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'src');
const output = join(root, 'lib');
const files = ['index.js', 'packs.js', 'worker.js', 'voice-ui.client.js'];
const packageJson = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));

await mkdir(output, { recursive: true });
for (const file of files) {
  await copyFile(join(source, file), join(output, file));
}

const client = await readFile(join(output, 'voice-ui.client.js'), 'utf8');
if (!client.includes(`id:\`${packageJson.name}\``)) {
  throw new Error(`Built client id does not match package name ${packageJson.name}`);
}
if (!client.includes(`openBundle(\`${packageJson.name}\`)`)) {
  throw new Error('Built client settings navigation does not target this package');
}
console.log(`Built ${files.length} artifacts for ${packageJson.name}@${packageJson.version}: ${files.map(file => `lib/${file}`).join(', ')}`);
