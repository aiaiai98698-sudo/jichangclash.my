# 部署说明

## 技术栈

- VitePress 1.6.4
- Vue 3 + TypeScript
- Markdown + 自定义 Vue 组件
- Pagefind 1.6 静态搜索
- 自定义 sitemap 生成脚本
- Apache 静态托管

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm install
npm run build
```

构建流程：

1. `vitepress build` 生成 `.vitepress/dist`。
2. `scripts/build/generate-sitemap.mjs` 从实际 HTML 的 canonical 生成 `sitemap.xml`，排除 404 与 noindex。
3. `pagefind --site .vitepress/dist` 生成中文搜索索引。

构建输出目录：`.vitepress/dist`。

## Apache 部署

1. 将 `.vitepress/dist/` 内容上传到 `DocumentRoot`，例如 `/var/www/jichangclash.my/`。
2. 确保 `public/.htaccess` 被复制到站点根目录（VitePress 会复制到 dist）。
3. 启用 `mod_rewrite`、`mod_headers`、`mod_expires`、`mod_deflate`、`mod_ssl`。
4. 使用 `deploy/apache-jichangclash.conf` 作为 VirtualHost 参考，替换证书路径。
5. 确认 `AllowOverride All`，否则 `.htaccess` 的 clean URL 与 404 不生效。

### 路由规则

- `/brands/guangsu` → `brands/guangsu.html`
- `/brands/` → `brands/index.html`（真实目录）
- `/brands/guangsu/` → 301 到 `/brands/guangsu`
- 不存在的 URL → Apache 404 + `/404.html`
- **不会**把所有 404 重写到首页并返回 200。

### 必须检查的地址

- `https://jichangclash.my/`
- `https://jichangclash.my/robots.txt`
- `https://jichangclash.my/sitemap.xml`
- `https://jichangclash.my/sitemap/`
- `https://jichangclash.my/brands/guangsu`
- 一个不存在的地址（应返回 404，不跳首页）

## HTTPS 与域名

- HTTP 301 到 HTTPS。
- `www` 301 到非 `www`。
- Canonical 统一为 `https://jichangclash.my`。
- HSTS 仅在 HTTPS 下发送。
- 证书使用 Let's Encrypt 或等效 CA，开启自动续期。

## 缓存与压缩

- HTML：`Cache-Control: no-cache`，确保价格/内容更新立即生效。
- 带 hash 的 JS/CSS：一年 immutable。
- SVG/PNG：一个月。
- XML：一小时。
- Gzip 已配置；若服务器支持 Brotli，可额外开启。

## 搜索

Pagefind 索引位于 `/pagefind/`。确认：

- `/pagefind/pagefind-ui.js` 200。
- `/pagefind/pagefind-ui.css` 200。
- 搜索中文品牌名、客户端英文名、中英混合词。

搜索在浏览器本地执行，不发送关键词到服务器。

## Sitemap 与 Robots

`public/robots.txt`：

```
User-agent: *
Allow: /

Sitemap: https://jichangclash.my/sitemap.xml
```

`npm run build` 生成的 `sitemap.xml` 只包含：

- 有 canonical 的公开页面；
- 非 noindex；
- 非 404；
- 实际存在的静态文件。

新增/删除页面后重新构建，不手工维护 URL 列表。

## IndexNow（可选）

如需启用：

1. 在站点根目录放置 `{key}.txt`，内容为 IndexNow key。
2. 通过环境变量传入 key，不写进页面业务代码。
3. 仅提交新增/更新的公开 URL。
4. 记录 API 接受、失败与限流；API 接受不等于已被搜索引擎收录。

脚本目录：`scripts/indexnow/`。

## 安全

- 不上传 `data/source/` 原始资料到公开目录。
- 不把订阅链接、账号、支付信息写入仓库。
- 不在静态资源中放管理凭证。
- 外链使用 `rel="noopener"`；推广链接额外 `nofollow sponsored`。
- 不允许目录列表。
- 不允许访问点文件。

## 回滚

保留上一版 dist 压缩包与 Apache 配置。回滚时替换 DocumentRoot 内容并重载 Apache：

```bash
sudo apachectl configtest
sudo systemctl reload apache2
```

## 部署后验收

```bash
npm run check:data
npm run check:links
npm run verify
```

并执行：

- 桌面/移动端截图检查。
- 搜索、工具交互、导航下拉。
- `curl -I` 检查 200/301/404。
- Search Console / Bing 验证 canonical 与 sitemap。
