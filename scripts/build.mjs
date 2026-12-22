import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';

const directory = 'dist/portfolio/browser';
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;
if (site) {
  if (
    site.protocol !== 'https:' ||
    site.search ||
    site.hash ||
    site.username ||
    site.password ||
    !/^\/[A-Za-z0-9._/-]*$/.test(site.pathname)
  ) {
    throw new Error('SITE_URL doit être une URL HTTPS sans paramètres, identifiants ni fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
}

// Le CSS critique et le préchargement des polices utilisent deploy-url.
const base = site?.pathname ?? '/';
execFileSync(
  process.execPath,
  ['node_modules/@angular/cli/bin/ng.js', 'build', '--base-href', base, '--deploy-url', base],
  { stdio: 'inherit' },
);

const index = directory + '/index.html';
const html = await readFile(index, 'utf8');
if (!html.includes('<h1') || !html.includes('id="projets"')) {
  throw new Error('Le pré-rendu ne contient pas les sections attendues.');
}

if (site) {
  const links = [
    `<link rel="canonical" href="${site.href}">`,
    `<meta property="og:url" content="${site.href}">`,
    `<meta property="og:image" content="${new URL('images/atelier.webp', site)}">`,
  ];
  await writeFile(index, html.replace('</head>', links.join('\n') + '</head>'));
  await writeFile(
    directory + '/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.href}</loc></url>
</urlset>\n`,
  );
}
const sitemap = site ? 'Sitemap: ' + new URL('sitemap.xml', site).href + '\n' : '';
await writeFile(directory + '/robots.txt', 'User-agent: *\nAllow: /\n' + sitemap);

// Les mentions de licence doivent accompagner les fichiers distribués par Pages.
const credits = await Promise.all(
  [
    'dist/portfolio/3rdpartylicenses.txt',
    'node_modules/@fontsource-variable/inter/LICENSE',
    'node_modules/@fontsource-variable/jetbrains-mono/LICENSE',
    'docs/devicon-LICENSE.txt',
    'docs/lucide-LICENSE.txt',
  ].map((path) => readFile(path, 'utf8')),
);
await writeFile(directory + '/licenses.txt', credits.join('\n\n'));
