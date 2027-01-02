# Awesome Seedance Prompts（Seedance 2.6 / 3.0 实测提示词库）

[![Seedance3.cc — Seedance Prompts](https://github.com/Seedance3-cc/awesome-seedance-prompts/raw/main/assets/header.jpg)](https://seedance3.cc/?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=hero)

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re) [![GitHub stars](https://img.shields.io/github/stars/Seedance3-cc/awesome-seedance-prompts?style=social)](https://github.com/Seedance3-cc/awesome-seedance-prompts) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Validation CI](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml/badge.svg)](https://github.com/Seedance3-cc/awesome-seedance-prompts/actions/workflows/validate.yml) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

🌐 [English](README.md) | **简体中文**

共 **60 条 Seedance 视频案例**。查看 [12 条原创提示词与实测参数](#12-条实测视频案例)，或浏览 [48 条社区视频与作者署名](#社区视频案例)。也可[按分类查找](COMMUNITY.md)。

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

[▶ 观看 MP4](https://media.seedance3.cc/video%20(1).mp4) · [查看完整英文提示词与拆解](cases/flame-seared-street-wok-commercial/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_flame-seared-street-wok-commercial&utm_term=zh-CN#flame-seared-street-wok-commercial)

### 霓虹雨夜街道追车

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 原生音频**

无品牌跑车掠过雨夜霓虹街道，湿地反射与水花构成动感画面。

<a href="https://seedance3.cc/seedance-prompts#neon-rainy-cyber-avenue-chase"><img src="assets/examples/neon-rainy-cyber-avenue-chase/preview.jpg" width="520" alt="霓虹雨夜街道追车 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/che.mp4) · [查看完整英文提示词与拆解](cases/neon-rainy-cyber-avenue-chase/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_neon-rainy-cyber-avenue-chase&utm_term=zh-CN#neon-rainy-cyber-avenue-chase)

### 云端城市上空的荧光鲸

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 原生音频**

发光鲸鱼穿行于靛蓝暮云与山崖灯火城市之间。

<a href="https://seedance3.cc/seedance-prompts#bioluminescent-whale-over-cloud-city"><img src="assets/examples/bioluminescent-whale-over-cloud-city/preview.jpg" width="520" alt="云端城市上空的荧光鲸 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/jinyu.mp4) · [查看完整英文提示词与拆解](cases/bioluminescent-whale-over-cloud-city/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_bioluminescent-whale-over-cloud-city&utm_term=zh-CN#bioluminescent-whale-over-cloud-city)

### 太空站宇航猫对白

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 · 原生音频**

身着宇航服的橘猫在地球舷窗旁漂浮并说出一句英文台词。

<a href="https://seedance3.cc/seedance-prompts#astronaut-cat-orbital-lip-sync"><img src="assets/examples/astronaut-cat-orbital-lip-sync/preview.jpg" width="520" alt="太空站宇航猫对白 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/mao.mp4) · [查看完整英文提示词与拆解](cases/astronaut-cat-orbital-lip-sync/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_astronaut-cat-orbital-lip-sync&utm_term=zh-CN#astronaut-cat-orbital-lip-sync)

### 冰咖啡微距飞溅

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

浓缩咖啡倾入冰块，琥珀色油脂与液滴在暗色棚拍中飞溅。

<a href="https://seedance3.cc/seedance-prompts#iced-espresso-macro-splash"><img src="assets/examples/iced-espresso-macro-splash/preview.jpg" width="520" alt="冰咖啡微距飞溅 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/1.mp4) · [查看完整英文提示词与拆解](cases/iced-espresso-macro-splash/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_iced-espresso-macro-splash&utm_term=zh-CN#iced-espresso-macro-splash)

### 黑曜石陀飞轮腕表微距

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

玫瑰金机芯在湿润黑曜石上转动，冷光扫过蓝宝石表镜。

<a href="https://seedance3.cc/seedance-prompts#obsidian-tourbillon-watch-macro"><img src="assets/examples/obsidian-tourbillon-watch-macro/preview.jpg" width="520" alt="黑曜石陀飞轮腕表微距 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/2.mp4) · [查看完整英文提示词与拆解](cases/obsidian-tourbillon-watch-macro/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_obsidian-tourbillon-watch-macro&utm_term=zh-CN#obsidian-tourbillon-watch-macro)

### FPV 瀑布峡谷俯冲

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

第一视角穿越翡翠色峡谷，贴近激流并冲过彩虹水雾。

<a href="https://seedance3.cc/seedance-prompts#fpv-waterfall-canyon-dive"><img src="assets/examples/fpv-waterfall-canyon-dive/preview.jpg" width="520" alt="FPV 瀑布峡谷俯冲 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/3.mp4) · [查看完整英文提示词与拆解](cases/fpv-waterfall-canyon-dive/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_fpv-waterfall-canyon-dive&utm_term=zh-CN#fpv-waterfall-canyon-dive)

### 柯基主厨制作焦糖布蕾

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

戴厨师帽的柯基用喷枪炙烤布蕾，暖光映出糖壳与火花。

<a href="https://seedance3.cc/seedance-prompts#michelin-corgi-creme-brulee-chef"><img src="assets/examples/michelin-corgi-creme-brulee-chef/preview.jpg" width="520" alt="柯基主厨制作焦糖布蕾 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/4.mp4) · [查看完整英文提示词与拆解](cases/michelin-corgi-creme-brulee-chef/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_michelin-corgi-creme-brulee-chef&utm_term=zh-CN#michelin-corgi-creme-brulee-chef)

### 竹林雨滴定格

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

武者挥开折扇，月光竹林中的雨滴短暂停驻后飞散。

<a href="https://seedance3.cc/seedance-prompts#bamboo-forest-raindrop-freeze"><img src="assets/examples/bamboo-forest-raindrop-freeze/preview.jpg" width="520" alt="竹林雨滴定格 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/5.mp4) · [查看完整英文提示词与拆解](cases/bamboo-forest-raindrop-freeze/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_bamboo-forest-raindrop-freeze&utm_term=zh-CN#bamboo-forest-raindrop-freeze)

### 从书页升起的哥特城堡

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

烛光图书馆中，微型城堡从摊开的古书页面立体展开。

<a href="https://seedance3.cc/seedance-prompts#living-popup-gothic-castle-book"><img src="assets/examples/living-popup-gothic-castle-book/preview.jpg" width="520" alt="从书页升起的哥特城堡 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/6.mp4) · [查看完整英文提示词与拆解](cases/living-popup-gothic-castle-book/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_living-popup-gothic-castle-book&utm_term=zh-CN#living-popup-gothic-castle-book)

### 香槟杯中的微型潜水员

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

黄铜潜水员在金色气泡间缓缓下潜，玻璃折射映出奢华光泽。

<a href="https://seedance3.cc/seedance-prompts#miniature-diver-champagne-flute"><img src="assets/examples/miniature-diver-champagne-flute/preview.jpg" width="520" alt="香槟杯中的微型潜水员 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/7.mp4) · [查看完整英文提示词与拆解](cases/miniature-diver-champagne-flute/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_miniature-diver-champagne-flute&utm_term=zh-CN#miniature-diver-champagne-flute)

### 赛博夜市拉面机器人

**TEXT · 4s · 720p · 16:9 · Seedance 2.6 Flash · 静音（样片无音轨）**

霓虹雨夜摊位上，服务机器人递出拉面并说出俏皮英文短句。

<a href="https://seedance3.cc/seedance-prompts#cyberpunk-night-market-ramen-robot"><img src="assets/examples/cyberpunk-night-market-ramen-robot/preview.jpg" width="520" alt="赛博夜市拉面机器人 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/8.mp4) · [查看完整英文提示词与拆解](cases/cyberpunk-night-market-ramen-robot/README.md) · [去 Seedance3.cc 免费一键试跑 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_cyberpunk-night-market-ramen-robot&utm_term=zh-CN#cyberpunk-night-market-ramen-robot)

## 社区视频案例

### 鲸鱼画册奇旅 · Into the Whale Sketchbook

**转场 · 30s · 16:9 · Seedance** · 作者`@AIwithWania`

潜入画中的海洋，再回到摊开的书页。

<a href="https://seedance3.cc/seedance-prompts#into-the-whale-sketchbook"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/59.webp" width="520" alt="鲸鱼画册奇旅 · Into the Whale Sketchbook 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full59.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_into-the-whale-sketchbook&utm_term=zh-CN#into-the-whale-sketchbook)

### 屋顶上的白龙 · White Dragon on the Rooftops

**电影感 · 10s · Seedance 2.5** · 作者`@RayZhuAIGC`

用屋瓦和白衣人衬托巨龙的体量。

<a href="https://seedance3.cc/seedance-prompts#white-dragon-on-the-rooftops"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/0.webp" width="520" alt="屋顶上的白龙 · White Dragon on the Rooftops 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full0.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_white-dragon-on-the-rooftops&utm_term=zh-CN#white-dragon-on-the-rooftops)

### 黑金香水 · Black and Gold Perfume

**产品广告 · 8s · 9:16 · Seedance 2.0** · 作者`@AIwithRubii`

一道光沿瓶身滑过金色字样。

<a href="https://seedance3.cc/seedance-prompts#black-and-gold-perfume"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/27.webp" width="520" alt="黑金香水 · Black and Gold Perfume 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full27.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_black-and-gold-perfume&utm_term=zh-CN#black-and-gold-perfume)

### 罗马一日 · One Day in Rome

**社交短片 · 30s · 16:9 · Seedance 2.5** · 作者`@codewithhajra`

用日常片段串起一篇私人旅行日记。

<a href="https://seedance3.cc/seedance-prompts#one-day-in-rome"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/53.webp" width="520" alt="罗马一日 · One Day in Rome 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full53.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_one-day-in-rome&utm_term=zh-CN#one-day-in-rome)

### 纸鹤飞越江南 · Paper Crane Over Jiangnan

**动画 · 12s · Seedance 2.5 Flash** · 作者`@Andy4aicreate`

一抹红衣引导视线穿过层层象牙白纸景。

<a href="https://seedance3.cc/seedance-prompts#paper-crane-over-jiangnan"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/1.webp" width="520" alt="纸鹤飞越江南 · Paper Crane Over Jiangnan 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full1.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_paper-crane-over-jiangnan&utm_term=zh-CN#paper-crane-over-jiangnan)

### 烈火与闪电 · Fire vs. Lightning

**动作 · 45s · 16:9 · Seedance 2.5** · 作者`@AyeshaEvie`

镜头追随两名斗士穿过雨中的石庭。

<a href="https://seedance3.cc/seedance-prompts#fire-vs-lightning"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/39.webp" width="520" alt="烈火与闪电 · Fire vs. Lightning 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full39.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_fire-vs-lightning&utm_term=zh-CN#fire-vs-lightning)

### 獾与评论家 · The Badger and the Critic

**对白 · 12s · 9:16 · Seedance 2.5 Flash** · 作者`@Alyssa4aicreate`

让两个纸偶各有自己的声音和表情。

<a href="https://seedance3.cc/seedance-prompts#the-badger-and-the-critic"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/44.webp" width="520" alt="獾与评论家 · The Badger and the Critic 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full44.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-badger-and-the-critic&utm_term=zh-CN#the-badger-and-the-critic)

### 林间微光 · A Light in the Forest

**电影感 · 23s · 9:16 · Seedance 2.6** · 作者`@JackAI62`

跟随女孩走入树林，点点微光牵引着她的目光。

<a href="https://seedance3.cc/seedance-prompts#a-light-in-the-forest"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/29.webp" width="520" alt="林间微光 · A Light in the Forest 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full29.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-light-in-the-forest&utm_term=zh-CN#a-light-in-the-forest)

### 金甲现身 · Golden Armor Reveal

**转场 · 15s · 16:9 · Seedance 2.0** · 作者`@draavenai`

未来战甲在战场上逐片包裹战士的身体。

<a href="https://seedance3.cc/seedance-prompts#golden-armor-reveal"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/56.webp" width="520" alt="金甲现身 · Golden Armor Reveal 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full56.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_golden-armor-reveal&utm_term=zh-CN#golden-armor-reveal)

### 海边上学日记 · Seaside School Diary

**社交短片 · 31s · 16:9 · Seedance 2.5** · 作者`@ItsAnayaNoor`

清晨从家出发，搭上沿海列车。

<a href="https://seedance3.cc/seedance-prompts#seaside-school-diary"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/50.webp" width="520" alt="海边上学日记 · Seaside School Diary 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full50.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_seaside-school-diary&utm_term=zh-CN#seaside-school-diary)

### 小小画家 · The Tiny Artist

**动画 · 30s · 16:9 · Seedance 2.6** · 作者`@AIwithSynthia`

画笔和纸张变成巨大的游乐场。

<a href="https://seedance3.cc/seedance-prompts#the-tiny-artist"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/38.webp" width="520" alt="小小画家 · The Tiny Artist 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full38.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-tiny-artist&utm_term=zh-CN#the-tiny-artist)

### 从金鱼到雨幕 · From Goldfish to Rainfall

**转场 · 12s · Seedance 2.6** · 作者`@imMivra`

水位渐涨，镜头从鱼缸转到雨中的屋顶。

<a href="https://seedance3.cc/seedance-prompts#from-goldfish-to-rainfall"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/2.webp" width="520" alt="从金鱼到雨幕 · From Goldfish to Rainfall 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full2.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_from-goldfish-to-rainfall&utm_term=zh-CN#from-goldfish-to-rainfall)

### 樱桃身体磨砂膏 · Cherry Body Polish

**产品广告 · 15s · 9:16 · Seedance 2.0** · 作者`@AIwithRubii`

飞溅的果汁衬出磨砂膏绵密的质地。

<a href="https://seedance3.cc/seedance-prompts#cherry-body-polish"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/23.webp" width="520" alt="樱桃身体磨砂膏 · Cherry Body Polish 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full23.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_cherry-body-polish&utm_term=zh-CN#cherry-body-polish)

### 走廊回声 · Echoes in the Hallway

**电影感 · 48s · 16:9 · Seedance 2.5** · 作者`@AiwithTabish`

镜头在男孩的校园记忆与当下之间切换。

<a href="https://seedance3.cc/seedance-prompts#echoes-in-the-hallway"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/34.webp" width="520" alt="走廊回声 · Echoes in the Hallway 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full34.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_echoes-in-the-hallway&utm_term=zh-CN#echoes-in-the-hallway)

### 从睫毛膏到液态银 · Mascara to Liquid Silver

**转场 · 19s · 9:16 · Seedance 2.0** · 作者`@AiwithZelia`

镜前的日常化妆变成金属质感的人像。

<a href="https://seedance3.cc/seedance-prompts#mascara-to-liquid-silver"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/57.webp" width="520" alt="从睫毛膏到液态银 · Mascara to Liquid Silver 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full57.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_mascara-to-liquid-silver&utm_term=zh-CN#mascara-to-liquid-silver)

### 雪橇第一视角 · Alpine Sled POV

**动作 · 25s · Seedance 2.5** · 作者`@TheMidCrown`

红手套映入眼帘，雪橇沿缆车和山村一路滑下。

<a href="https://seedance3.cc/seedance-prompts#alpine-sled-pov"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/3.webp" width="520" alt="雪橇第一视角 · Alpine Sled POV 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full3.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_alpine-sled-pov&utm_term=zh-CN#alpine-sled-pov)

### 升降桌开箱 · Standing Desk Unboxing

**社交短片 · 15s · 9:16 · Seedance 2.5** · 作者`@abs_crea8or`

用第一视角把组装过程拍成短评。

<a href="https://seedance3.cc/seedance-prompts#standing-desk-unboxing"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/51.webp" width="520" alt="升降桌开箱 · Standing Desk Unboxing 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full51.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_standing-desk-unboxing&utm_term=zh-CN#standing-desk-unboxing)

### 雪封村庄 · Snowbound Village

**动画 · 45s · 16:9 · Seedance 2.6** · 作者`@aiwithleo1`

毛茸茸的主角为冷色雪景添上暖意。

<a href="https://seedance3.cc/seedance-prompts#snowbound-village"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/35.webp" width="520" alt="雪封村庄 · Snowbound Village 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full35.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_snowbound-village&utm_term=zh-CN#snowbound-village)

### 江上午夜 · Midnight on the River

**电影感 · 38s · 16:9 · Seedance 2.5** · 作者`@ist_Elinaa`

固定城市天际线，记录倒数和烟花绽放。

<a href="https://seedance3.cc/seedance-prompts#midnight-on-the-river"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/28.webp" width="520" alt="江上午夜 · Midnight on the River 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full28.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_midnight-on-the-river&utm_term=zh-CN#midnight-on-the-river)

### 水彩狐狸 · A Fox in Watercolor

**动画 · 30s · Seedance 2.5** · 作者`@MissDelulu9`

水彩在纸面晕开，狐狸随色彩的流动穿过画面。

<a href="https://seedance3.cc/seedance-prompts#a-fox-in-watercolor"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/4.webp" width="520" alt="水彩狐狸 · A Fox in Watercolor 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full4.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-fox-in-watercolor&utm_term=zh-CN#a-fox-in-watercolor)

### 直升机送披萨 · Helicopter Pizza Delivery

**对白 · 30s · 16:9 · Seedance 2.6** · 作者`@ChillaiKalan__`

旋翼飞转，两人在门口展开对话。

<a href="https://seedance3.cc/seedance-prompts#helicopter-pizza-delivery"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/45.webp" width="520" alt="直升机送披萨 · Helicopter Pizza Delivery 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full45.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_helicopter-pizza-delivery&utm_term=zh-CN#helicopter-pizza-delivery)

### 白色无线耳机 · Wireless Earbuds in White

**产品广告 · 15s · 16:9 · Seedance 2.6** · 作者`@ZaraIrahh`

从柔光下的产品切到佩戴特写。

<a href="https://seedance3.cc/seedance-prompts#wireless-earbuds-in-white"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/22.webp" width="520" alt="白色无线耳机 · Wireless Earbuds in White 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full22.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_wireless-earbuds-in-white&utm_term=zh-CN#wireless-earbuds-in-white)

### 雨中背水一战 · Last Stand in the Rain

**动作 · 30s · Seedance 2.6** · 作者`@AiwithTabish`

猩红披风让孤身迎战的战士从机械大军中脱颖而出。

<a href="https://seedance3.cc/seedance-prompts#last-stand-in-the-rain"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/5.webp" width="520" alt="雨中背水一战 · Last Stand in the Rain 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full5.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_last-stand-in-the-rain&utm_term=zh-CN#last-stand-in-the-rain)

### 一城一桌 · A Table in Every City

**转场 · 25s · 16:9 · Seedance 2.6** · 作者`@Goodmanprotocol`

用无缝转场让同一位食客穿梭于各座城市。

<a href="https://seedance3.cc/seedance-prompts#a-table-in-every-city"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/58.webp" width="520" alt="一城一桌 · A Table in Every City 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full58.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-table-in-every-city&utm_term=zh-CN#a-table-in-every-city)

### 摩托腾空 · Motorcycle to Midair

**动作 · 30s · 16:9 · Seedance 2.6** · 作者`@AIwithkhan`

镜头跟随骑手高速起跳，飞向飞机。

<a href="https://seedance3.cc/seedance-prompts#motorcycle-to-midair"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/40.webp" width="520" alt="摩托腾空 · Motorcycle to Midair 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full40.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_motorcycle-to-midair&utm_term=zh-CN#motorcycle-to-midair)

### 窗边护肤 · Window Light Skincare

**社交短片 · 30s · 16:9 · Seedance 2.6** · 作者`@doctorwasif`

在窗边用手持镜头安静地展示产品。

<a href="https://seedance3.cc/seedance-prompts#window-light-skincare"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/52.webp" width="520" alt="窗边护肤 · Window Light Skincare 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full52.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_window-light-skincare&utm_term=zh-CN#window-light-skincare)

### 针织冬礼 · A Knitted Winter Gift

**动画 · 12s · Seedance 2.5 Flash** · 作者`@Alyssa4aicreate`

一根黄色毛线从温暖的小屋延伸到雪地。

<a href="https://seedance3.cc/seedance-prompts#a-knitted-winter-gift"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/6.webp" width="520" alt="针织冬礼 · A Knitted Winter Gift 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full6.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-knitted-winter-gift&utm_term=zh-CN#a-knitted-winter-gift)

### 冬日岸边人像 · Winter Shore Portrait

**电影感 · 31s · 16:9 · Seedance 2.5** · 作者`@ZyrenaNoor`

深色剪影与白雪覆盖的岸线形成对比。

<a href="https://seedance3.cc/seedance-prompts#winter-shore-portrait"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/31.webp" width="520" alt="冬日岸边人像 · Winter Shore Portrait 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full31.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_winter-shore-portrait&utm_term=zh-CN#winter-shore-portrait)

### 水果饼干转盘 · Fruit Cookie Carousel

**产品广告 · 18s · 16:9 · Seedance 2.5** · 作者`@Goodmanprotocol`

旋转的几何图案中，每块饼干都配上对应的水果。

<a href="https://seedance3.cc/seedance-prompts#fruit-cookie-carousel"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/24.webp" width="520" alt="水果饼干转盘 · Fruit Cookie Carousel 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full24.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_fruit-cookie-carousel&utm_term=zh-CN#fruit-cookie-carousel)

### 梦中早餐 · Breakfast in a Dream

**对白 · 22s · 9:16 · Seedance 2.5** · 作者`@Mavern_0x`

睡意朦胧的告白刚结束，镜头便切到床另一侧的反应。

<a href="https://seedance3.cc/seedance-prompts#breakfast-in-a-dream"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/46.webp" width="520" alt="梦中早餐 · Breakfast in a Dream 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full46.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_breakfast-in-a-dream&utm_term=zh-CN#breakfast-in-a-dream)

### 全家玩雪日 · A Family Snow Day

**动画 · 29s · 9:16 · Seedance 2.5** · 作者`@Zarnab_with_Ai`

用竖屏动画记录一家人的冬日出游。

<a href="https://seedance3.cc/seedance-prompts#a-family-snow-day"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/37.webp" width="520" alt="全家玩雪日 · A Family Snow Day 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full37.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-family-snow-day&utm_term=zh-CN#a-family-snow-day)

### 首尔之夏 · Summer in Seoul

**社交短片 · 30s · 16:9 · Seedance 2.5** · 作者`@SimplyAnnisa`

跟随旅人穿梭于咖啡馆和甜点店。

<a href="https://seedance3.cc/seedance-prompts#summer-in-seoul"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/54.webp" width="520" alt="首尔之夏 · Summer in Seoul 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full54.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_summer-in-seoul&utm_term=zh-CN#summer-in-seoul)

### MiniDV 里的第一次理发 · First Haircut on MiniDV

**电影感 · 30s · Seedance 2.5** · 作者`@doctorwasif`

透过理发店的镜子捕捉顾客看到新发型的反应。

<a href="https://seedance3.cc/seedance-prompts#first-haircut-on-minidv"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/7.webp" width="520" alt="MiniDV 里的第一次理发 · First Haircut on MiniDV 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full7.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_first-haircut-on-minidv&utm_term=zh-CN#first-haircut-on-minidv)

### 金龙剑 · The Golden Dragon Sword

**动作 · 30s · 16:9 · Seedance 2.5** · 作者`@AetherAi12`

以发光的剑刃为中心编排奇幻对决。

<a href="https://seedance3.cc/seedance-prompts#the-golden-dragon-sword"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/41.webp" width="520" alt="金龙剑 · The Golden Dragon Sword 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full41.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-golden-dragon-sword&utm_term=zh-CN#the-golden-dragon-sword)

### 从番茄到餐桌 · Tomato to Table

**产品广告 · 19s · 16:9 · Seedance 2.5** · 作者`@ItsEiraXa`

一抹鲜红从新鲜番茄延续到披萨切片。

<a href="https://seedance3.cc/seedance-prompts#tomato-to-table"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/26.webp" width="520" alt="从番茄到餐桌 · Tomato to Table 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full26.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_tomato-to-table&utm_term=zh-CN#tomato-to-table)

### 巨猫上学记 · Giant Cat on the School Run

**电影感 · 30s · 16:9 · Seedance 2.5** · 作者`@draavenai`

用熟悉的街景衬托猫咪的巨大身形。

<a href="https://seedance3.cc/seedance-prompts#giant-cat-on-the-school-run"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/30.webp" width="520" alt="巨猫上学记 · Giant Cat on the School Run 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full30.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_giant-cat-on-the-school-run&utm_term=zh-CN#giant-cat-on-the-school-run)

### 车库对峙 · The Garage Standoff

**对白 · 28s · 16:9 · Seedance 2.5** · 作者`@Ziha_ai`

一个反打镜头揭示局势逆转。

<a href="https://seedance3.cc/seedance-prompts#the-garage-standoff"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/47.webp" width="520" alt="车库对峙 · The Garage Standoff 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full47.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-garage-standoff&utm_term=zh-CN#the-garage-standoff)

### 淘气的奶锅 · The Mischievous Milk Pot

**动画 · 14s · Seedance 2.5** · 作者`@Zarnab_with_Ai`

紧张的奶锅等厨师一转身就扑了锅。

<a href="https://seedance3.cc/seedance-prompts#the-mischievous-milk-pot"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/8.webp" width="520" alt="淘气的奶锅 · The Mischievous Milk Pot 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full8.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-mischievous-milk-pot&utm_term=zh-CN#the-mischievous-milk-pot)

### 晨间保湿 · Morning Moisturizer Routine

**社交短片 · 25s · 16:9 · Seedance 2.6** · 作者`@Goodmanprotocol`

交替展示面霜罐特写和自然涂抹的动作。

<a href="https://seedance3.cc/seedance-prompts#morning-moisturizer-routine"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/55.webp" width="520" alt="晨间保湿 · Morning Moisturizer Routine 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full55.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_morning-moisturizer-routine&utm_term=zh-CN#morning-moisturizer-routine)

### 寒冰对熔岩 · Ice Against Lava

**动作 · 15s · 16:9 · Seedance 2.5** · 作者`@itsSaira_1`

每次冰封攻击都伴随熔岩迸发。

<a href="https://seedance3.cc/seedance-prompts#ice-against-lava"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/42.webp" width="520" alt="寒冰对熔岩 · Ice Against Lava 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full42.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_ice-against-lava&utm_term=zh-CN#ice-against-lava)

### 影院惊魂 · Horror at the Movies

**电影感 · 30s · 16:9 · Seedance 2.6** · 作者`@mehvishs25`

放映机的光束照出观众席中潜伏的身影。

<a href="https://seedance3.cc/seedance-prompts#horror-at-the-movies"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/33.webp" width="520" alt="影院惊魂 · Horror at the Movies 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full33.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_horror-at-the-movies&utm_term=zh-CN#horror-at-the-movies)

### 黄昏的草莓蛋糕 · Strawberry Cake at Dusk

**动画 · 28s · 9:16 · Seedance 2.5** · 作者`@Zarnab_with_Ai`

天台晚餐中，两人在烛光下分享甜点。

<a href="https://seedance3.cc/seedance-prompts#strawberry-cake-at-dusk"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/36.webp" width="520" alt="黄昏的草莓蛋糕 · Strawberry Cake at Dusk 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full36.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_strawberry-cake-at-dusk&utm_term=zh-CN#strawberry-cake-at-dusk)

### 酒馆里的最后警告 · Last Warning at the Saloon

**对白 · 30s · 1:1 · Seedance 2.5** · 作者`@Romi2656`

西部片对白响起前，留一段紧张的沉默。

<a href="https://seedance3.cc/seedance-prompts#last-warning-at-the-saloon"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/48.webp" width="520" alt="酒馆里的最后警告 · Last Warning at the Saloon 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full48.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_last-warning-at-the-saloon&utm_term=zh-CN#last-warning-at-the-saloon)

### 水豚走出画纸 · A Capybara Steps Off the Page

**转场 · 30s · Seedance 2.5** · 作者`@mehvishs25`

画中的水豚踏上桌面，逐渐有了重量和真实的质感。

<a href="https://seedance3.cc/seedance-prompts#a-capybara-steps-off-the-page"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/9.webp" width="520" alt="水豚走出画纸 · A Capybara Steps Off the Page 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full9.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_a-capybara-steps-off-the-page&utm_term=zh-CN#a-capybara-steps-off-the-page)

### 迷你造型师 · Tiny Stylists at Work

**产品广告 · 13s · 16:9 · Seedance 2.5** · 作者`@Just_sharon7`

微缩造型团队为花园里的客人调整高跟鞋。

<a href="https://seedance3.cc/seedance-prompts#tiny-stylists-at-work"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/25.webp" width="520" alt="迷你造型师 · Tiny Stylists at Work 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full25.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_tiny-stylists-at-work&utm_term=zh-CN#tiny-stylists-at-work)

### 滑雪场追逐 · Ski Resort Chase

**动作 · 25s · 16:9 · Seedance 2.5** · 作者`@Hassanlaurent`

从缆车出发，在白雪覆盖的山间度假村疾驰。

<a href="https://seedance3.cc/seedance-prompts#ski-resort-chase"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/43.webp" width="520" alt="滑雪场追逐 · Ski Resort Chase 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full43.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_ski-resort-chase&utm_term=zh-CN#ski-resort-chase)

### 死神做意面 · The Reaper Makes Pasta

**电影感 · 45s · 9:16 · Seedance 2.5** · 作者`@MalikAi883`

让熟悉的死神走进厨房，忙着做意面。

<a href="https://seedance3.cc/seedance-prompts#the-reaper-makes-pasta"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/32.webp" width="520" alt="死神做意面 · The Reaper Makes Pasta 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full32.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_the-reaper-makes-pasta&utm_term=zh-CN#the-reaper-makes-pasta)

### 天台约会之夜 · Rooftop Date Night

**对白 · 30s · 16:9 · Seedance 2.6** · 作者`@AIwithSynthia`

以城市灯火为背景，在两位说话者之间切换镜头。

<a href="https://seedance3.cc/seedance-prompts#rooftop-date-night"><img src="https://media.seedance3.cc/prompts/v8-1e5ec56e/preview-hd/49.webp" width="520" alt="天台约会之夜 · Rooftop Date Night 预览封面"></a>

[▶ 观看 MP4](https://media.seedance3.cc/prompts/v8-1e5ec56e/full49.mp4) · [在 Seedance3.cc 试用此提示词 →](https://seedance3.cc/seedance-prompts?utm_source=github&utm_medium=repo&utm_campaign=awesome_seedance_prompts&utm_content=case_rooftop-date-night&utm_term=zh-CN#rooftop-date-night)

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
