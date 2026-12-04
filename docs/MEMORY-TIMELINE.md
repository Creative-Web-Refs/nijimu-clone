# 回忆展柜与时间线

五段回忆沿一条有景深的展线排列。每段回忆的轮廓、器壁厚度和显影色各不相同。两版共用故事、年份和时间线，换风格时保留当前回忆。示例年份用于搭建展线。 [卡通版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cartoon&memory=rain) · [赛博朋克版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cyber&memory=rain)

| 版本 | 影像与器形 | 空间 |
| --- | --- | --- |
| 卡通 | 五张赛璐璐动画分镜分别收在搪瓷杯、野餐篮、弯柄伞、登山背包和救生圈里。杯耳、伞柄、背包扣和缆绳构成各自的剪影，插画填进对应的开口。 | 奶油色布景衬出明黄雨衣、莓红餐桌和薄荷海岸。 |
| 赛博朋克 | 原片由闪动的 0/1 光点和像素块解码成像。青蓝、琥珀、紫罗兰等各色光沿晶体棱边溢出。暗部提亮后仍可辨认雨痕和人物轮廓。 | 低照度的深蓝背景托住每颗晶体独立的光晕。 |

![卡通回忆展柜](media/timeline-cartoon.webp)

![赛博朋克回忆展柜](media/timeline-cyber.webp)

## 入场与换景

原站进入展柜时，色斑先聚到固定位置，再沿器皿的轮廓从底部向上填入。Lab 沿用轮廓先到、影像随后显出的次序。卡通版的小道具向前浮起，插画在各自的开口里从下往上展开。赛博朋克版的晶体从深处推进，内部码流先亮，照片从分散的像素块逐渐还原。选择新时间点时，移到焦点的晶体会再解码一次。 [原版的聚墨过渡](ANALYSIS.md)

卡通版首次入场约 0.8 秒，赛博版约 1 秒。赛博版先让当前回忆的晶体亮起并开始解码，再从近到远交替带出两侧晶体。互切风格时，旧器物先退入景深，环境光连续换色，新器物在原来的时间点重新显影。拖动与时间线在入场期间可用，系统开启减少动态效果时直接呈现画面。

## 实现

卡通版在 Three.js 里用贝塞尔轮廓挤出杯身、篮身、伞面和背包。伞柄、蒸汽与缆绳由曲线生成，救生圈的彩色分段画在同一个圆环上。轮廓顶点焊接后统一计算描边偏移，插画与开口使用同一套曲线采样。卡通场景在高分屏上按更高像素密度渲染，使用最多 4 倍离屏多重采样。远近由实际位移、旋转和淡色区分，插画保持清晰。赛博朋克版继续以深度纹理合成光学景深。 [卡通容器模型](../lab/effects/memory-timeline/cartoon-shell.js) · [展柜合成与抗锯齿](../lab/effects/memory-timeline/scene.js)

赛博朋克版以器壁坐标划分像素格，每格依据位置得到独立的解码时间，采样也从格心过渡到完整照片。棱边、晶体底部和码流的发光信号绘制到四分之一尺寸的缓冲，再经横向和纵向模糊合成到画面，光晕会随晶体的颜色、距离和位置移动。 [像素解码与晶体材质](../lab/effects/memory-timeline/vessel.js) · [辉光合成](../lab/effects/memory-timeline/cyber-glow.js)

鼠标和触屏的横向位移直接更新展线的连续位置。松手时根据最近约百毫秒的速度判断落点，再以阻尼弹簧减速归位。切换时间点、点击相邻器物或使用方向键与 Home、End 都能跳至对应回忆。横向触控板受同样的位置和减速逻辑控制。启用减少动态效果时会直接切换。浏览器缺少 WebGL 时可通过时间线查看静态影像。 [时间线与分享状态](../lab/effects/memory-timeline/timeline.js)

## 五张卡通影像

使用 ImageGen 对每张参考照片分别重绘。页面使用压缩后的 WebP。赛博朋克版沿用同一组参考照片，在曲面上实时显影。 [卡通图集](../lab/effects/memory-timeline/art/) · [原片来源](MEMORY-PHOTOS.md)

每张图使用同一段赛璐璐画风提示词，随后补充与参考照片对应的构图要求。

**共同开头**

> Redraw this reference as a still from an ORIGINAL visibly cartoon 2D cel-animated short. Clean bold deep ink contours, broad saturated color fills, a single flat shadow shape where needed, rounded and slightly exaggerated silhouettes. It should read instantly as animation even at 180px. Use clear graphic perspective and full-bleed background color all the way to the edges. Square composition designed for a rounded viewing window. Keep the whole storytelling motif inside the central 72% of the image, with little detail at corners. Draw a genuinely different composition based on the source moment. Avoid photo texture, paint strokes, gradients, bloom, grain, picture frames, text, and logos.

| 回忆 | 提示词后段 |
| --- | --- |
| 午后空屋 | A sunlit small room. A strawberry-orange enamel teacup with steam on a honey-colored table and one dark-green chair by broad wheat yellow curtains. Draw a huge floppy curtain shape and soft edged squares of window light. Pumpkin, butter yellow, olive green and warm terracotta. Keep the teacup, chair and window legible from a distance. No people. |
| 散席之前 | Three cartoon friends bursting into laughter after dinner, huddled close in the center as a half-body portrait. Head positions and clothing colors loosely echo source. Big crescent eyes, rosy oval cheeks, clear open mouths and simple expressive hands. A cobalt shirt, tomato-red sweater, lilac jacket and warm cream plates, with a salmon and berry cafe wall in simplified blocks. |
| 车窗雨夜 | Through a bus window at dusk, a close and very legible short-haired commuter in a golden yellow raincoat, chunky coral boots and a huge indigo umbrella crosses puddles. Place the head, boots and umbrella near center at roughly 67% of canvas height altogether. A teal street facade in big scalloped blocks, a few mint comic rain dashes and peach light reflections on the pavement. Keep the bus frame out of the center. Mid-value periwinkle and teal sky, the cheerful golden raincoat is the strongest shape. Joyfully graphic even in the rain. |
| 原站雪线 | Three cartoon hikers strung along a snowy ridge, one large violet-clad hiker in front with coral scarf and bright ochre backpack, two tiny hikers behind connected by a soft looping rope. Graphic mint shadows on the drift, blue sky and warm ivory snow. Make the foreground hiker, rope and footprints distinct. Sparing composition, charming but still conveys cold air. |
| 雾里堤岸 | A mint-green and sky-blue seafront in thick rounded shapes, a large simple vermilion safety rail at the tip of the slanting seawall and soft mint waves. Offshore fog is a small number of pale cream horizontal cloud bands. Frame the iconic bend and rail in the middle; distinct cheerful graphic silhouette without adding people. |
