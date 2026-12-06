# xw-ui

新能源 / 电网 / 物联网中台组件库。Vue3 + Element Plus，支撑 5 个业务系统共用。

文档给全员看：GitHub Pages（`main` 推上去后自动发）。**包暂不发 npm**，业务真正接入时再发公网或私仓。

仓库 Settings → Pages → Source 选 **GitHub Actions**。项目页地址是 `https://<owner>.github.io/<repo>/`。

地图 Demo 要用天地图：Settings → Secrets → Actions 加 `WORLD_KEY`（只打进文档站点，不进组件库）。控制台把 `*.github.io` 配进该 Key 白名单。

## 本地启动

```bash
pnpm install
pnpm docs:dev    # 文档站，给全员看 http://localhost:8082
pnpm play        # 作者整页调试 http://localhost:5174 ，不部署
pnpm test
pnpm build       # ESM + 类型，业务项目装 dist
```

## 目录

```
packages/
  components/     @xw-ui/components   基础 / EP 增强 / 业务
  hooks/          @xw-ui/hooks
  utils/          @xw-ui/utils
  theme/          @xw-ui/theme
  resolver/       @xw-ui/resolver
docs/             VitePress，发 GitHub Pages
play/             本地 Playground，不对外
plan/             设计方案（进 git；Cursor 计划面板另有一份）
internal/tsconfig
```

## 设计方案

见 [plan/企业级组件库设计.md](plan/企业级组件库设计.md)。这是给全员看的副本；Cursor 计划文件仍留在用户目录 `.cursor/plans/`，两边都保留。

## 当前进度

基础 10 + EP 增强 6 + 业务 5（资产树、指标卡、播放器、点云、地图壳）已落地。播放器 / 点云 / 地图走子路径，主入口不导出。

业务项目安装见 [docs/guide/getting-started.md](docs/guide/getting-started.md)：主题 Token + `style.css`，地图用 `tiandituXyz` 注入 `basemap`，Key 留在业务 `.env`。
