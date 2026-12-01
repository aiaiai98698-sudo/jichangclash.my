# IndexNow（可选）

IndexNow 只负责向参与搜索引擎提交 URL，**不代表已经被抓取或收录**。本项目不把 IndexNow 结果写成排名或收录承诺。

## 准备

1. 生成一个 8–128 位十六进制/字母数字 key。
2. 在 `public/` 放置验证文件：`public/{key}.txt`，内容必须与 key 完全一致。
3. 构建并部署，确认 `https://jichangclash.my/{key}.txt` 可访问。
4. 设置环境变量 `INDEXNOW_KEY` 与 `INDEXNOW_HOST`，不要把 key 写进页面代码或提交到仓库。

PowerShell：

```powershell
$env:INDEXNOW_KEY = "your-key"
$env:INDEXNOW_HOST = "jichangclash.my"
.\scripts\indexnow\submit.ps1
```

BAT：

```bat
set INDEXNOW_KEY=your-key
set INDEXNOW_HOST=jichangclash.my
scripts\indexnow\submit.bat
```

Python：

```bash
INDEXNOW_KEY=your-key INDEXNOW_HOST=jichangclash.my python scripts/indexnow/submit.py
```

## 行为

- 从 `https://{host}/sitemap.xml` 读取公开 URL。
- 提交到 `https://api.indexnow.org/indexnow`。
- 输出 HTTP 状态码与响应正文。
- 2xx 表示“API 接受提交”，不是“已收录”。
- 429 表示限流，应等待后重试；不要高频重复提交。
- 4xx 检查 key 文件、host、URL 归属。

## 安全

不要把 key 当作密码，但也不要在公开页面暴露管理凭证。IndexNow key 本身是公开验证值，不是账号密码。
