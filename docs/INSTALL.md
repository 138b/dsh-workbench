# 安装与升级

本文只描述公开插件的安装方式。真实绑定值和 profile 配置以私有仓库对应版本为准；不要把真实值提交到公开仓库。

## 1. 目录约定

建议项目根目录下同时放置两个克隆：

```
<project-root>/
├── dsh-workbench/           # 公开仓库
└── dsh-workbench-private/   # 私有仓库
```

因此快照脚本默认在 `<project-root>` 下寻找两个仓库和私有配置：

```
<project-root>/dsh-workbench-private/config/deployment.json
```

如果你的目录不同，使用 `--project-dir` 或 `--config`。

## 2. Mac 插件

源码目录：`dsh-workbench/plugins/dsh-workbench-shell/`，或私有仓库中的真实版 `mac/plugin/`。

安装方式（本机 `link:` 依赖，不发布 npm）：

1. 将插件目录放到一个固定路径，例如 `<project-root>/dsh-workbench/plugins/dsh-workbench-shell` 或真实工作区中的 `.../dsh-workbench-shell`。
2. 在 `~/.dsh/profiles/desktop/package.json` 的 `dependencies` 中加入：

   ```json
   "@local/dsh-workbench-shell": "link:<插件绝对路径>"
   ```

3. 在同文件的 `dsh.profile.bundles` 中加入 `@local/dsh-workbench-shell`。
4. 如果需要同时恢复 `cordis.patch.yml`，请与私有仓库 `mac/config/profile/cordis.patch.yml` 对照合并，而不是整文件覆盖。
5. 启动/重载 DSH Desktop，先在空闲窗口操作；不要在会话执行中重载。

示例：`examples/mac-profile-package.example.json`。

### 需要配置的占位符

公开源码中的占位值：

- 发包人/legacy/维护者/剪辑项目/云端维护者 `sessionId`（搜索 `session-REPLACE-WITH-`）；
- 用户目录路径 `/Users/your-user/...`；
- 版本库面板中的仓库 URL 如需改指向自己的仓库也要替换。

真实值请从私有仓库恢复，或按当前 DSH 会话列表填入。

## 3. 云端插件

源码目录：`dsh-workbench/plugins/dsh-workbench-shell-cloud/`，或私有仓库真实版 `cloud/plugin/`。

云端部署要点（与验证过的 DSH `0.2.2-rc.5` 一致）：

- 云端 profile 是 `/home/dsh/.dsh/profiles/web`。
- 依赖使用 `link:<云端插件目录>`，例如 `/home/dsh/dsh-plugins/dsh-workbench-shell-cloud`。
- 插件当前 Host 为 no-op；维护者绑定来自 Client 本地显式配置。
- 安装/更新/重启属于云端维护者操作，必须先确认没有活动会话。本仓库的脚本不会自动重启云端服务。

示例：`examples/cloud-profile-package.example.json`。

## 4. 快照脚本的准备

`scripts/snapshot` 只需要 Python 3.6+ 与 git。它默认读取项目根的私有配置；需要准备：

- `dsh-workbench-private/config/deployment.json`（可参考 `examples/deployment.example.json` 结构）；
- GitHub 主机公钥文件（私有配置 `git.knownHostsFile`），用于 SSH 非交互校验。公钥不是私钥，但仍只放在私有仓库。

如需在云端运行只读采集，见 [CLOUD-WORKER-HANDOFF.md](CLOUD-WORKER-HANDOFF.md)。

## 5. 升级

快照会在每次 `run` 时重新采集插件源码与 profile 配置。升级 DSH 或插件前：

1. 先运行一次快照，保证有可回退 tag；
2. 在空闲窗口升级/重载；
3. 再运行一次快照，核对 manifest 与版本记录。

不要在升级过程中 force push 或改写已有 tag。
