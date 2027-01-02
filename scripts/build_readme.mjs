import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(
  await readFile(join(root, 'content/prompts.json'), 'utf8')
);
const repo = 'https://github.com/Seedance3-cc/awesome-seedance-prompts';
const homepage = data.homepage;
const utm = 'utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts';
const studioUrl = `${homepage}?${utm}`;
const caseStudioUrl = (slug, zh = false) =>
  `${studioUrl}&utm_content=case_${slug}${zh ? "&utm_term=zh-CN" : ""}#${slug}`;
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
const mediaNotice = `## Media & Copyright Notice\n\nThe ${data.prompts.length} prompts in [prompts.json](content/prompts.json) and their test renders were created and tested by Seedance3.cc. The MP4 files are hosted on Seedance3.cc's media CDN; the 12 original previews are optimized still frames from those renders. Please open an [issue](${repo}/issues) if you spot an attribution, playback, or data problem. Do not re-upload these videos or claim them as your own.\n`;
const bilingualEn = '🌐 **English** | [简体中文](README.zh-CN.md)';
const bilingualZh = '🌐 [English](README.md) | **简体中文**';
const zhCases = {
  'flame-seared-street-wok-commercial': ['烈焰炒锅街头商业片', '厨师挥动炒锅，火焰与飞起的食材在暗色开放式厨房中交织。'],
  'neon-rainy-cyber-avenue-chase': ['霓虹雨夜街道追车', '无品牌跑车掠过雨夜霓虹街道，湿地反射与水花构成动感画面。'],
  'bioluminescent-whale-over-cloud-city': ['云端城市上空的荧光鲸', '发光鲸鱼穿行于靛蓝暮云与山崖灯火城市之间。'],
  'astronaut-cat-orbital-lip-sync': ['太空站宇航猫对白', '身着宇航服的橘猫在地球舷窗旁漂浮并说出一句英文台词。'],
  'iced-espresso-macro-splash': ['冰咖啡微距飞溅', '浓缩咖啡倾入冰块，琥珀色油脂与液滴在暗色棚拍中飞溅。'],
  'obsidian-tourbillon-watch-macro': ['黑曜石陀飞轮腕表微距', '玫瑰金机芯在湿润黑曜石上转动，冷光扫过蓝宝石表镜。'],
  'fpv-waterfall-canyon-dive': ['FPV 瀑布峡谷俯冲', '第一视角穿越翡翠色峡谷，贴近激流并冲过彩虹水雾。'],
  'michelin-corgi-creme-brulee-chef': ['柯基主厨制作焦糖布蕾', '戴厨师帽的柯基用喷枪炙烤布蕾，暖光映出糖壳与火花。'],
  'bamboo-forest-raindrop-freeze': ['竹林雨滴定格', '武者挥开折扇，月光竹林中的雨滴短暂停驻后飞散。'],
  'living-popup-gothic-castle-book': ['从书页升起的哥特城堡', '烛光图书馆中，微型城堡从摊开的古书页面立体展开。'],
  'miniature-diver-champagne-flute': ['香槟杯中的微型潜水员', '黄铜潜水员在金色气泡间缓缓下潜，玻璃折射映出奢华光泽。'],
  'cyberpunk-night-market-ramen-robot': ['赛博夜市拉面机器人', '霓虹雨夜摊位上，服务机器人递出拉面并说出俏皮英文短句。'],
};
const zhCategory = (category) => ({
  'Product & Commercials': '产品与商业广告',
  'Action & Camera Movement': '动作与镜头运动',
  Animation: '动画',
  'Dialogue & Lip Sync': '对白与口型同步',
  Cinematic: '电影感场景',
})[category] ?? category;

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

const community = JSON.parse(
  await readFile(join(root, 'content/community.json'), 'utf8')
);
const topics = new Map([
  ['Product', '产品广告'],
  ['Cinematic', '电影感'],
  ['Animation', '动画'],
  ['Action', '动作'],
  ['Dialogue', '对白'],
  ['Transitions', '转场'],
  ['UGC & Social', '社交短片'],
]);

