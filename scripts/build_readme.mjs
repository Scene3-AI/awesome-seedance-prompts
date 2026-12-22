import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(
  await readFile(join(root, 'content/prompts.json'), 'utf8')
);
const repo = 'https://github.com/Scene3-AI/awesome-seedance-prompts';
const homepage = data.homepage;
const utm = 'utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts';
const studioUrl = `${homepage}?${utm}`;
const caseStudioUrl = (slug) => `${studioUrl}&utm_content=case_${slug}`;
const categorySlug = (category) =>
  category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const esc = (value) => String(value ?? '').replaceAll('|', '\\|');
const tag = (p) =>
  `${p.generationMode.toUpperCase()} · ${p.recommendedSettings.duration} · ${p.resolution} · ${p.aspectRatio} · ${p.model} · ${p.nativeAudio ? 'Native Audio' : 'Silent'}`;
const promptCode = (prompt) => `\`\`\`text\n${prompt}\n\`\`\``;
const mediaNotice = `## Media & Copyright Notice\n\nAll 12 prompts and the corresponding test renders were created and tested by Scene3 AI. The MP4 files are hosted at [media.seedance3.cc](https://media.seedance3.cc); preview images in this repository are optimized still frames from those renders. Please open an [issue](${repo}/issues) if you spot an attribution, playback, or data problem. Do not re-upload these videos or claim them as your own.\n`;

function casePage(p) {
  const preview = `../../assets/examples/${p.slug}/preview.jpg`;
  const breakdown = Object.entries(p.promptBreakdown)
    .map(([key, value]) => `| ${key.replace(/([A-Z])/g, ' $1')} | ${esc(value)} |`)
    .join('\n');
  return `# ${p.title}\n\n[![${p.title} preview](${preview})](${homepage}#${p.slug})\n\n${p.description}\n\n| Setting | Value |\n| --- | --- |\n| Category | ${p.category} |\n| Model | ${p.model} |\n| Input | ${p.generationMode.toUpperCase()} |\n| Duration | ${p.recommendedSettings.duration} (measured render: ${p.duration}s) |\n| Resolution | ${p.resolution} |\n| Aspect ratio | ${p.aspectRatio} |\n| Native audio | ${p.nativeAudio ? 'On' : 'Off (render has no audio track)'} |\n\n## Full prompt\n\n${promptCode(p.prompt)}\n\n## Seven-step breakdown\n\n| Step | Direction |\n| --- | --- |\n${breakdown}\n\n## Prompt variations\n\n${p.promptVariations.map((v, i) => `${i + 1}. ${v}`).join('\n')}\n\n**Settings note:** ${p.recommendedSettings.notes}\n\n[▶ Watch MP4](${p.videoUrl}) · [Try This Prompt Free on Seedance3.cc →](${caseStudioUrl(p.slug)})\n\n[Back to all examples](../../README.md)\n`;
}

function categoryPage(category, prompts) {
  const rows = prompts
    .map(
      (p) =>
        `| [![${esc(p.title)}](../assets/examples/${p.slug}/preview.jpg)](../cases/${p.slug}/README.md) | [${esc(p.title)}](../cases/${p.slug}/README.md) | ${esc(tag(p))} | [Try free](${caseStudioUrl(p.slug)}) |`
    )
    .join('\n');
  return `# ${category}\n\n| Preview | Example | Settings | Studio |\n| --- | --- | --- | --- |\n${rows}\n\n[Browse all Seedance prompts](../README.md)\n`;
}

