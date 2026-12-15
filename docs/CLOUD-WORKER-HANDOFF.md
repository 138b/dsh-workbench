# 云端 worker 交接：快照入口怎么用

## 结论（先看这一段）

- 云端**无法反连 Mac**，当前云端主机**没有 git**。
- 因此云端 worker 不能自己完成「commit + tag + push 两仓库」。
- 云端可以调用的是只读采集命令：

  ```sh
  python3 snapshot collect --zone cloud --local --out /tmp/wb-cloud-collect-YYYYMMDD-HHMMSS
  ```

  它只读采集云端插件源码、profile 配置与 `workbench_shell_cloud.json`，写入 `/tmp` 下的 bundle，**不修改云端任何文件、不重启 dsh**。

- 需要完整快照时：让「工作台版本库」项目主对话执行 `scripts/snapshot run`（或在 B 面板点「立即整理并推送快照」）。Mac 会通过 SSH 只读拉取云端数据并推送两个仓库。
- 没有反向通道、没有后门、没有跨端 RPC、没有定时自动任务、没有新建会话。

## 云端调用前准备

当前机器若没有仓库 clone，可以从公开仓库 `main` 获取入口脚本（只写 `/tmp`）。
注意：在当前云端主机上实测 `raw.githubusercontent.com` 不可达，而 `github.com` 与 `api.github.com` 可达，因此使用 GitHub contents API：

```sh
curl -fsSL "https://api.github.com/repos/138b/dsh-workbench/contents/scripts/snapshot?ref=main&cb=$(date +%s)" \
  | python3 -c 'import sys,json,base64; print(base64.b64decode(json.load(sys.stdin)["content"]).decode(), end="")' \
  > /tmp/workbench-snapshot.py
python3 /tmp/workbench-snapshot.py --version
```

`&cb=$(date +%s)` 只是避免 GitHub API 短时缓存拿到旧版本；如果版本号不是最新，重试即可。

如果 `/tmp` 已清理，重新取一次即可。脚本只用 Python 3 标准库；云端 Python 3.6 可用。
这条命令只读公开仓库并写 `/tmp` 临时文件，不修改云端工作台状态。

## 只读采集

```sh
python3 /tmp/workbench-snapshot.py collect \
  --zone cloud --local \
  --out /tmp/wb-cloud-collect-$(date +%Y%m%d-%H%M%S)
```

默认读取：

- `/home/dsh/dsh-plugins/dsh-workbench-shell-cloud`
- `/home/dsh/.dsh/profiles/web`
- `/home/dsh/.dsh/storages/workbench_shell_cloud.json`

输出目录含 `plugin/`、`config/profile/`、`state/`、`derived/`、`version.json`、`collect.json`。

**注意**：bundle 含真实维护者 sessionId、真实路径等私有信息，只用于私有仓库或本机核对，不要提交公开仓库，也不要用它覆盖云端状态。

如需自定义路径，使用 `--source-dir`、`--profile-dir`、`--state-file`。

## 什么时候调用

- 云端工作台发生**重大改动之前**：先 `collect` 留存现场，或通知项目主对话做一次完整快照。
- 重大改动完成并验证后：再 `collect` 一次，并通知项目主对话做完整快照，让公开/私有仓库记录新版本。
- 不要把本交接内容当成定时任务；没有用户明确要求时不要建立每日/周期任务。

## 与 Mac 侧的边界

| 动作 | Mac 侧主对话 | 云端 worker |
|---|---|---|
| 读取本机插件/状态 | 可 | 只读本机 |
| 只读拉取云端 | 可（SSH） | 本机读取 |
| commit / tag / push | 可 | **不可**（无 git、不能反连 Mac） |
| 更新 `workbench-backup-state.json` | 可（B 面板读取） | 不在本机记录，unreachable |
| 修改云端状态/重启 dsh | 禁止（本项目边界） | 由云端维护流程另行处理，本项目不调用 |

## 现场版本（首次快照时）

- 云端 DSH：`0.2.2-rc.5`
- 云端插件：`@local/dsh-workbench-shell-cloud` `0.2.0`
- 云端 profile：`web`
- 云端插件当前 Host 为 no-op，维护者绑定由 Client 显式配置提供；状态文件仍会记录绑定。
