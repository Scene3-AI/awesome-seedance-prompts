import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderAll } from './build_readme.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const fail = (message) => {
  throw new Error(message);
};
const exists = async (path) => {
  try {
    await access(join(root, path));
    return true;
  } catch {
    return false;
  }
};
async function markdownFiles(directory = root) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = [];
  for (const entry of entries) {
    if (entry.name === '.git') continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) paths.push(...(await markdownFiles(path)));
    else if (entry.isFile() && entry.name.endsWith('.md')) paths.push(path);
  }
  return paths;
}
const data = JSON.parse(
  await readFile(join(root, 'content/prompts.json'), 'utf8')
);
if (data.schemaVersion !== '1.0.0') fail('Unsupported schemaVersion');
if (!/^\d{4}-\d{2}-\d{2}$/.test(data.updatedAt)) fail('Invalid updatedAt');
if (data.homepage !== 'https://seedance3.cc/seedance-prompts')
  fail('Unexpected homepage');
if (!Array.isArray(data.prompts) || data.prompts.length !== 12)
  fail('Expected exactly 12 prompt records');

const ids = new Set();
const slugs = new Set();
for (const prompt of data.prompts) {
  for (const key of [
    'id',
    'slug',
    'title',
    'description',
    'category',
    'model',
    'generationMode',
    'prompt',
    'videoUrl',
    'thumbnailUrl',
    'duration',
    'resolution',
    'aspectRatio',
    'nativeAudio',
    'promptBreakdown',
    'promptVariations',
    'recommendedSettings',
  ])
    if (prompt[key] === undefined || prompt[key] === null)
      fail(`${prompt.slug ?? 'prompt'} is missing ${key}`);
  if (ids.has(prompt.id) || slugs.has(prompt.slug))
    fail(`Duplicate id or slug: ${prompt.id}/${prompt.slug}`);
  ids.add(prompt.id);
  slugs.add(prompt.slug);
  if (!prompt.videoUrl.startsWith('https://media.seedance3.cc/'))
    fail(`Unexpected video host for ${prompt.slug}`);
  if (prompt.resolution !== '720p' || prompt.aspectRatio !== '16:9')
    fail(`Unexpected measured output settings for ${prompt.slug}`);
  if (!Array.isArray(prompt.promptVariations) || prompt.promptVariations.length !== 2)
    fail(`Expected two variations for ${prompt.slug}`);
  if (Object.keys(prompt.promptBreakdown).length !== 7)
    fail(`Expected seven breakdown steps for ${prompt.slug}`);
  if (!(await exists(`assets/examples/${prompt.slug}/preview.jpg`)))
    fail(`Missing preview image for ${prompt.slug}`);
  if (!(await exists(`cases/${prompt.slug}/README.md`)))
    fail(`Missing case page for ${prompt.slug}`);
}

const categories = [...new Set(data.prompts.map((p) => p.category))];
for (const category of categories) {
  const slug = category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!(await exists(`categories/${slug}.md`)))
    fail(`Missing category page for ${category}`);
}

for (const [path, expected] of renderAll()) {
  const actual = await readFile(join(root, path), 'utf8');
  if (actual !== expected) fail(`${path} is stale; run node scripts/build_readme.mjs`);
  if (actual.includes('/seedance-2-6-prompts'))
    fail(`${path} contains an obsolete URL`);
  if (actual.includes('MkImage')) fail(`${path} contains a template artifact`);
}
if (!(await exists('assets/header.jpg'))) fail('Missing assets/header.jpg');
const markdown = await markdownFiles();
for (const file of markdown) {
  const text = await readFile(file, 'utf8');
  if (text.includes('/seedance-2-6-prompts'))
    fail(`${relative(root, file)} contains an obsolete URL`);
  if (text.includes('MkImage')) fail(`${relative(root, file)} contains a template artifact`);
  if (/\n[ \t]+\n/.test(text))
    fail(`${relative(root, file)} contains whitespace-only lines`);
  const targets = [
    ...text.matchAll(/\]\(([^)]+)\)/g),
    ...text.matchAll(/(?:src|href)="([^"]+)"/g),
  ].map((match) => match[1]);
  for (const rawTarget of targets) {
    const target = rawTarget.trim().replace(/^<|>$/g, '').split(/[?#]/, 1)[0];
    if (!target || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) continue;
    const destination = resolve(dirname(file), target);
    if (destination !== root && !destination.startsWith(root + '/'))
      fail(`${relative(root, file)} links outside the repository: ${rawTarget}`);
    if (!(await exists(relative(root, destination))))
      fail(`${relative(root, file)} has a broken local link: ${rawTarget}`);
  }
}
process.stdout.write(
  `Validated ${data.prompts.length} prompts, ${data.prompts.length} case pages, ${categories.length} categories, ${renderAll().size} generated Markdown files, and ${markdown.length} Markdown documents.\n`
);
