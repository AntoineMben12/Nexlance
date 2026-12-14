import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const source = await readFile(new URL('index.html', dist), 'utf8');
const site = 'https://nexlance-app.vercel.app';
const image = `${site}/image/Modern%20Developer%20Workspace.png`;

const pages = [
  {
    route: '/about',
    title: 'About Nexlance | Our Team, Values & Approach',
    description: 'Meet Nexlance: a technology company bringing strategy, design and engineering together to build thoughtful digital products and useful software.',
  },
  {
    route: '/services',
    title: 'Our Work & Software Development Services | Nexlance',
    description: 'Explore Nexlance projects and capabilities in web applications, mobile app development, UI/UX design, backend engineering, APIs and AI-powered solutions.',
  },
];

for (const page of pages) {
  const canonical = `${site}${page.route}`;
  let html = source
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${page.description}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${page.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${page.description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${page.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${page.description}" />`);

  const output = new URL(`.${page.route}/index.html`, dist);
  await mkdir(dirname(output.pathname), { recursive: true });
  await writeFile(output, html, 'utf8');
  console.log(`SEO prerendered: ${page.route}`);
}
