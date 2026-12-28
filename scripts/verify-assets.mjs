#!/usr/bin/env node
/** Verify pinned model and WASM assets before installing or after moving the bundle. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const expected = {
  'models/en-ru-uk.tzf.gz': '5215d4e6c90b9c119f1267862d83833ba5b6ea9c28c5df4ebefe4265e26f2f53',
  'models/silero_vad.onnx.gz': '4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13',
  'models/tinypar.tpar.gz': 'cc84c450dd4e4fd84932e09f1e4154cced22ce2026a2e949d26ceeca072a4d50',
  'models/tinylid.bin.gz': '40237963d6012b31ac8a62a3efe887f0a1a1a07ed6dd99bf0b3e48b739029876',
  'runtime/tinyasr-relaxed.wasm': '02f5b68c069a71596817992adfdfeb1657e979b39fdb9463c48ecbef7acf1e1d',
  'runtime/tinyasr.wasm': 'feaf674f85b66ff80243397f3c10f103d5eef92ffae277490601ea45af2eb0e7',
};
let failed = false;
for (const [relative, wanted] of Object.entries(expected)) {
  try {
    const bytes = readFileSync(join(root, relative));
    const actual = createHash('sha256').update(bytes).digest('hex');
    if (actual !== wanted) {
      failed = true;
      console.error(`MISMATCH ${relative}: ${actual}`);
    } else {
      console.log(`OK ${relative} (${bytes.length} bytes)`);
    }
  } catch (error) {
    failed = true;
    console.error(`MISSING ${relative}: ${error.message}`);
  }
}
if (failed) process.exitCode = 1;
