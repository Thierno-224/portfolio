import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import cypress from 'cypress';
import sirv from 'sirv';

const root = 'dist/portfolio/browser';
const html = await readFile(root + '/index.html', 'utf8');
const base = html.match(/<base href="([^"]+)"/)?.[1];
if (!base?.startsWith('/')) throw new Error('Chemin de base introuvable. Relancez npm run build.');
const serve = sirv(root);
const server = createServer((req, res) => {
  if (!req.url?.startsWith(base)) {
    res.writeHead(404).end();
    return;
  }
  req.url = req.url.slice(base.length - 1);
  serve(req, res);
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const config = { baseUrl: `http://127.0.0.1:${server.address().port}${base}` };
try {
  if (process.argv.includes('--open')) {
    await cypress.open({ config, e2e: true });
  } else {
    const result = await cypress.run({ config, browser: process.env.E2E_BROWSER || 'electron' });
    if (result.failures || result.totalFailed || !result.totalTests) process.exitCode = 1;
  }
} finally {
  server.close();
}
