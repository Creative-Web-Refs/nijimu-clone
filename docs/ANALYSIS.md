# Nijimu 的留白、渗色与记忆

更深入的留白、材料响应与风格比较见 [Nijimu 如何让回忆显现](AESTHETICS.md)。

## 东方美学如何进入交互

Echo Zhou 在项目分享中提到，她和朋友花了约半年做 Nijimu，并为它拍摄短片。次日她把自己的创作方向说得更明确：将东方美学带入数字体验，在留白与张力之间唤起细腻感受。这两条是同一串项目分享。她后来发布的深秋短片使用了「愛與遺憾」的说法，帖文正文未标项目名，因此可作为同期创作语境。 [项目与短片原帖](https://x.com/_echozhou/status/2125555470303949225) · [东方美学续帖](https://x.com/_echozhou/status/2125771360597315730) · [公开帖文存档](https://offmedian.com/kol/_echozhou) · [深秋短片帖](https://x.com/_echozhou/status/2127684780687004012)

首页的空白有时序。纸面先出现团块，随后生长出潮线、注脚和入口。进入展柜时，文字与记忆注脚分段退场，部分色斑走到各自的玻璃器皿位置，沿轮廓从底向上填入。观察这种变化时，白纸和文字间距让动作的前后关系变得可见。风格上的「留白」也来自等待时间。

黑白感来自界面的大面积浅灰和低对比度深灰文字。首页纸面从 `#f4f5f5` 过渡到 `#ecebeb`，展柜底色为 `#edecec`。色彩集中在局部的灰紫、雾蓝、浅褐和旧玫瑰色，以及器皿脚部的色痕。黑白墨色是观看时的整体印象，逐帧仍能分辨色相变化。原版暗处带暖灰，光区也有冷暖偏移。 [桌面首页](media/desktop-home.webp) · [回忆展柜](media/desktop-gallery.webp) · [手机中文首页](media/mobile-home.webp)

梦幻感来自材料与时间的组合。标题在墨迹铺开一段时间后出现，漂浮注脚先于稳定的物体。鼠标划过会推开颜料，留下会回填的空白。胶片被包在玻璃内部，被器皿的表面重新折射。用户通过距离、颜色与折皱改变物体，重读同一段回忆会有新的观看角度。Echo 在团队之外也写过关于余像、间隔和情绪的设计思考。 [Poetic Interaction Lab](https://www.poetic-interaction.com/)

团队在 Core77 的参赛说明里把作品放在「记得」与「慢慢放下」之间，沿用 Richard Shusterman 的身体美学，将手势作为表达感受的输入。参赛原型包含手选文字的阶段。当前线上提交应按实际交互理解：录入与读稿后进入选片、下潜、塑形、节律、距离、染色与命名。保存使用浏览器标签页的 `sessionStorage`，还可以导出图卡。 [Core77 团队说明与署名](https://designawards.core77.com/speculative-design/143407/nijimu-to-seep-into)

## 实现和证据

采用 [Mavix237/nijimu 固定提交](https://github.com/Mavix237/nijimu/tree/a64ef29108e26a5be8a94c067de6974131f15acc)，使用该提交的 pnpm 锁文件重建 Vite 产物。部署适配前的入口 JS、CSS 与首页、展柜 HTML 均与生产响应逐字节一致。适配只改动两处素材地址，详见镜像证据。 `SOURCE`

| 模块 | 实现 | 证据 |
| --- | --- | --- |
| 水彩场 | `WatercolorField.tsx` 用 WebGL2 浮点渲染目标存速度和颜料。鼠标注入笔触后，推进速度场，计算涡度和压力，再搬运颜料并与目标颜色混合。纸纹、色素沉积、潮线在合成阶段呈现。没有浮点渲染目标时可走直接绘制分支。 | `SOURCE` [水彩组件](../lab/effects/watercolor/original/components/WatercolorField.tsx) |
| 墨迹过渡 | `LandingPage.tsx`、`BlobScene.tsx` 与展柜共享 `INK_ENTRY` 时钟。器皿剪影送入蒙版图集，晕染跟随座位和轮廓。完整时序约 8.125 秒，减少动态效果时约 700 毫秒。 [聚墨帧](media/ink-transition.webp) | `SOURCE` [时序实现](https://github.com/Mavix237/nijimu/blob/a64ef29108e26a5be8a94c067de6974131f15acc/src/app/lib/landingTransition.ts) |
| 玻璃、胶片与水 | Gielis 超公式生成器皿几何。胶片有独立的内层网格和材质。玻璃着色器取后方渲染层，地面另渲染淡出的反射。水面在长按、点击或沉入时更新波形。 | `SOURCE` [器皿实现](https://github.com/Mavix237/nijimu/blob/a64ef29108e26a5be8a94c067de6974131f15acc/src/app/lab/VesselPreview.tsx) |
| 手势与字体 | MediaPipe WASM 和手部模型来自站内资源。指针输入有原版手动路径。Rowan 用于拉丁正文，GenRyuMin2 TW 用于东亚文字，Switzer 用于控件，Exposure Trial 用于录音和文稿。 | `SOURCE` [手势追踪](https://github.com/Mavix237/nijimu/blob/a64ef29108e26a5be8a94c067de6974131f15acc/src/app/hooks/useHandTracking.ts) |
| 东方美学解读 | 纸面显影、留白、灰阶和器皿内胶片共同延长观看时间。关于其文化语境的判断来自作者分享与画面观察。 | `PARTIAL` |

## 水彩实验与迁移

`/__lab/replay/watercolor.html` 加载原版镜像，可以重放首页至展柜的完整过渡。 `/__lab/effects/watercolor/` 独立挂载原版 `WatercolorField`、时序和调色模块，以六个固定布点作为实验输入。默认沿用原版水彩数值。布点、预设和演示壳是实验设计。 [水彩实验画面](media/watercolor-lab.webp)

| Preset | 主要参数 | 观察重点 |
| --- | --- | --- |
| 原版参数 | `brushPx=38`、`curl=0`、`relaxS=1.6`、`dyeLong=272` | 原版笔触宽度、回流与潮线 |
| 黑白墨迹 | `saturation=0`、`edgeDark=.31`、`grain=2.8` | 去色后的颜料密度和纸纹 |
| 潮水 | `curl=22`、`brushPx=66`、`relaxS=3.2` | 较宽的扰动和持续涡旋 |
| 残影 | `fieldOpacity=.59`、`softness=2.2`、`gaps=.72` | 淡色薄边和露出的纸面 |

迁移时，把 [实验入口](../lab/effects/watercolor/field.tsx) 和 `original/` 中的渲染组件与参数移入 React 宿主。为每块颜料提供一个定位元素与一组颜色、浓度、种子和透明度，将其 DOM ref 传给渲染器。容器随画布一起缩放，等待 `onReady` 决定显示 WebGL 还是静态色斑。组件卸载时回收动画循环与绘制资源。切换方案后移动指针即可观察改变。

## 素材与署名

作品由 Nicole Wei、Echo Zhou、Mavis Zhang 和 Yokis Bai 创作。上游鸣谢同时列出 shadcn/ui 和 Unsplash。复刻保留原版器皿内的照片和音轨。列表视图的环境光来自 Greg Zaal 的 Potsdamer Platz HDRI，经 drei-assets 的固定版本加载。 [上游鸣谢](https://github.com/Mavix237/nijimu/blob/a64ef29108e26a5be8a94c067de6974131f15acc/ATTRIBUTIONS.md) · [Poly Haven 素材页](https://polyhaven.com/a/potsdamer_platz)

## 部署差异与验收边界

- Pages 提供 SPA 深层路径回退和同源 `/api/*`。保留了静态 `/memory` 的独立头信息和原版文案。GitHub Pages 的 `404.html` 跳转页由 Pages 的托管规则取代。
- 原站的三个模型调用需要项目自己的密钥。局部接口的请求校验和缺少密钥时的响应可在本地验证。对同一段录音的模型输出受供应商和模型版本影响。
- 访客回忆的标签页会话存储及 PNG 导出与跨设备二维码是三条不同路径。分享接口在本地完成图片写入与逐字节读回，生产环境用私有 Workers KV 自动过期。跨地区扫码读取可能有短暂传播延迟。
- 背景音乐与列表视图依赖的 HDR 环境光均采用同源的原始文件。手部模型首选站内的 gzip 文件。没有 DecompressionStream 的浏览器走 Google 模型地址。Chrome 截图的水彩、波面和玻璃会随时钟、输入、GPU 及设备档变化。
