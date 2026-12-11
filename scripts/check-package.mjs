// Checks the built package the way a host app meets it:
//
//   1. every file named in the `exports` map of package.json exists in dist/;
//   2. every entry loads (a bundled dependency that breaks at import time
//      fails here, not in the host app);
//   3. the names each entry exports match scripts/package-api.json, so a
//      removed or renamed export shows up in the pull request.
//
// Run `yarn build` first. `node scripts/check-package.mjs --update` records
// the current exports after an intended change to the public API.
import { webcrypto } from 'node:crypto';
import fs from 'node:fs';
import { register } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const snapshotPath = path.join(root, 'scripts', 'package-api.json');
const update = process.argv.includes('--update');

// The bundle targets browsers and Next's server, where these already exist.
globalThis.crypto ??= webcrypto;
register('./lib/bundler-resolution.mjs', import.meta.url);

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const problems = [];

const entries = Object.entries(pkg.exports).map(([name, target]) => ({
  name,
  files: typeof target === 'string' ? [target] : Object.values(target),
}));

for (const { name, files } of entries) {
  for (const file of new Set(files)) {
    if (!fs.existsSync(path.join(root, file))) {
      problems.push(`"${name}" points at ${file}, which is not in the build`);
    }
  }
}

if (problems.length === 0) {
  const api = {};
  for (const { name, files } of entries) {
    const script = files.find((file) => file.endsWith('.js'));
    if (!script) continue;
    try {
      const module = await import(pathToFileURL(path.join(root, script)).href);
      api[name] = Object.keys(module)
        .filter((key) => !key.startsWith('__webpack_'))
        .sort();
    } catch (error) {
      problems.push(`"${name}" (${script}) does not load: ${error?.message ?? error}`);
    }
  }

  if (problems.length === 0 && update) {
    fs.writeFileSync(snapshotPath, `${JSON.stringify(api, null, 2)}\n`);
    console.log(`Recorded the exports of ${Object.keys(api).length} entries.`);
  } else if (problems.length === 0) {
    const recorded = fs.existsSync(snapshotPath)
      ? JSON.parse(fs.readFileSync(snapshotPath, 'utf8'))
      : {};
    for (const name of new Set([...Object.keys(recorded), ...Object.keys(api)])) {
      const before = new Set(recorded[name] ?? []);
      const after = new Set(api[name] ?? []);
      const removed = [...before].filter((key) => !after.has(key));
      const added = [...after].filter((key) => !before.has(key));
      if (removed.length) problems.push(`"${name}" no longer exports: ${removed.join(', ')}`);
      if (added.length) problems.push(`"${name}" has new exports: ${added.join(', ')}`);
    }
    if (problems.length) {
      problems.push(
        'If the change to the public API is intended, run `node scripts/check-package.mjs --update` and commit scripts/package-api.json.'
      );
    }
  }
}

if (problems.length) {
  console.error(problems.map((problem) => `- ${problem}`).join('\n'));
  process.exit(1);
}
if (!update) console.log(`Package ok: ${entries.length} entries exist, load and export what is recorded.`);
// Some bundled dependencies keep timers or sockets alive after import.
process.exit(0);
