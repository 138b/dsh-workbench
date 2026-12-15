# 工作台恢复说明

这份说明描述如何从一个已发布的快照 tag 恢复工作台源码、配置与真实状态。
**恢复演练与测试一律使用 `/tmp` 或独立目录，禁止直接覆盖正在使用的 Mac 工作台、云端 DSH 或会话存储。**

## 1. 备份范围与不备份范围

备份（按公开/私有仓库分离）：

| 内容 | 位置 | 说明 |
|---|---|---|
| Mac 插件源码 | 公开 `plugins/dsh-workbench-shell/`；私有 `mac/plugin/` | 公开版为脱敏占位；私有版保留真实绑定/路径 |
| 云端插件源码 | 公开 `plugins/dsh-workbench-shell-cloud/`；私有 `cloud/plugin/` | 私有版保留真实云端维护者绑定 |
| Mac profile 配置 | 私有 `mac/config/profile/` | `package.json`、`cordis.patch.yml` |
| 云端 profile 配置 | 私有 `cloud/config/profile/` | `package.json`、`cordis.patch.yml` |
| Mac 真实状态 | 私有 `mac/state/workbench_shell.json` | 长期项目、发包人、维护日志、布局等 |
| 云端真实状态 | 私有 `cloud/state/workbench_shell_cloud.json` | 当前仅云端维护者绑定 |
| 长期项目与维护日志摘要 | 私有 `mac/derived/`、`cloud/derived/` | 从状态导出，便于人工核对 |
| 快照 manifest | 两仓库根目录 `MANIFEST.json`、`MANIFEST.sha256` | 文件清单与 SHA-256 |

**不在备份范围：**

- DSH 登录凭据、`.credentials.yaml`、API Key、Cookie、SSH 私钥；
- 完整会话历史、会话投影缓存、附件；
- 剪辑项目的视频/音频/图片/分析结果等媒体与项目内容；
- 个人风格反馈、内部运维文档（CORE-MEMO / CRASH-LOG 等）、日志；
- `node_modules`、构建缓存、桌面截图等临时文件。

## 2. 需要重装的软件版本

按首次快照的记录：

- Mac：DeepSeek Harness `0.3.0-rc.2`（Desktop）。
- 云端：DSH `0.2.2-rc.5`（`web` profile）。
- 快照脚本要求 Python 3.6+，Git 可用。

升级/降级 DSH 后，插件 API 可能不兼容；恢复前先核对私有仓库中 `mac/version.json`、`cloud/version.json` 记录的版本。

## 3. 恢复仓库与文件

### 3.1 先克隆到隔离目录（推荐）

```sh
python3 scripts/restore \
  --tag snapshot-YYYYMMDD-HHMMSS \
  --target /tmp/wb-restore
```

脚本会：

1. 把公开仓库和私有仓库分别克隆到目标目录；
2. 切到同一个 tag；
3. 调用快照校验器核对 `MANIFEST.json` / `MANIFEST.sha256`；
4. 打印后续人工步骤。

如果目标目录已存在，脚本会拒绝覆盖；请换一个目录。

### 3.2 手工克隆

```sh
git clone --branch <tag> git@github.com:138b/dsh-workbench.git /tmp/wb-restore/public
git clone --branch <tag> git@github.com:138b/dsh-workbench-private.git /tmp/wb-restore/private
python3 /tmp/wb-restore/public/scripts/snapshot verify \
  --config /tmp/wb-restore/private/config/deployment.json \
  --public /tmp/wb-restore/public \
  --private /tmp/wb-restore/private
```

### 3.3 校验内容

校验包括：manifest 中每个文件的 SHA-256 与大小、公开/私有文件白名单、无媒体文件、无凭据/私钥模式、公开源码中无真实 sessionId 与个人路径。

## 4. 恢复到实际工作台（人工步骤）

### 4.1 Mac

1. 先备份当前工作台状态与 profile 配置到临时目录；确认没有正在运行的会话。
2. 用私有仓库中的真实插件源码替换/链接 Mac 插件目录：
   - `mac/plugin/` → 当前本地插件目录（例如项目工作区下的 `dsh-workbench-shell/`）。
   - `mac/config/profile/` 中的 `package.json`、`cordis.patch.yml` 与当前 `desktop` profile 对照合并，不要整文件盲目覆盖。
3. 恢复真实状态文件（只有确认需要回滚状态时）：
   - `mac/state/workbench_shell.json` → `~/.dsh/storages/workbench_shell.json`。
   - 操作前备份当前文件；不要在 DSH 正在运行时替换其存储。
4. 启动 DSH Desktop，检查：
   - 发包人绑定；
   - 长期项目与剪辑项目卡；
   - 维护日志；
   - 工作台版本库面板读取到状态文件。

### 4.2 云端

1. 云端是只读采集来源；除非你明确决定恢复，否则不要修改云端状态。
2. 需要恢复时，先确认没有活动会话，再由云端维护者按既有运维规则操作；**不要用本项目的脚本自动重启云端 `dsh`**。
3. 将私有 `cloud/plugin/` 与 `cloud/config/profile/` 与云端现场逐项核对。云端插件的真实维护者 `sessionId` 在 `client.js` 与状态文件中，必须与云端实际会话一致。
4. `cloud/state/workbench_shell_cloud.json` 仅包含维护者绑定；如恢复到新会话，需要由维护者重新绑定。

### 4.3 凭据

- 登录凭据、API Key、Cookie、SSH 私钥**不在**任何快照中。
- 恢复后必须在 DSH 中重新登录/重新登记凭据；不要从旧快照整包还原 `.credentials.yaml`。
- 如果出现模型传输失败，先检查凭据是否缺失或过期，不要先怀疑网络。

### 4.4 会话历史

- 完整会话历史不在备份范围。恢复后会话列表不会自动出现旧会话。
- 本仓库只保存必要的长期项目定义、绑定关系与维护日志摘要；不要把会话日志文件搬入仓库。

## 5. 恢复后的验证清单

- [ ] 两个仓库 checkout 到同一 tag，`scripts/snapshot verify` 通过。
- [ ] Mac DSH 版本与 `mac/version.json` 一致；云端版本与 `cloud/version.json` 一致。
- [ ] 插件加载无报错；发包人/维护者绑定均指向真实会话。
- [ ] 长期项目、维护日志、版本库面板显示正常。
- [ ] 核对 `workbench-backup-state.json` 的 `tag`、`commit`、`time` 与实际快照一致。
- [ ] 没有把测试目录（如 `/tmp/wb-restore`）误当成生产目录。

## 6. 不做的事

- 不 force push，不改写已发布 tag。
- 不在恢复过程中改动 DSH 宿主 `app.asar`、B 的 UI/Host 或剪辑后台。
- 不把 Mac 日志同步到云端；不写云端状态来“对齐”本地。
- 不自动新建长期/短期 worker 或会话。
