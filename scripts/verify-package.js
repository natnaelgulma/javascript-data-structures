// Run with:  npm run verify
// Proves the package works from ANOTHER project, exactly like a real user:
//   1. npm pack            -> builds the .tgz that would be published
//   2. copy demo-consumer  -> a clean project in a temporary folder
//   3. npm install <.tgz>  -> installs the package by name
//   4. node index.js       -> imports { Stack, Queue, LinkedList } and uses them
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const workDir = mkdtempSync(join(tmpdir(), 'dsl-verify-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: 'utf8', shell: process.platform === 'win32' });

try {
  console.log('1. Packing the library (npm pack)...');
  run(npm, ['pack', '--pack-destination', workDir, '--silent'], root);
  const tarball = readdirSync(workDir).find((file) => file.endsWith('.tgz'));
  console.log('   created', tarball);

  console.log('2. Copying demo-consumer to a temporary project...');
  const consumer = join(workDir, 'demo-consumer');
  cpSync(join(root, 'demo-consumer'), consumer, { recursive: true });

  console.log('3. Installing the package into the other project...');
  run(npm, ['install', join(workDir, tarball), '--no-audit', '--no-fund', '--loglevel=error'], consumer);

  console.log('4. Running the other project:\n');
  console.log(run('node', ['index.js'], consumer));
} catch (error) {
  console.error('Verification FAILED:', error.message);
  process.exitCode = 1;
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
