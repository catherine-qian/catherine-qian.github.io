# 访问统计与地图接入

当前状态：接入口已准备，但默认关闭，尚未开始统计。未配置时不显示空地图，不发送 ClustrMaps 请求。

## 启用

1. 在 https://clustrmaps.com/ 为 `https://catherine-qian.github.io/` 注册自己的地图组件。
2. 选择二维 Map widget，从提供的 script 地址中复制 `d=` 后、下一个 `&` 前的网站 ID（不要使用别人网站的 ID）。
3. 在 `_config.yml` 中填写：

```yaml
visitor_map:
  enabled: true
  clustrmaps_id: "填入自己的网站ID"
```

4. 构建并部署网站，检查页面底部 Visitors Around the World。若服务提供的嵌入方式发生变化，请以其最新代码为准，调整 `_includes/visitor-map.html`。

## 统计口径

- 启用并上线后才开始收集，不能追溯未安装统计时的历史访问。
- 访问次数、独立访客和真实人数不同，请以服务实际提供的指标与去重规则为准。
- 地点是网络地址估算的近似地区，VPN、代理和运营商出口会影响位置。
- 广告拦截或第三方服务不可达可能造成漏计。
- 本组件会向第三方发起请求；公开页面已有简短服务与位置精度说明。

## 文件位置

- `_data/navigation.yml`：顶部导航顺序与链接。
- `_pages/about.md`：对应固定锚点及页末地图 include。
- `_includes/visitor-map.html`：地图组件与启用条件。
- `_config.yml`：开关和网站 ID。

原来正文中无效的 GA_MEASUREMENT_ID 占位代码已移除；主题的 Google Analytics 仅在实际配置 google_analytics_id 后加载。
