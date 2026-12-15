# DSH Workbench · 工作台版本库

公开、脱敏的 DeepSeek Harness（DSH）工作台插件源码与版本化快照工具。

本仓库只包含**可以公开的源码、安装/恢复脚本和文档**。真实的本机与云端工作台状态、绑定关系、长期项目定义、维护日志与部署配置放在配套的私有仓库
[138b/dsh-workbench-private](https://github.com/138b/dsh-workbench-private)。
公开仓库不含真实 `sessionId`、维护者绑定、个人路径/用户名、凭据、Cookie、日志、会话历史、媒体、`node_modules` 或缓存。

## 项目介绍

DSH 工作台把 DSH 的会话、长期项目、短期任务、维护日志和备份元数据组织成一个可操作的面板。它由两个本地插件组成：

| 插件 | 侧 | 作用 |
|---|---|---|
| `dsh-workbench-shell` | Mac | 控制室、发包人、长期/短期项目、剪辑工作台、余额/用量、维护日志、版本库面板 |
| `dsh-workbench-shell-cloud` | 云端 | 云端控制台维护会话、维护日志 3 区、真实会话 4 区；当前 Host 为 no-op |

此外，本仓库提供一套**统一快照入口**（`scripts/snapshot`），用于给 Mac 与云端工作台生成可追溯的 Git tag、commit、manifest 和状态文件。

## 功能

- **Mac 工作台**：显式发包人会话、真实长期项目与短期 worker、4 区真实会话视图、UI 布局持久化、余额与真实用量、控制台维护日志、工作台版本库面板。
- **云端工作台**：云端维护者绑定、只读维护日志展示、3 区真实会话视图；不读取 Mac 数据，不自动创建项目、会话或日志。
- **工作台版本库**：公开仓库保存脱敏源码与文档；私有仓库保存真实状态；统一入口可生成 manifest、提交、打唯一 tag、推送并更新状态文件。
- **恢复能力**：提供 RESTORE 说明与脚本，可把指定 tag 克隆到临时目录并核对文件；不会覆盖正在运行的工作台。

## 仓库结构

```
.
├── README.md
├── LICENSE                  MIT
├── RESTORE.md               恢复说明
├── docs/                    安装、快照、云端交接与安全说明
├── examples/                部署与 profile 示例配置
├── plugins/
│   ├── dsh-workbench-shell/         Mac 插件（脱敏源码）
│   └── dsh-workbench-shell-cloud/   云端插件（脱敏源码）
└── scripts/
    ├── snapshot             统一快照入口
    ├── restore              恢复/演练入口
    └── install              插件安装辅助
```

## 安装与使用

### 前置条件

- DeepSeek Harness：Mac 插件按 `0.3.0-rc.2` 验证；云端插件按 `0.2.2-rc.5` 验证。
- `git`、`python3`（3.6+）。快照入口不依赖第三方 Python 包。
- 两个插件都以本机 `link:` 依赖方式安装到 DSH profile，不通过 npm 发布。

### 1. 获取源码

```sh
git clone git@github.com:138b/dsh-workbench.git
```

真实部署建议再把私有仓库克隆到同一项目根目录，例如：

```
<project-root>/
├── dsh-workbench/          # 本仓库
└── dsh-workbench-private/  # 真实状态与部署配置
```

### 2. 配置占位值

公开源码中的 `sessionId`、路径与维护者绑定都是占位符：

- `session-REPLACE-WITH-MAC-OWNER-SESSION-ID`
- `session-REPLACE-WITH-LEGACY-MAC-OWNER-SESSION-ID`
- `session-REPLACE-WITH-MAC-MAINTENANCE-SESSION-ID`
- `session-REPLACE-WITH-CLIP-PROJECT-SESSION-ID`
- `session-REPLACE-WITH-CLOUD-MAINTENANCE-SESSION-ID`
- `/Users/your-user/...`

请把它们改成当前环境自己的真实值（真实值只放在私有仓库，不要提交到本仓库）。私有仓库的 `mac/`、`cloud/` 下保存了可恢复的真实源码与配置。

### 3. 安装到 DSH profile

参考 [docs/INSTALL.md](docs/INSTALL.md) 与 `examples/` 下的 profile 示例：

- Mac：把 `@local/dsh-workbench-shell` 以 `link:<路径>` 加入 `~/.dsh/profiles/desktop/package.json` 的依赖与 bundles。
- 云端：把 `@local/dsh-workbench-shell-cloud` 以 `link:<路径>` 加入云端 `web` profile 的依赖与 bundles。

安装或替换运行时插件前，请先确认没有正在进行的会话；云端的 `dsh` 服务不要随意重启。

### 4. 使用快照

在 Mac 上用项目主对话（或手动）执行：

```sh
python3 <project-root>/dsh-workbench/scripts/snapshot run
```

它会只读采集 Mac 与云端工作台数据，生成 manifest，提交、打 `snapshot-YYYYMMDD-HHMMSS` tag，并推送两个仓库。详细触发方式与云端限制见 [docs/SNAPSHOT.md](docs/SNAPSHOT.md)。

## 版本与兼容性

| 组件 | 版本 | 兼容 DSH | 说明 |
|---|---|---|---|
| `dsh-workbench-shell` | `0.1.0` | Mac `0.3.0-rc.2` | 真实发包人、项目、维护日志、版本库面板 |
| `dsh-workbench-shell-cloud` | `0.2.0` | 云端 `0.2.2-rc.5` | Host no-op，Client 显式维护者绑定 |
| `scripts/snapshot` | `1.0.0` | Python 3.6+ / git | 快照与校验 |

DSH 升级后，插件与 profile 需要重新核对兼容性。升级步骤、暂存与回滚边界请遵循私有仓库中的真实配置与维护记录。

## 快照触发方式

- B 的版本库面板按钮只向项目主对话发送触发消息，不直接执行 Git。
- 主对话收到消息后运行 `scripts/snapshot run`。
- 重大改动前后由改动方触发；**不建立每日自动任务**，也不自动新建会话。
- 云端不能反连 Mac，且当前云端主机没有 `git`；云端侧只能调用只读 `collect --local`，完整快照必须由 Mac 侧主对话完成。
- 详细约定见 [docs/SNAPSHOT.md](docs/SNAPSHOT.md) 和 [docs/CLOUD-WORKER-HANDOFF.md](docs/CLOUD-WORKER-HANDOFF.md)。

## 恢复说明

见 [RESTORE.md](RESTORE.md)。恢复演练与文件核对脚本：

```sh
python3 scripts/restore --tag snapshot-YYYYMMDD-HHMMSS --target /tmp/wb-restore
```

注意：DSH 本身需要重装到记录的版本；登录凭据必须手动重新登记；会话历史、媒体和剪辑项目内容**不在**备份范围内。

## 脱敏、隐私与边界

- 公开仓库故意不含真实 `sessionId`、真实维护者绑定、个人路径/用户名、凭据、Cookie、日志、完整会话历史、媒体、缓存与 `node_modules`。
- 不再包含内部运维文档（如 CORE-MEMO、CRASH-LOG 等）；它们不属于公开安装包。
- 私有仓库不含 SSH 私钥、Cookie、凭据文件或完整会话历史。
- 快照入口不会 force push，不会改写历史；遇到远端分叉会停止并要求人工处理。
- 本仓库不包含 Aisland / dsh-worktable 的源码，仅采用类似的项目文档组织方式。

安全说明见 [docs/SECURITY.md](docs/SECURITY.md)。

## 许可证

[MIT](LICENSE)
