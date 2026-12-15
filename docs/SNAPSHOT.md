# 快照与触发约定

## 1. 单一入口

`scripts/snapshot` 是唯一的快照入口，支持四个子命令：

```sh
python3 scripts/snapshot run       # Mac：采集、生成、提交、打 tag、推送、写状态
python3 scripts/snapshot collect   # 只读采集一个侧到本地 bundle
python3 scripts/snapshot verify    # 按 manifest 与安全规则校验 checkout
python3 scripts/snapshot status    # 查看当前仓库与状态摘要
```

### `run` 做了什么

1. 读取私有部署配置（默认 `<project-root>/dsh-workbench-private/config/deployment.json`）。
2. 只读采集：
   - Mac 插件源码、profile 配置、`workbench_shell.json`；
   - 云端插件源码、profile 配置、`workbench_shell_cloud.json`（通过 SSH 只读 `find` / `cat` / `tar`，不写云端）。
3. 生成派生数据：长期项目、绑定、维护日志摘要。
4. 重新生成**公开插件源码**：基于真实源码做脱敏替换后写入公开仓库（静态 README 不覆盖）。
5. 生成 `MANIFEST.json` 和 `MANIFEST.sha256`。
6. 校验白名单、媒体禁令、凭据扫描与公开脱敏规则。
7. 提交、打 `<tag>`、推送两个仓库并核对远端分支与 tag。
8. 更新项目根目录的 `workbench-backup-state.json`（B 面板只读此文件）。

Tag 格式为 `snapshot-YYYYMMDD-HHMMSS`（Asia/Shanghai）。两个仓库使用同一个 tag 名，但各自有独立 commit。`run` 不会 force push；如果远端分支不是本地分支的祖先，会停止并要求人工处理。

状态文件中的 `lastSnapshot.commit` 记录**公开仓库**的 commit；私有 commit 记录在 `versions[].note`（`public=<sha> private=<sha>`）。私有仓库同名 tag 可直接 `git rev-parse <tag>`。

## 2. 触发方式（不建自动任务、不新建会话）

### Mac 侧

- B 的版本库面板「立即整理并推送快照」只通过 Host 向项目主对话发送一条触发消息。
- 项目主对话收到消息后，在 Mac 项目目录运行 `scripts/snapshot run`。
- 重大改动前/后由改动方触发；没有每日定时任务，也不自动新建长期或短期 worker。

### 云端 worker 侧

平台限制必须如实保留：

- 云端**不能反连 Mac**（没有反向 SSH 密钥/通道）。
- 当前云端主机**没有 git 命令**，不能直接 commit/push。
- 本项目**不安装跨端后门**，不写云端策略，不重启云端 `dsh`。

因此云端 worker 能调用的是只读采集：

```sh
python3 snapshot collect --zone cloud --local --out /tmp/wb-cloud-collect-YYYYMMDD-HHMMSS
```

（脚本可从本仓库 `main` 分支获取，见 [CLOUD-WORKER-HANDOFF.md](CLOUD-WORKER-HANDOFF.md)。）

云端 worker 要发起完整快照时，应让项目主对话执行 `run`，由 Mac 侧只读拉取云端数据。这是当前唯一能同时覆盖两端并推送 GitHub 的路径。

## 3. 采集范围

### Mac 侧

- 插件目录：`index.js`、`client.js`、`package.json`、`cordis.patch.yml`、`locale/`、`icon.svg`、`append-maintenance-log.py`、`README.md`（私有）。
- profile：`package.json`、`cordis.patch.yml`。
- 状态：`workbench_shell.json`。
- 派生：长期项目定义、维护日志、绑定摘要、版本信息。

**不采集**：`node_modules`、图片/音视频、日志、会话、凭据、缓存、截图。

### 云端侧

- 插件目录：`client.js`、`index.js`、`index.v2.js`、`package.json`、`cordis.patch.yml`、`locale/`、`icon.svg`、`README-CLOUD*.md`（私有）。
- profile：`package.json`、`cordis.patch.yml`。
- 状态：`workbench_shell_cloud.json`。
- 派生：维护者绑定、维护日志（当前状态中 logs 为空）。

云端采集只执行只读命令，不修改云端文件、不重启服务。

## 4. 公开仓库脱敏规则

- 公开插件源码由真实源码生成，替换规则来自私有配置 `publicSanitize.replacements`：
  - 个人路径/用户名 → `/Users/your-user`；
  - 真实 Mac owner / legacy / 维护者 / 剪辑项目 / 云端维护者 sessionId → `session-REPLACE-WITH-...`。
- 生成后会扫描，发现 `/Users/<个人>`、真实 UUID 形态 sessionId、云端公网 IP 等模式即中止。
- 静态的插件 README、根 README、docs、scripts 不由真实源码生成，不会带入真实内容。
- 真实 `sessionId` 只出现在私有仓库与 Mac 本地状态，不进入公开仓库。

## 5. 配置文件字段

主要字段：

| 字段 | 说明 |
|---|---|
| `project.dir` | 项目根目录（含两个仓库克隆与状态文件） |
| `project.stateFile` | B 契约的状态文件名，默认 `workbench-backup-state.json` |
| `project.restoreDoc` | 状态文件中 `restoreDoc` 的值 |
| `repos.public/private.url` | SSH remote URL |
| `git.knownHostsFile` | 私有仓库中的 GitHub 主机公钥文件 |
| `sides.mac` | Mac 路径、排除规则、版本命令 |
| `sides.cloud` | 云端 ssh 主机、路径、排除规则、版本命令 |
| `publicSanitize` | 公开脱敏替换与禁止模式 |
| `secretScan` | 凭据/私钥模式、禁止文件名、媒体后缀 |

示例：`examples/deployment.example.json`。

## 6. 安全行为

- 不会 force push，不会删除或改写旧 tag。
- 不修改云端状态、不重启云端服务、不使用 root 做修改操作（本工具在云端只做只读采集）。
- 不把 Mac 日志同步到云端；不写入当前运行中的工作台状态以外的地方。
- 远端校验失败时不会写状态文件（保持真实状态，不伪造 ready）。

## 7. 状态文件契约

状态文件位于项目根目录，例如：

```json
{
  "version": 1,
  "updatedAt": "2026-12-16T00:00:00+08:00",
  "state": "ready",
  "public": { "status": "ready" },
  "private": { "status": "ready" },
  "lastSnapshot": {
    "tag": "snapshot-20261216-000000",
    "commit": "<public commit sha>",
    "time": "2026-12-16T00:00:00+08:00"
  },
  "versions": [],
  "restoreDoc": "dsh-workbench/RESTORE.md",
  "error": ""
}
```

该文件是本地元数据，不提交到公开仓库；真实历史维护由私有仓库版本与 tag 承担。
