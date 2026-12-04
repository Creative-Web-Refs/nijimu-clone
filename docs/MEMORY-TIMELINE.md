# 回忆展柜与时间线

四张生成照片和原站雪线各有一个容器。五个示例年份排列成时间线。选择年份，或点相邻容器、使用左右箭头、横向滑动，即可移到下一段回忆。风格与选中的回忆分别记在 URL 中，适合分享同一张照片的两种呈现。 [卡通版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cartoon&memory=rain) · [赛博朋克版](https://nijimu-clone.pages.dev/__lab/effects/memory-timeline/?style=cyber&memory=rain)

| 版本 | 容器与光线 | 回忆观感 |
| --- | --- | --- |
| 卡通 | 车窗雨夜对应莓粉圆肚瓶。旋转曲面、奶油色瓶口、彩盖和圆底座组成一个软质玩具般的瓶子。纸质相片悬在半透明外壳内。 | 像把一件私人的小物件拿出来看。暗调照片置于明亮彩色的容器，既亲切又保留雨夜的距离。 |
| 赛博朋克 | 同一照片进入带灯带的倒角存储舱。冷色金属、深蓝玻璃和网格地面建立一个档案柜的空间。 | 像从夜色中调出一段记录。电光和深色环境把注意力集中到照片和轮廓上。 |

![卡通回忆展柜](media/timeline-cartoon.webp)

![赛博朋克回忆展柜](media/timeline-cyber.webp)

## 实现

Three.js 为每段回忆生成两件独立的几何容器，摄影纹理在两组里共用。卡通用不同母线的 LatheGeometry，赛博朋克用倒角盒体、纵向边框和发光线。前后玻璃面、照片和托架彼此分层，正面玻璃模仿透明材质的色痕和高光。样式切换会同步替换容器、主光、轮廓光、地面网格、配色和排版。

容器位置由与当前年份的索引距离计算，利用阻尼位移更新前后位置、缩放和转角。鼠标位置可轻微调整当前容器视角。时间线支持方向键、Home 和 End。浏览器启用减少动态效果时直接采用目标状态。缺少 WebGL 时，时间线仍可浏览照片。 [容器与渲染源码](../lab/effects/memory-timeline/scene.js) · [时间线与分享状态](../lab/effects/memory-timeline/timeline.js) · [照片来源与提示词](MEMORY-PHOTOS.md)