export function renderAll() {
  const files = new Map();
  const categories = [...new Set(data.prompts.map((p) => p.category))];
  const browse = categories
    .map((c) => `- [${c}](categories/${categorySlug(c)}.md) (${data.prompts.filter((p) => p.category === c).length})`)
    .join('\n');
  const examples = data.prompts
    .map((p) => {
      const preview = `assets/examples/${p.slug}/preview.jpg`;
      return `### ${p.title}\n\n**${tag(p)}**\n\n${p.description}\n\n<a href="${homepage}#${p.slug}"><img src="${preview}" width="520" alt="${p.title} preview"></a>\n\n[▶ Watch MP4](${p.videoUrl}) · [Read full prompt & breakdown](cases/${p.slug}/README.md) · [Try This Prompt Free on Seedance3.cc →](${caseStudioUrl(p.slug)})`;
    })
    .join('\n\n');
  const catalog = categories
    .map((c) => {
      const items = data.prompts.filter((p) => p.category === c);
      return `| [${c}](categories/${categorySlug(c)}.md) | ${items.length} | ${items.map((p) => `[${p.title}](cases/${p.slug}/README.md)`).join(', ')} |`;
    })
    .join('\n');
  const readme = `# Awesome Seedance Prompts\n\n[![Scene3 AI — Seedance Prompts](${repo}/raw/main/assets/header.jpg)](${studioUrl}&utm_content=hero)\n\n[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![GitHub stars](https://img.shields.io/github/stars/Scene3-AI/awesome-seedance-prompts?style=social)](${repo}/stargazers) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Validation CI](https://github.com/Scene3-AI/awesome-seedance-prompts/actions/workflows/validate.yml/badge.svg)](${repo}/actions/workflows/validate.yml) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)\n\nA practical, machine-readable collection of original Seedance prompts paired with real Scene3 AI test renders.\n\n${mediaNotice}\n## Online Studio vs. This Repository\n\n| Seedance3.cc online studio | GitHub repository |\n| --- | --- |\n| Playable video examples and a live generator | Portable prompt text, breakdowns, variations, and JPEG previews |\n| Try a prompt in the editor and review settings | Browse JSON or copy prompts into your preferred workflow |\n| [Open the interactive gallery](${studioUrl}) | Clone, inspect, and contribute |\n\n👉 **[Watch Playable Videos & Try Free on Seedance3.cc](${studioUrl})**\n\n## Browse by Category\n\n${browse}\n\n## Contents\n\n- [Model specifications](#seedance-26-model-specifications)\n- [Seven-step prompt formula](#seven-step-seedance-prompt-formula)\n- [AI Agent quickstart](#ai-agent-quickstart)\n- [Featured real video examples](#featured-real-video-examples)\n- [Category catalog](#category-catalog)\n- [How to contribute](#how-to-contribute)\n- [License](#license)\n\n## Seedance 2.6 Model Specifications\n\n| Capability | Seedance 2.6 | Seedance 2.6 Flash |\n| --- | --- | --- |\n| Resolution | 720p, 1080p, native 4K (3840×2160) | 720p, 1080p |\n| Duration | 4–30 seconds | 4–30 seconds |\n| Frame rate | 24 fps | 24 fps |\n| Audio | Joint native audio-video generation with multilingual speech | Confirm current options in the live model picker |\n| References | Up to 50 multimodal files: 30 images + 10 videos + 10 audio files | Faster, lower-cost iteration; no reference-count limit stated here |\n\n## Seven-Step Seedance Prompt Formula\n\n**Subject → Action → Environment → Camera → Lighting → Audio → Constraints**\n\nWrite one clear action, describe physical interactions and camera motion, then specify lighting, sound, and constraints such as no extra text or logos. Seedance prompts are easier to test when each direction is concrete and independently observable.\n\n## AI Agent Quickstart\n\nRead [SKILL.md](SKILL.md) for the reusable workflow and [content/prompts.json](content/prompts.json) for machine-readable prompts, model settings, test metadata, and seven-step breakdowns.\n\n## Featured Real Video Examples\n\n${examples}\n\n## Category Catalog\n\n| Category | Count | Examples |\n| --- | ---: | --- |\n${catalog}\n\n## How to Contribute\n\nSee [CONTRIBUTING.md](CONTRIBUTING.md). Submit original prompts with clear model settings and honest test status; do not copy third-party prompt libraries or mislabel model versions.\n\n## License\n\nCode, documentation, and prompt text are available under the [MIT License](LICENSE). Media rights and attribution are described above.\n`;
  files.set('README.md', readme);
  for (const p of data.prompts) files.set(`cases/${p.slug}/README.md`, casePage(p));
  for (const category of categories) {
    files.set(
      `categories/${categorySlug(category)}.md`,
      categoryPage(category, data.prompts.filter((p) => p.category === category))
    );
  }
  return files;
}

const generated = renderAll();
if (process.argv.includes('--check')) {
  process.stdout.write(`Rendered ${generated.size} Markdown files for validation.\n`);
} else {
  for (const [path, content] of generated) {
    const target = join(root, path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
  }
  process.stdout.write(`Generated ${generated.size} Markdown files.\n`);
}
