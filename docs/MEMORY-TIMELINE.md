# 回忆展柜与时间线

五段回忆沿一条有景深的展线排列。每段回忆的轮廓、器壁厚度和显影色各不相同。两版共用故事、年份和时间线，换风格时保留当前回忆。示例年份用于搭建展线。 [卡通版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cartoon&memory=rain) · [赛博朋克版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cyber&memory=rain)

| 版本 | 影像与器形 | 空间 |
| --- | --- | --- |
| 卡通 | 五张原片重绘为粉彩水粉插画。晕开的颜色延伸进磨砂器壁，边缘透出与画面同色的浅釉。 | 灰粉和米白漫射光。像从一本旧的动画绘本里捡回一幕。 |
| 赛博朋克 | 原片经青蓝、琥珀或紫罗兰调色，光落在弧面棱线与细微扫描纹上。暗部提亮后仍可辨认雨痕和人物轮廓。 | 低照度的深蓝背景。像在夜里重新调出一段影像。 |

![卡通回忆展柜](media/timeline-cartoon.webp)

![赛博朋克回忆展柜](media/timeline-cyber.webp)

## 入场与换景

原站进入展柜时，色斑先聚到固定位置，再沿器皿的轮廓从底部向上填入。Lab 沿用轮廓先到、影像随后显出的次序。卡通版的器物从雾里浮近，水粉影像沿曲面晕开。赛博朋克版的器物由深处推进，细光扫过后露出照片。焦点优先落在当前回忆上，旁边几件稍后归位。 [原版的聚墨过渡](ANALYSIS.md)

首次入场约 0.8 秒。互切风格时，旧器物先退入景深，环境光连续换色，新器物在原来的时间点重新显影。拖动与时间线在入场期间可用，系统开启减少动态效果时直接呈现画面。

## 实现

Three.js 从五组母线塑造出独立器形。卡通版使用圆润曲线和错位褶皱，赛博朋克版把母线拉直成切面。片元着色器根据曲面位置和视角采样照片，可见的画面顺着器壁偏移，在边缘和器底过渡为釉色。前后表面的透明度、高光和收口由同一个几何体计算。合成时读取深度纹理，使前后景的模糊程度随器物位置连续变化。 [器形与曲面投影](../lab/effects/memory-timeline/vessel.js) · [展柜与景深渲染](../lab/effects/memory-timeline/scene.js)

鼠标和触屏的横向位移直接更新展线的连续位置。松手时根据最近约百毫秒的速度判断落点，再以阻尼弹簧减速归位。切换时间点、点击相邻器物或使用方向键与 Home、End 都能跳至对应回忆。横向触控板受同样的位置和减速逻辑控制。启用减少动态效果时会直接切换。浏览器缺少 WebGL 时可通过时间线查看静态影像。 [时间线与分享状态](../lab/effects/memory-timeline/timeline.js)

## 五张卡通影像

使用 ImageGen 对每张参考照片分别重绘。页面使用压缩后的 WebP。赛博朋克版沿用同一组参考照片，在曲面上实时显影。 [卡通图集](../lab/effects/memory-timeline/art/) · [原片来源](MEMORY-PHOTOS.md)

每次生成提交同一段开头和结尾，并在中间加入与参考照片匹配的要求。

**共同开头**

> Edit the reference photograph into one horizontal 3:2 editorial cartoon illustration, a hand-painted gouache and dry colored-pencil still from a poetic animated storybook. It will be printed on a translucent curved inner surface inside frosted sculptural glass. Preserve the moment and silhouettes, gently simplify the scene into broad continuous shapes, soft chalk texture, soft shadows and some strong recognizable middle tones. Quiet refined art book.

| 回忆 | 提示词中段 |
| --- | --- |
| 午后空屋 | Sunlit amber, warm cream and muted moss. Keep the old room, curtain, chair and enamel cup as readable large forms. |
| 散席之前 | Soft dusty rose, oatmeal and warm plum. Keep the three friends leaning together. Render them as hand-painted cartoon figures with minimal facial details and recognizable poses. |
| 车窗雨夜 | Muted slate lilac, soft teal and peach lamp reflections. Preserve the solitary umbrella and the smeared rain outside the bus window. Give the silhouette a clean storybook shape and the rain a soft veil. |
| 原站雪线 | Pale celadon, lavender gray, warm off-white and sparse deep navy marks. Keep the tiny climbers and the rope on the snow ridge. Use snowy negative space. |
| 雾里堤岸 | Pale sage, oyster white and a faint apricot note. Keep the diagonal seawall, sparse rusty safety rail and large blank expanse of fog. |

**共同结尾**

> Fill the whole frame edge to edge. No glass object, card, page border, text, characters beyond the original, white frame or watermark.
