# dsh-workbench-shell（Mac 公开脱敏副本）

Mac 端 DSH 工作台插件。完整功能、兼容性与安装说明见仓库根目录 [README.md](../../README.md) 与 [docs/INSTALL.md](../../docs/INSTALL.md)。

这是一个**脱敏公开副本**：

- 真实 `sessionId` 已替换为 `session-REPLACE-WITH-...` 占位符；
- 个人路径已替换为 `/Users/your-user`；
- 不含真实维护者绑定、内部运维文档、日志、媒体或凭据。

真实部署/恢复请使用私有仓库 `mac/plugin/` 中的对应版本；不要把真实绑定值提交到本仓库。

## 文件

- `index.js`：Host（官方 storage-domain 状态、正式维护 RPC、媒体路由等）
- `client.js`：Client（面板与真实会话视图）
- `cordis.patch.yml`：插入插件与发包人 preset
- `locale/`、`icon.svg`
- `append-maintenance-log.py`：写入一条结构化维护日志的本地辅助脚本（从本机凭据签发浏览器 Cookie，凭据不随仓库分发）
- `package.json`

Vendored 源码由快照入口在每次 `run` 时从真实工作台重新生成脱敏版本；本 README 为手工维护的公开说明，不会被真实内部 README 覆盖。
