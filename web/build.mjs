// Construit l'app web dans ../docs (servi tel quel par GitHub Pages)
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'docs');
fs.mkdirSync(out, { recursive: true });
await build({
  entryPoints: [path.join(here, 'src', 'main.ts')],
  bundle: true,
  format: 'iife',
  target: ['safari16'],
  outfile: path.join(out, 'app.js'),
  minify: false,
  legalComments: 'none',
});
for (const f of fs.readdirSync(path.join(here, 'static'))) fs.copyFileSync(path.join(here, 'static', f), path.join(out, f));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('App construite dans docs/');
