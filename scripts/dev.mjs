import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';

if (existsSync('.env.local')) process.loadEnvFile('.env.local');

const { remotes } = JSON.parse(readFileSync('mfes.json', 'utf8'));
const local = (process.env.LOCAL_MFES ?? '')
  .split(',')
  .map((name) => name.trim())
  .filter(Boolean);

const unknown = local.filter((name) => !(name in remotes));
if (unknown.length > 0) {
  console.error(`Unknown MFEs in LOCAL_MFES: ${unknown.join(', ')}`);
  process.exit(1);
}

const filters = ['shell', ...local].flatMap((name) => ['--filter', `@shopframe/${name}`]);

const child = spawn('pnpm', ['--parallel', ...filters, 'dev'], {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32',
});

child.on('exit', (code) => process.exit(code ?? 0));