# dsh-workbench-shell-cloud（云端公开脱敏副本）

云端 DSH 工作台插件。功能、兼容性与安装说明见仓库根目录 [README.md](../../README.md) 与 [docs/INSTALL.md](../../docs/INSTALL.md)。

- 目标 DSH：`0.2.2-rc.5`
- 当前 Host 为 **no-op**：不注册 `connection.rpc`、不打开 storage domain、不创建会话/工作区/项目/维护日志。
- 维护者绑定由 Client 本地显式配置提供；本公开副本中的真实 `sessionId` 已替换为 `session-REPLACE-WITH-CLOUD-MAINTENANCE-SESSION-ID`。
- 不读取 Mac 数据，也不包含 Mac 路径或日志。

真实部署/恢复请使用私有仓库 `cloud/plugin/`。本 README 为手工维护的公开说明，不从内部 `README-CLOUD*.md` 复制。

## 文件

- `client.js`：云端工作台面板与真实维护者会话视图
- `index.js` / `index.v2.js`：Host no-op（保留回滚入口）
- `cordis.patch.yml`、`locale/`、`icon.svg`、`package.json`
