# 访问地图与访客计数

已使用站点所有者提供的 MapMyVisitors 嵌入代码启用地图。

- 地图位于主页底部 Reviewer 栏目之后，标题为 Visitors Around the World。
- `_config.yml` 的 `visitor_map.enabled` 控制地图开关，`mapmyvisitors_id` 为当前网站专属 ID。
- `_includes/visitor-map.html` 使用 HTTPS 加载 MapMyVisitors 的官方组件。
- Google Scholar 下方的“你是第 X 位访客”由不蒜子独立统计。X 为当前累计访客数，并非个人固定编号。两家服务口径不同，数据可能不一致。
- 地图位置为近似地理位置，不能代表精确地址；VPN、代理和网络出口会影响定位。
- 上线后开始收集数据，不追溯未接入时期的历史访客。
- 浏览器拦截或统计服务不可达可能导致不显示或漏计。

## 发布

提交并推送源码后，等待 GitHub Pages 部署成功，再刷新线上主页。`sh run_server.sh` 仅启动本地预览。

## 关闭

将 `visitor_map.enabled` 或 `visitor_counter.enabled` 分别设置为 `false`，重新构建并发布。
