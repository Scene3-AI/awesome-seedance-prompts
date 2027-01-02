# Awesome Seedance Prompts（Seedance 2.6 / 3.0 实测提示词库）

[![Seedance3.cc — Seedance Prompts](https://github.com/Seedance3-cc/awesome-seedance-prompts/raw/main/assets/header.jpg)](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=hero)

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![GitHub stars](https://img.shields.io/github/stars/Seedance3-cc/awesome-seedance-prompts?style=social)](https://github.com/Seedance3-cc/awesome-seedance-prompts) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Validation CI](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml/badge.svg)](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

🌐 [English](README.md) | **简体中文**

共 **60 条 Seedance 视频案例**。查看 [12 条原创提示词与实测参数](#12-条实测视频案例)，或按分类浏览 [48 条社区视频与作者署名](COMMUNITY.md)。

## 媒体与版权声明

这 12 条提示词及其对应测试片段由 Seedance3.cc 创作并实测。MP4 视频托管于 Seedance3.cc 媒体 CDN，仓库预览图为实测视频优化后的静帧。如发现署名、播放或数据问题，请提交 [Issue](https://github.com/Seedance3-cc/awesome-seedance-prompts/issues)。请勿重新上传这些视频或声称为本人作品。

## 在线工作台与 GitHub 仓库

| Seedance3.cc 在线工作台 | GitHub 仓库 |
| --- | --- |
| 播放视频案例并使用在线生成器 | 获取可移植提示词、拆解、变体与 JPEG 预览 |
| 在编辑器中试用提示词并查看参数 | 浏览 JSON，或复制到自己的工作流 |
| [打开交互式画廊](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts) | 克隆、查看并参与贡献 |

👉 **[去 Seedance3.cc 免费观看案例并开始试用](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=top_cta&utm_term=zh-CN)**

## 按分类浏览

- [产品与商业广告](categories/product-and-commercials.md)（4 条）
- [动作与镜头运动](categories/action-and-camera-movement.md)（3 条）
- [动画](categories/animation.md)（2 条）
- [对白与口型同步](categories/dialogue-and-lip-sync.md)（2 条）
- [电影感场景](categories/cinematic.md)（1 条）

## Seedance 2.6 官方规格

| 能力 | Seedance 2.6（旗舰版） | Seedance 2.6 Flash（高速版） |
| --- | --- | --- |
| 分辨率 | 720p、1080p、原生 4K（3840×2160） | 720p、1080p |
| 时长 | 4–30 秒 | 4–30 秒 |
| 帧率 | 24 fps | 24 fps |
| 音频 | 联合音画共生成，支持多语种语音 | 请以在线模型选择器显示为准 |
| 参考输入 | 最多 50 个多模态文件：30 张图片、10 个视频、10 个音频 | 更快、成本更低；此处不推测参考数量上限 |

以上为模型规格；Seedance3.cc 网页工作台当前提供文生视频、单图参考和首尾帧控制（最多 2 张图）。具体可选参数以工作台实时模型选择器为准。

## 七步 Seedance 导演级提示词公式

**主体 → 动作 → 场景 → 运镜 → 光影 → 音频 → 约束**

先明确主体和一个可观察的动作，再交代环境、镜头运动、光线与声音，最后说明避免额外文字、标识或形变等约束。提示词中的每项指令应具体、便于检查。

## AI Agent 快速开始

阅读 [SKILL.md](SKILL.md) 了解可复用的提示词工作流；查看 [content/prompts.json](content/prompts.json) 获取机器可读的提示词、参数、测试元数据与七步拆解。

## 12 条实测视频案例

### 烈焰炒锅街头商业片

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 原生音频**

厨师挥动炒锅，火焰与飞起的食材在暗色开放式厨房中交织。

<a href="https://seedance3.cc/seedance-prompts#flame-seared-street-wok-commercial"><img src="assets/examples/flame-seared-street-wok-commercial/preview.jpg" width="520" alt="烈焰炒锅街头商业片 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/video%20(1).mp4) · [查看完整英文提示词与拆解](cases/flame-seared-street-wok-commercial/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_flame-seared-street-wok-commercial&utm_term=zh-CN)

### 霓虹雨夜街道追车

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 原生音频**

无品牌跑车掠过雨夜霓虹街道，湿地反射与水花构成动感画面。

<a href="https://seedance3.cc/seedance-prompts#neon-rainy-cyber-avenue-chase"><img src="assets/examples/neon-rainy-cyber-avenue-chase/preview.jpg" width="520" alt="霓虹雨夜街道追车 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/che.mp4) · [查看完整英文提示词与拆解](cases/neon-rainy-cyber-avenue-chase/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_neon-rainy-cyber-avenue-chase&utm_term=zh-CN)

### 云端城市上空的荧光鲸

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 原生音频**

发光鲸鱼穿行于靛蓝暮云与山崖灯火城市之间。

<a href="https://seedance3.cc/seedance-prompts#bioluminescent-whale-over-cloud-city"><img src="assets/examples/bioluminescent-whale-over-cloud-city/preview.jpg" width="520" alt="云端城市上空的荧光鲸 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/jinyu.mp4) · [查看完整英文提示词与拆解](cases/bioluminescent-whale-over-cloud-city/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_bioluminescent-whale-over-cloud-city&utm_term=zh-CN)

### 太空站宇航猫对白

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 · 原生音频**

身着宇航服的橘猫在地球舷窗旁漂浮并说出一句英文台词。

<a href="https://seedance3.cc/seedance-prompts#astronaut-cat-orbital-lip-sync"><img src="assets/examples/astronaut-cat-orbital-lip-sync/preview.jpg" width="520" alt="太空站宇航猫对白 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/mao.mp4) · [查看完整英文提示词与拆解](cases/astronaut-cat-orbital-lip-sync/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_astronaut-cat-orbital-lip-sync&utm_term=zh-CN)

### 冰咖啡微距飞溅

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

浓缩咖啡倾入冰块，琥珀色油脂与液滴在暗色棚拍中飞溅。

<a href="https://seedance3.cc/seedance-prompts#iced-espresso-macro-splash"><img src="assets/examples/iced-espresso-macro-splash/preview.jpg" width="520" alt="冰咖啡微距飞溅 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/1.mp4) · [查看完整英文提示词与拆解](cases/iced-espresso-macro-splash/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_iced-espresso-macro-splash&utm_term=zh-CN)

### 黑曜石陀飞轮腕表微距

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

玫瑰金机芯在湿润黑曜石上转动，冷光扫过蓝宝石表镜。

<a href="https://seedance3.cc/seedance-prompts#obsidian-tourbillon-watch-macro"><img src="assets/examples/obsidian-tourbillon-watch-macro/preview.jpg" width="520" alt="黑曜石陀飞轮腕表微距 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/2.mp4) · [查看完整英文提示词与拆解](cases/obsidian-tourbillon-watch-macro/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_obsidian-tourbillon-watch-macro&utm_term=zh-CN)

### FPV 瀑布峡谷俯冲

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

第一视角穿越翡翠色峡谷，贴近激流并冲过彩虹水雾。

<a href="https://seedance3.cc/seedance-prompts#fpv-waterfall-canyon-dive"><img src="assets/examples/fpv-waterfall-canyon-dive/preview.jpg" width="520" alt="FPV 瀑布峡谷俯冲 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/3.mp4) · [查看完整英文提示词与拆解](cases/fpv-waterfall-canyon-dive/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_fpv-waterfall-canyon-dive&utm_term=zh-CN)

### 柯基主厨制作焦糖布蕾

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

戴厨师帽的柯基用喷枪炙烤布蕾，暖光映出糖壳与火花。

<a href="https://seedance3.cc/seedance-prompts#michelin-corgi-creme-brulee-chef"><img src="assets/examples/michelin-corgi-creme-brulee-chef/preview.jpg" width="520" alt="柯基主厨制作焦糖布蕾 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/4.mp4) · [查看完整英文提示词与拆解](cases/michelin-corgi-creme-brulee-chef/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_michelin-corgi-creme-brulee-chef&utm_term=zh-CN)

### 竹林雨滴定格

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

武者挥开折扇，月光竹林中的雨滴短暂停驻后飞散。

<a href="https://seedance3.cc/seedance-prompts#bamboo-forest-raindrop-freeze"><img src="assets/examples/bamboo-forest-raindrop-freeze/preview.jpg" width="520" alt="竹林雨滴定格 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/5.mp4) · [查看完整英文提示词与拆解](cases/bamboo-forest-raindrop-freeze/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_bamboo-forest-raindrop-freeze&utm_term=zh-CN)

### 从书页升起的哥特城堡

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

烛光图书馆中，微型城堡从摊开的古书页面立体展开。

<a href="https://seedance3.cc/seedance-prompts#living-popup-gothic-castle-book"><img src="assets/examples/living-popup-gothic-castle-book/preview.jpg" width="520" alt="从书页升起的哥特城堡 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/6.mp4) · [查看完整英文提示词与拆解](cases/living-popup-gothic-castle-book/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_living-popup-gothic-castle-book&utm_term=zh-CN)

### 香槟杯中的微型潜水员

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

黄铜潜水员在金色气泡间缓缓下潜，玻璃折射映出奢华光泽。

<a href="https://seedance3.cc/seedance-prompts#miniature-diver-champagne-flute"><img src="assets/examples/miniature-diver-champagne-flute/preview.jpg" width="520" alt="香槟杯中的微型潜水员 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/7.mp4) · [查看完整英文提示词与拆解](cases/miniature-diver-champagne-flute/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_miniature-diver-champagne-flute&utm_term=zh-CN)

### 赛博夜市拉面机器人

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

霓虹雨夜摊位上，服务机器人递出拉面并说出俏皮英文短句。

<a href="https://seedance3.cc/seedance-prompts#cyberpunk-night-market-ramen-robot"><img src="assets/examples/cyberpunk-night-market-ramen-robot/preview.jpg" width="520" alt="赛博夜市拉面机器人 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/8.mp4) · [查看完整英文提示词与拆解](cases/cyberpunk-night-market-ramen-robot/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_cyberpunk-night-market-ramen-robot&utm_term=zh-CN)

## 分类目录

| 分类 | 数量 | 案例 |
| --- | ---: | --- |
| [产品与商业广告](categories/product-and-commercials.md) | 4 | [烈焰炒锅街头商业片](cases/flame-seared-street-wok-commercial/README.md)、[冰咖啡微距飞溅](cases/iced-espresso-macro-splash/README.md)、[黑曜石陀飞轮腕表微距](cases/obsidian-tourbillon-watch-macro/README.md)、[香槟杯中的微型潜水员](cases/miniature-diver-champagne-flute/README.md) |
| [动作与镜头运动](categories/action-and-camera-movement.md) | 3 | [霓虹雨夜街道追车](cases/neon-rainy-cyber-avenue-chase/README.md)、[FPV 瀑布峡谷俯冲](cases/fpv-waterfall-canyon-dive/README.md)、[竹林雨滴定格](cases/bamboo-forest-raindrop-freeze/README.md) |
| [动画](categories/animation.md) | 2 | [云端城市上空的荧光鲸](cases/bioluminescent-whale-over-cloud-city/README.md)、[从书页升起的哥特城堡](cases/living-popup-gothic-castle-book/README.md) |
| [对白与口型同步](categories/dialogue-and-lip-sync.md) | 2 | [太空站宇航猫对白](cases/astronaut-cat-orbital-lip-sync/README.md)、[赛博夜市拉面机器人](cases/cyberpunk-night-market-ramen-robot/README.md) |
| [电影感场景](categories/cinematic.md) | 1 | [柯基主厨制作焦糖布蕾](cases/michelin-corgi-creme-brulee-chef/README.md) |

## 如何参与贡献

请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，并遵守 [SKILL.md](SKILL.md) 中的提示词规范。结构化案例数据位于 [content/prompts.json](content/prompts.json)。请提交原创提示词、准确模型参数与如实标注的测试状态，不要复制第三方提示词库或误标模型版本。

## 许可证

代码、文档与提示词文本采用 [MIT License](LICENSE)。社区提示词及视频不适用本仓库的 MIT 许可。
