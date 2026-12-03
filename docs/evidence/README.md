# 验收与发布证据

- [源码与素材来源](source-provenance.json)记录采用的上游提交和两个同源素材。
- [镜像摘要](mirror/summary.json)记录首页、展柜 HTML 与入口资源的 SHA-256 及 Pages 适配。资产的完整路径见 [镜像清单](mirror/own-assets.txt)。
- [本地对照](local-fidelity.json)覆盖桌面 1440 × 900、平板 768 × 1024、手机 390 × 844，以及扩展深层路由。WebGL 绘图次数用于确认真实渲染。转写和塑形截图中的逐字动画、提示弹窗与相机状态会影响单次取到的文字。主画面与聚墨采用对应阶段的截图对照，记录 RGB 误差。
- [生产 HTTP 验收](production-http.json)记录路由、资源的字节匹配、媒体 Range 及图卡分享。
- [生产发布记录](deployment.json)关联线上版本、源代码提交和构建目录。
