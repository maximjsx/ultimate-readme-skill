// Compares the toolbox with the options readme-art offers right now.
import { readFile } from 'node:fs/promises';

const SERVICE = 'https://art.maximjsx.com';
const TOOLBOX = new URL('../plugin/skills/ultimate-readme/references/toolbox.md', import.meta.url);
// Left out of the toolbox on purpose.
const SKIPPED = ['poppins-semibold', 'mono-regular', 'gradient', 'shine', 'none', 'download'];

const toolbox = await readFile(TOOLBOX, 'utf8');
const words = new Set(toolbox.match(/[\w-]+/g));
const response = await fetch(`${SERVICE}/api/options`);
if (!response.ok) {
  throw new Error(`${SERVICE}/api/options answered ${response.status}`);
}
const { themes, buttons, keys, ...lists } = await response.json();
const options = { themes: Object.keys(themes), ...lists, ...buttons, keyLooks: keys.looks, keyShapes: keys.shapes };

const missing = Object.entries(options).flatMap(([kind, names]) => names
  .filter(name => !SKIPPED.includes(name) && !words.has(name))
  .map(name => `${kind}: ${name}`));

const examples = [...new Set(toolbox.match(/https:\/\/art\.maximjsx\.com\/api\/[^"`\s]+/g))].filter(url => !/NAME|LINES/.test(url));
for (const url of examples) {
  const { status } = await fetch(url);
  if (status !== 200) {
    missing.push(`example answers ${status}: ${url}`);
  }
}

if (missing.length) {
  console.error(`The toolbox is behind readme-art:\n${missing.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`The toolbox names every option, ${examples.length} example URLs work`);
}
