# 回忆照片实验

Nijimu 原站的照片常有一眼能认出的细节，比如远处的人、相机、窗框或一截海岸。人物有时只剩背影，取景也保留了没说完的场景。照片将回忆局部钉住，雾、窗、距离和后来的材质处理让其他细节可以淡掉。雪山示例里，一根绳索把几个小人物串起来，大面积白色雪地则留下了足够的距离。

这次用内置 `image_gen` 生成四张虚构的照片，另保留原站雪山示例作对照。用同一渲染器、同一进度切换照片，能观察影像输入怎样改变结果。用同一张照片切换材质，能观察渲染怎样改变可辨认的细节。四张生成图各自采用不同的题材与摄影语言，原片之间的差异同时包含这两个变量。 [在线照片实验](https://nijimu-clone.pages.dev/__lab/effects/memory-materials/?photo=rain&view=compare)

| 照片 | 摄影语言 | 在材质对照里看到的变化 |
| --- | --- | --- |
| [午后空屋](../lab/effects/memory-materials/photos/home.webp) | 暖色 35mm 彩负，门框外的视角和斜入的窗光 | 看原片能感到阳光的暖色。切到银盐后，主要靠窗格、桌沿和椅子的明暗，才辨认出这是一个有人生活过的房间。 |
| [车窗雨夜](../lab/effects/memory-materials/photos/rain.webp) | 冷青街拍，雨窗散射与微弱的暖色倒影 | 银盐里街灯和反光先被看见。等深线把反光与伞影变成彼此交错的边界，具体地点更难辨认。 |
| [散席之前](../lab/effects/memory-materials/photos/friends.webp) | 早期卡片机的近距直闪，随手拍下的饭后合照 | 银盐保留笑脸的亮部和三个人靠在一起的关系。等深线让表情退下去，留下头肩之间的间距。 |
| [雾里堤岸](../lab/effects/memory-materials/photos/shore.webp) | 低饱和灰绿，中画幅式的低反差和空景 | 纸面压印里海天几乎消失，拦住视线的是堤岸的斜线和一小截栏杆。 |

![车窗雨夜的三种材质对照](media/photo-materials-rain.webp)

## 生成提示词

以下为四张网页照片的原始生成提示词。网页使用同源 WebP 文件。

<details>
<summary>午后空屋</summary>

```text
Landscape 3:2, a single candid photorealistic personal-album photograph. A quiet used apartment dining room at late afternoon in a Chinese coastal city, photographed casually from the hall. A partly opened cream curtain is lit by a long low strip of honey-colored sun; an enamel cup and a partly pushed back dark chair on a worn wooden table suggest someone just got up. No people in the room. Warm ochre, faded olive, soft photographic black, restrained fine 35mm color-negative grain, broad window shadows, gently imperfect focus. Domestic, inhabited and understated. Main items within the central 80% vertically for a 16:10 crop. Solid photographic frame, no borders, no writing, logos or watermark. One photograph.
```
</details>

<details>
<summary>车窗雨夜</summary>

```text
Landscape 3:2, a single photorealistic candid nocturnal street photograph, as if from someone's old camera roll. Seen through a rain-streaked city bus window, a lone adult carrying a dark umbrella waits on a curb in an unremarkable East Asian neighborhood. Mid-distance silhouette slightly right of center, cold blue-green street light with one small amber bus reflection smeared by motion. Low-key available light, 35mm handheld snapshot, authentic imperfect optical blur, legible outline, black shadows and pale wet highlights. Keep silhouette within center 75% vertically for a 16:10 crop. No legible signage, no logo, no graphic overlay, no frame, no watermark. One photograph.
```
</details>

<details>
<summary>散席之前</summary>

```text
Landscape 3:2, a single photorealistic personal-album photograph captured on an early-2000s compact digital camera. Three fictional adult friends leaning toward each other and caught mid-laugh at the end of an ordinary apartment dinner. Waist-up, unposed, slightly off-center, pushed-back glasses and plain plates in the foreground. Close direct on-camera flash, pale skin highlights, quick falloff into a darker room, slightly noisy color shadow, red sweater accent, believable expressions, everyday clothes. Keep faces within the central 75% of frame vertically for a 16:10 crop. No lettering or watermark, no decorative border, one candid photograph.
```
</details>

<details>
<summary>雾里堤岸</summary>

```text
Landscape 3:2 single photorealistic fine-art documentary photograph. An empty concrete breakwater in thick sea fog in an ordinary coastal town, low horizon, sea and sky almost merging, the wet concrete path receding diagonally toward a small single rusted safety rail with no signage. A shallow tide line, fog diffusion, lots of quiet unoccupied pale gray-green sky, low contrast like a lightly faded medium-format color print, slight grain, hardly any hard silhouettes. Off-white, sea-glass gray green and one small muted rust tone. Center-safe critical forms for 16:10 crop. No humans, typography, overlay or watermark. One photograph.
```
</details>
