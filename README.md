# Nijimu 滲む

Nijimu 是 Nicole Wei、Echo Zhou、Mavis Zhang 和 Yokis Bai 创作的互动记忆雕塑。这个项目复刻站点，保留首页水彩、3D 回忆展柜、水面录音与下潜塑形，并收录独立的水彩实验和中文研究。

- [生产站点](https://nijimu-clone.pages.dev/)
- [回忆展柜与时间线 · 卡通版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cartoon&memory=rain) · [赛博朋克版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cyber&memory=rain)
- [照片与材质实验](https://nijimu-clone.pages.dev/__lab/effects/memory-materials/?photo=rain&view=compare)
- [生成照片与观察](docs/MEMORY-PHOTOS.md) · [展柜与时间线实现](docs/MEMORY-TIMELINE.md)
- [在线水彩实验](https://nijimu-clone.pages.dev/__lab/effects/watercolor/)
- [原站](https://www.nijimu.space/)
- [私有 GitHub 仓库](https://github.com/Creative-Web-Refs/nijimu-clone)
- [留白、材料与风格研究](docs/AESTHETICS.md)
- [原版镜像与实现分析](docs/ANALYSIS.md)
- [验收与发布记录](docs/evidence/)

<!-- yah-catalog:start -->
## 检索摘要

`threejs` · `webgl2` · `interactive-3d` · `fluid-simulation` · `east-asian-aesthetics` · `watercolor` · `memory` · `interactive-art`

完整 tags、facets 与关键词见 [`clone.config.json`](./clone.config.json)。
<!-- yah-catalog:end -->

## 本地运行

```sh
npm ci
npm run dev
```

首页为 `http://127.0.0.1:4173/`，复刻的回忆展柜为 `/memory`。Lab 的双风格展柜在 `/__lab/effects/memory-timeline/`，可横向拖动器物或点选年份。独立水彩实验在 `/__lab/effects/watercolor/`。相机和麦克风需要浏览器授权。用 `npm run build:deploy` 生成 Cloudflare Pages 上传目录。

部署包的前端来自上游锁定提交。语音转录与回忆形态分析读取 `OPENAI_API_KEY`，文稿润色读取 `ANTHROPIC_API_KEY`。本地扫码分享图存在进程内，生产端以 Pages 的 `MEMORY_CARDS` KV 绑定提供一天有效的私有图卡链接。背景音乐和 3D 预览的环境光素材使用原文件在同源托管。当前生产环境未配置模型密钥。内置示例可以用于选片、塑形和保存。

![桌面首页](docs/media/desktop-home.webp)
![3D 回忆展柜](docs/media/desktop-gallery.webp)
![手机中文首页](docs/media/mobile-home.webp)