function communityCards(zh = false) {
  return community.map((item) => {
    const { title, titleZh, category, author, model, seconds, ratio, preview, video } = item;
    const tags = [zh ? topics.get(category) : category, seconds + 's', ratio, model].filter(Boolean);
    const heading = zh ? titleZh + ' · ' + title : title;
    return [
      '### ' + heading,
      '**' + tags.join(' · ') + '** · ' + (zh ? '作者' : 'By ') + '`' + author + '`',
      zh ? item.descriptionZh : item.description,
      `<a href="${homepage}#${item.anchor}"><img src="${preview}" width="520" alt="${heading} ${zh ? '预览封面' : 'preview'}"></a>`,
      zh
        ? `[▶ 观看 MP4](${video}) · [在 Seedance3.cc 试用此提示词 →](${caseStudioUrl(item.anchor, zh)})`
        : `[▶ Watch MP4](${video}) · [Try This Prompt on Seedance3.cc →](${caseStudioUrl(item.anchor)})`,
    ].join('\n\n');
  }).join('\n\n');
}

function communityIndex() {
  const titles = new Set();
  const anchors = new Set(data.prompts.map((p) => p.slug));
  for (const item of community) {
    if (Object.keys(item).sort().join() !== 'anchor,author,category,description,descriptionZh,model,preview,ratio,seconds,title,titleZh,video' ||
        !(typeof item.video === "string" && /^https:\/\/media\.seedance3\.cc\/[a-zA-Z0-9_/-]+\.mp4$/.test(item.video)) ||
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.anchor ?? '') || anchors.has(item.anchor) ||
        !Number.isInteger(item.seconds) || item.seconds <= 0 ||
        ![null, '16:9', '9:16', '1:1'].includes(item.ratio) ||
        ![item.titleZh, item.description, item.descriptionZh].every(
          (text) => typeof text === 'string' && text.length && !/[\n\r<>"]/.test(text)
        ) ||
        item.preview !== item.video.replace(/\/full(\d+)\.mp4$/, '/preview-hd/$1.webp') ||
        !item.preview.endsWith('.webp') ||
        !topics.has(item.category) || !/^@[A-Za-z0-9_]+$/.test(item.author) ||
        !/^Seedance[\w .-]*$/.test(item.model) ||
        !item.title || /[\n\r\[\]<>|]/.test(item.title) || titles.has(item.title)) {
      throw new Error('Invalid or duplicate community listing');
    }
    anchors.add(item.anchor);
    titles.add(item.title);
  }
  const lines = [
    '# Seedance community videos · 社区视频案例',
    '',
    '[English](README.md) · [简体中文](README.zh-CN.md)',
    '',
    'Select a title to watch the video or choose Try to find its prompt in the gallery.',
    '',
    '点击标题播放视频，点击「试用」跳转到官网对应案例。',
    '',
    'Model labels follow the gallery. The MIT license in this repository does not cover linked community prompts or videos.',
    '',
    '模型名称沿用官网标注。社区提示词与视频的权利归各自权利人所有，不适用本仓库的 MIT 许可。',
    '',
  ];
  for (const [category, zh] of topics) {
    const items = community.filter((x) => x.category === category);
    if (!items.length) continue;
    lines.push('## ' + category + ' · ' + zh + ' (' + items.length + ')', '',
      '| Video · 案例 | Creator · 作者 | Model · 模型 | Prompt · 提示词 |', '| --- | --- | --- | --- |');
    for (const { title, author, model, video, anchor } of items) {
      lines.push(`| [${esc(title)}](${video}) | \`${author}\` | ${model} | [Try · 试用](${caseStudioUrl(anchor)}) |`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function renderAll() {
  const files = new Map();
  files.set('COMMUNITY.md', communityIndex());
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
  const readme = `# Awesome Seedance Prompts\n\n[![Seedance3.cc — Seedance Prompts](${repo}/raw/main/assets/header.jpg)](https://seedance3.cc/?${utm}&utm_content=hero)\n\n[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![GitHub stars](https://img.shields.io/github/stars/Seedance3-cc/awesome-seedance-prompts?style=social)](${repo}) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Validation CI](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml/badge.svg)](${repo}/actions/workflows/validate.yml) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)\n\n${bilingualEn}\n\nExplore **${data.prompts.length + community.length} Seedance video examples**. Start with [${data.prompts.length} original prompts and test renders](#featured-real-video-examples) for settings and variations, or browse [${community.length} credited community videos](#community-videos). See the [category index](COMMUNITY.md).\n\n${mediaNotice}\n## Online Studio vs. This Repository\n\n| Seedance3.cc online studio | GitHub repository |\n| --- | --- |\n| Playable video examples and a live generator | Portable prompt text, breakdowns, variations, and JPEG previews |\n| Try a prompt in the editor and review settings | Browse JSON or copy prompts into your preferred workflow |\n| [Open the interactive gallery](${studioUrl}) | Clone, inspect, and contribute |\n\n👉 **[Watch Playable Videos & Try Free on Seedance3.cc](${studioUrl})**\n\n## Browse by Category\n\n${browse}\n\n## Contents\n\n- [Model specifications](#seedance-26-model-specifications)\n- [Seven-step prompt formula](#seven-step-seedance-prompt-formula)\n- [AI Agent quickstart](#ai-agent-quickstart)\n- [Featured real video examples](#featured-real-video-examples)\n- [Community videos](#community-videos)\n- [Category catalog](#category-catalog)\n- [How to contribute](#how-to-contribute)\n- [License](#license)\n\n## Seedance 2.6 Model Specifications\n\n| Capability | Seedance 2.6 | Seedance 2.6 Flash |\n| --- | --- | --- |\n| Resolution | 720p, 1080p, native 4K (3840×2160) | 720p, 1080p |\n| Duration | 4–30 seconds | 4–30 seconds |\n| Frame rate | 24 fps | 24 fps |\n| Audio | Joint native audio-video generation with multilingual speech | Confirm current options in the live model picker |\n| References | Up to 50 multimodal files: 30 images + 10 videos + 10 audio files | Faster, lower-cost iteration; no reference-count limit stated here |\n\n## Seven-Step Seedance Prompt Formula\n\n**Subject → Action → Environment → Camera → Lighting → Audio → Constraints**\n\nWrite one clear action, describe physical interactions and camera motion, then specify lighting, sound, and constraints such as no extra text or logos. Seedance prompts are easier to test when each direction is concrete and independently observable.\n\n## AI Agent Quickstart\n\nRead [SKILL.md](SKILL.md) for the reusable workflow and [content/prompts.json](content/prompts.json) for machine-readable prompts, model settings, test metadata, and seven-step breakdowns.\n\n## Featured Real Video Examples\n\n${examples}\n\n## Community Videos\n\n${communityCards()}\n\n## Category Catalog\n\n| Category | Count | Examples |\n| --- | ---: | --- |\n${catalog}\n\n## How to Contribute\n\nSee [CONTRIBUTING.md](CONTRIBUTING.md). Submit original prompts with clear model settings and honest test status; do not copy third-party prompt libraries or mislabel model versions.\n\n## License\n\nCode, documentation, and prompt text are available under the [MIT License](LICENSE). Linked community prompts and videos are outside the scope of this license.\n`;
  const zhExamples = data.prompts.map((p) => {
    const [title, description] = zhCases[p.slug];
    const nativeAudio = p.nativeAudio ? '原生音频' : '静音（样片无音轨）';
    const settings = `${p.generationMode.toUpperCase()} · ${p.recommendedSettings.duration} · ${p.resolution} · ${p.aspectRatio} · ${p.model} · ${nativeAudio}`;
    const trial = caseStudioUrl(p.slug, true);
    return `### ${title}\n\n**${settings}**\n\n${description}\n\n<a href="${homepage}#${p.slug}"><img src="assets/examples/${p.slug}/preview.jpg" width="520" alt="${title} 预览封面"></a>\n\n[▶ 观看 MP4](${p.videoUrl}) · [查看完整英文提示词与拆解](cases/${p.slug}/README.md) · [去 Seedance3.cc 免费一键试跑 →](${trial})`;
  }).join('\n\n');
  const zhBrowse = categories.map((c) => `- [${zhCategory(c)}](categories/${categorySlug(c)}.md)（${data.prompts.filter((p) => p.category === c).length} 条）`).join('\n');
  const zhCatalog = categories.map((c) => {
    const items = data.prompts.filter((p) => p.category === c);
    return `| [${zhCategory(c)}](categories/${categorySlug(c)}.md) | ${items.length} | ${items.map((p) => `[${zhCases[p.slug][0]}](cases/${p.slug}/README.md)`).join('、')} |`;
  }).join('\n');
  const zhReadme = `# Awesome Seedance Prompts（Seedance 2.6 / 3.0 实测提示词库）\n\n[![Seedance3.cc — Seedance Prompts](${repo}/raw/main/assets/header.jpg)](https://seedance3.cc/?${utm}&utm_content=hero)\n\n[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![GitHub stars](https://img.shields.io/github/stars/Seedance3-cc/awesome-seedance-prompts?style=social)](${repo}) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Validation CI](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml/badge.svg)](${repo}/actions/workflows/validate.yml) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)\n\n${bilingualZh}\n\n共 **${data.prompts.length + community.length} 条 Seedance 视频案例**。查看 [${data.prompts.length} 条原创提示词与实测参数](#12-条实测视频案例)，或浏览 [${community.length} 条社区视频与作者署名](#社区视频案例)。也可[按分类查找](COMMUNITY.md)。\n\n## 媒体与版权声明\n\n这 12 条提示词及其对应测试片段由 Seedance3.cc 创作并实测。MP4 视频托管于 Seedance3.cc 媒体 CDN，仓库预览图为实测视频优化后的静帧。如发现署名、播放或数据问题，请提交 [Issue](${repo}/issues)。请勿重新上传这些视频或声称为本人作品。\n\n## 在线工作台与 GitHub 仓库\n\n| Seedance3.cc 在线工作台 | GitHub 仓库 |\n| --- | --- |\n| 播放视频案例并使用在线生成器 | 获取可移植提示词、拆解、变体与 JPEG 预览 |\n| 在编辑器中试用提示词并查看参数 | 浏览 JSON，或复制到自己的工作流 |\n| [打开交互式画廊](${studioUrl}) | 克隆、查看并参与贡献 |\n\n👉 **[去 Seedance3.cc 免费观看案例并开始试用](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=top_cta&utm_term=zh-CN)**\n\n## 按分类浏览\n\n${zhBrowse}\n\n## Seedance 2.6 官方规格\n\n| 能力 | Seedance 2.6（旗舰版） | Seedance 2.6 Flash（高速版） |\n| --- | --- | --- |\n| 分辨率 | 720p、1080p、原生 4K（3840×2160） | 720p、1080p |\n| 时长 | 4–30 秒 | 4–30 秒 |\n| 帧率 | 24 fps | 24 fps |\n| 音频 | 联合音画共生成，支持多语种语音 | 请以在线模型选择器显示为准 |\n| 参考输入 | 最多 50 个多模态文件：30 张图片、10 个视频、10 个音频 | 更快、成本更低；此处不推测参考数量上限 |\n\n以上为模型规格；Seedance3.cc 网页工作台当前提供文生视频、单图参考和首尾帧控制（最多 2 张图）。具体可选参数以工作台实时模型选择器为准。\n\n## 七步 Seedance 导演级提示词公式\n\n**主体 → 动作 → 场景 → 运镜 → 光影 → 音频 → 约束**\n\n先明确主体和一个可观察的动作，再交代环境、镜头运动、光线与声音，最后说明避免额外文字、标识或形变等约束。提示词中的每项指令应具体、便于检查。\n\n## AI Agent 快速开始\n\n阅读 [SKILL.md](SKILL.md) 了解可复用的提示词工作流；查看 [content/prompts.json](content/prompts.json) 获取机器可读的提示词、参数、测试元数据与七步拆解。\n\n## 12 条实测视频案例\n\n${zhExamples}\n\n## 社区视频案例\n\n${communityCards(true)}\n\n## 分类目录\n\n| 分类 | 数量 | 案例 |\n| --- | ---: | --- |\n${zhCatalog}\n\n## 如何参与贡献\n\n请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，并遵守 [SKILL.md](SKILL.md) 中的提示词规范。结构化案例数据位于 [content/prompts.json](content/prompts.json)。请提交原创提示词、准确模型参数与如实标注的测试状态，不要复制第三方提示词库或误标模型版本。\n\n## 许可证\n\n代码、文档与提示词文本采用 [MIT License](LICENSE)。社区提示词及视频不适用本仓库的 MIT 许可。\n`;
  files.set('README.md', readme);
  files.set('README.zh-CN.md', zhReadme);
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
