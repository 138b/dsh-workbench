/**
 * Cloud empty Workbench shell.
 *
 * This Client half is deliberately self-contained and read-only: it has no
 * Host storage, no session/workspace services and no Mac identifiers. The
 * shell preserves the Workbench skeleton (control room, three-end dispatcher
 * placeholders, built-in example empty pages, Control maintenance Zone 3 and
 * the 3/4 and sidebar splitters) while showing no real project, session,
 * binding or maintenance log. It creates and attaches nothing.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-workbench-shell-cloud',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = '@local/dsh-workbench-shell-cloud';

    const zh = {
      "wb.title": "工作台",
      "wb.prototype": "真实接入 · 阶段1",
      "wb.close": "关闭",
      "wb.closeEsc": "关闭（Esc）",
      "wb.menu": "工作台",
      "wb.threeEnds": "三端状态",
      "wb.mac": "Mac",
      "wb.windows": "Windows",
      "wb.cloud": "云端",
      "wb.zoneMacDesc": "Mac 端",
      "wb.zoneWindowsDesc": "另一台电脑",
      "wb.zoneCloudDesc": "ECS",
      "wb.notConnected": "未接入",
      "wb.unlinked": "未接入",
      "wb.slice3": "3区",
      "wb.slice4": "4区",
      "wb.longTasks": "长期任务",
      "wb.shortTasks": "短期任务",
      "wb.countLong": "{count} 个长期任务",
      "wb.countShort": "{count} 个短期任务",
      "wb.cloudPlaceholderSection": "占位卡",
      "wb.cloudPlaceholderCount": "{count} 个占位",
      "wb.emptySlot": "短期任务空位",
      "wb.noShort": "暂无短期任务",
      "wb.noShortHint": "云端当前没有独立一次性短期任务；不新建短期任务或 worker。",
      "wb.controlRoom": "控制室",
      "wb.controlRoomDesc": "云端控制室：只接入控制台维护的云端维护 worker 一个真实长期会话；其他卡片为未绑定占位；不读取或复制 Mac 项目/会话数据。",
      "wb.cloudControlRoomNote": "云端空壳：本端=云端；没有真实项目、短期任务、维护日志或 Mac 数据，不自动创建任何内容。",
      "wb.dispatcher": "发包人",
      "wb.dispatcherDesc": "三端发包台；全局发包人 active 在 Mac（静态事实），云端不建立发包人绑定；Mac 真实绑定信息本端不可读取。",
      "wb.cloudDispatcherNote": "发包人只有全局 active（Mac 端）统筹；本端为云端空壳，不建立发包人绑定，三端均未接入。",
      "wb.cloudGlobalActiveNote": "全局发包人 active：Mac 端；本端不参与发包人绑定。",
      "wb.travel": "旅行 Atlas",
      "wb.knowledge": "AI知识地图",
      "wb.resource": "资源库",
      "wb.controlMaintenance": "控制台维护",
      "wb.cloudExampleKind": "示例占位",
      "wb.cloudDispatcherKind": "发包人占位",
      "wb.cloudControlKind": "内置维护页",
      "wb.cloudPlaceholderStatus": "未接入",
      "wb.cloudEmptyPageTitle": "未绑定真实会话",
      "wb.cloudEmptyPageDesc": "云端空壳：此页面只保留 UI 骨架，不绑定真实会话。",
      "wb.cloudEmptyPageHint": "不创建项目、会话或 Workspace；不借用 Mac 数据。",
      "wb.cloudShellNote": "云端空壳：本端=云端；不包含 Mac 数据、真实项目、短期任务或会话，不自动创建任何内容。",
      "wb.chat": "对话",
      "wb.chatCurrent": "4区 · 无主对话（控制室）",
      "wb.chatControlHint": "云端空壳没有主对话。",
      "wb.chatNamed": "4区 · {name}",
      "wb.chatDispatcherNamed": "4区 · {zone}发包人",
      "wb.chatDispatcherHint": "发包人未接入",
      "wb.chatTaskHint": "未绑定真实会话",
      "wb.chatEmptyTitle": "未接入",
      "wb.chatEmptyText": "云端空壳仅保留 UI 骨架，没有真实会话。",
      "wb.cloudShellChatChip": "云端空壳",
      "wb.modifyLongTasks": "修改长期任务",
      "wb.upgradeWorker": "升级现有 worker",
      "wb.addLongProject": "添加长期项目",
      "wb.needMac": "需在 Mac 端操作",
      "wb.dispatcherActionsNote": "修改长期任务、升级 worker、添加长期项目与添加短期任务均需在 Mac 端操作；云端只保留占位骨架。",
      "wb.dispatchBoardTitle": "三端发包台",
      "wb.dispatchBoardDesc": "三端发包台占位骨架：不读取 Mac 的发包人、项目、任务或余额数据；当前全局 active 唯一在 Mac 端，云端不建立发包人绑定，三端均显示未接入/占位。",
      "wb.dispatchCurrent": "当前",
      "wb.dispatchBackup": "备用",
      "wb.dispatchWorkStatus": "工作状态",
      "wb.dispatchGlobalActiveChip": "全局 active（静态）",
      "wb.placeholderStatus": "占位",
      "wb.longProjectsTitle": "长期项目",
      "wb.countLongProjects": "{count} 个长期项目",
      "wb.longProjectsEmpty": "暂无长期项目",
      "wb.longProjectsEmptyHint": "云端空壳不创建长期项目；需在 Mac 端操作。",
      "wb.longProjectSlot": "长期项目空位",
      "wb.usageSectionTitle": "余额 / 用量",
      "wb.balance": "余额",
      "wb.usage": "用量",
      "wb.balanceDesc": "云端占位，不接真实余额",
      "wb.usageDesc": "云端占位，不接真实用量",
      "wb.addShortTask": "添加短期任务",
      "wb.dispatcherActiveBanner": "全局发包人 active：Mac 端（静态事实）；云端不建发包人，本端未接入。",
      "wb.dispatcherFooter": "云端空壳：全局 active 唯一在 Mac 端；本端不创建项目、任务、worker 或发包人绑定，不显示真实余额/用量；需要 Mac 数据或权限的操作已禁用，请到 Mac 端进行。",
      "wb.cloudExampleChatHint": "云端空壳未绑定真实会话。",
      "wb.cloudDispatcherChatHint": "云端空壳未建立发包人绑定。",
      "wb.cloudDispatcherChatError": "发包人未接入",
      "wb.cloudMaintainerBound": "云端维护者已接入：{id}",
      "wb.realSession": "真实会话",
      "wb.simplifiedView": "精简视图",
      "wb.openOfficialView": "官方完整视图",
      "wb.openOfficialViewTitle": "在官方工作区视图中打开该会话",
      "wb.chatRealTarget": "真实会话 · {id}",
      "wb.chatLoading": "正在打开真实会话…",
      "wb.chatLoadOlder": "加载更早消息",
      "wb.chatNoMessages": "这个真实会话还没有消息。",
      "wb.chatSessionMissing": "真实会话不存在或已归档。",
      "wb.chatSessionError": "打开真实会话失败：{message}",
      "wb.chatPromptError": "发送失败：{message}",
      "wb.chatInputPlaceholder": "输入消息发给真实 DSH 会话…",
      "wb.chatInputHint": "Enter 发送，Shift+Enter 换行",
      "wb.chatSend": "发送",
      "wb.chatStop": "停止",
      "wb.chatSending": "发送中…",
      "wb.chatRunning": "运行中",
      "wb.chatUser": "你",
      "wb.chatAssistant": "助手",
      "wb.chatTool": "工具",
      "wb.chatToolError": "工具失败",
      "wb.chatRetry": "重试",
      "wb.chatRealUnavailable": "真实会话不可用",
      "wb.chatLoadOlderError": "加载更早消息失败：{message}",
      "wb.resizeTeamChat": "调整 3/4 区宽度",
      "wb.resizeSidebarLower": "调整工作台与工作区高度",
      "wb.cmPageDesc": "控制台维护 · 云端：云端维护者已接入真实会话；Mac/Windows 未接入；维护日志由云端维护者从现在开始写入。",
      "wb.cmHint": "当前终端为云端；点击终端卡片只筛选日志，不打开远程会话；4 区解析云端维护者绑定并嵌入真实会话。",
      "wb.cmReadOnly": "日志只读显示；每次维护收尾由云端维护者在维护会话中写入带固定标记的结构化记录。",
      "wb.cmConvention": "维护约定：每次维护收尾写一条结构化日志（时间、终端、维护事项、结果、影响范围、详情），并自动关联维护会话。",
      "wb.cmCurrentTerminal": "当前终端：{zone}",
      "wb.cmCurrentTerminalChip": "当前终端",
      "wb.cmMaintainerSession": "维护者会话",
      "wb.cmAccess": "接入状态",
      "wb.cmLastMaintenance": "最近维护",
      "wb.cmLogCount": "最近日志数",
      "wb.cmCountValue": "{count} 条",
      "wb.cmConnected": "已接入",
      "wb.cmNotConnected": "未接入",
      "wb.cmSessionUnavailable": "会话不可用",
      "wb.cmNoBinding": "未绑定维护者",
      "wb.cmFilterTerminal": "终端",
      "wb.cmFilterDate": "日期",
      "wb.cmAllTerminals": "全部终端",
      "wb.cmClearFilters": "清除筛选",
      "wb.cmRefresh": "刷新",
      "wb.cmLogs": "维护日志",
      "wb.cmLogsCountTitle": "{count} 条日志",
      "wb.cmEmpty": "暂无维护日志",
      "wb.cmEmptyUnconnected": "该终端未接入，暂无维护日志",
      "wb.cmEmptyDate": "该日期没有维护日志",
      "wb.cmMatter": "维护事项",
      "wb.cmResult": "结果",
      "wb.cmImpact": "影响范围",
      "wb.cmDetails": "详情",
      "wb.cmOpenSession": "打开维护会话",
      "wb.cmOpenSessionTitle": "在官方视图中打开该日志的维护者会话",
      "wb.cmLoading": "正在读取维护数据…",
      "wb.cmLoadError": "维护数据读取失败：{message}",
      "wb.cmChatTitle": "4区 · {zone}维护者 · {name}",
      "wb.cmChatHint": "当前终端（{zone}）维护者会话",
      "wb.cmChatNoBinding": "当前终端（{zone}）未绑定维护者",
      "wb.cmChatPreparing": "正在读取当前终端维护者…",
      "wb.addProject": "添加长期项目",
      "wb.back": "返回控制室",
      "wb.balanceAccountNote": "云端未接入账号余额/用量；需在 Mac 端查看。",
      "wb.balanceBonus": "赠送钱包",
      "wb.balanceCacheHit": "缓存命中（本月）",
      "wb.balanceHostUnavailable": "Host 连接不可用，请重试",
      "wb.balanceLastReport": "最近上报",
      "wb.balanceLastSuccess": "上次成功",
      "wb.balanceLoading": "读取中…",
      "wb.balanceMonth": "本月用量",
      "wb.balanceNoBalance": "暂无余额数据",
      "wb.balanceNoData": "暂无",
      "wb.balanceOfficialUsage": "官方用量",
      "wb.balanceOfficialUsageTitle": "打开 DeepSeek 官方用量页面",
      "wb.balanceQueryFailed": "余额查询失败",
      "wb.balanceRecharge": "充值钱包",
      "wb.balanceRefresh": "刷新",
      "wb.balanceShared": "共享余额",
      "wb.balanceSharedAccount": "共享账号",
      "wb.balanceSignedOut": "未登录",
      "wb.balanceSignedOutHint": "当前未登录 DeepSeek 账号；登录后点刷新。",
      "wb.balanceStale": "刷新失败，显示上次成功数据",
      "wb.balanceSubject": "主体",
      "wb.balanceToday": "今日用量",
      "wb.balanceTotal": "总计",
      "wb.balanceUsage": "余额与用量",
      "wb.balanceUsageEvents": "usage 事件 {count}",
      "wb.balanceUsageFailed": "用量读取失败",
      "wb.balanceUsageNote": "云端不接入真实账号余额/用量；以上字段均为未接入占位。",
      "wb.balanceUsagePartial": "{count} 个会话日志无法读取，统计未包含",
      "wb.balanceUsageSessions": "{count} 个会话",
      "wb.candidateShell": "已绑定真实会话",
      "wb.cmCollapse": "收起",
      "wb.cmCollapseLog": "收起维护日志",
      "wb.cmExpand": "展开",
      "wb.cmExpandLog": "展开维护日志",
      "wb.cmUiName": "控制台维护",
      "wb.currentDispatcher": "当前发包人",
      "wb.dispatcherBody": "Mac 发包人使用真实 DSH 会话；云端不建立发包人绑定；余额/用量/长期项目/短期任务以本端实际数据为准或显示未接入。",
      "wb.dispatcherEmpty": "三端发包台 · 真实会话",
      "wb.dispatcherError": "发包人会话绑定失败：{message}",
      "wb.dispatcherPreparing": "正在准备真实发包人会话…",
      "wb.dispatcherRetry": "重试绑定",
      "wb.editLongTask": "修改长期任务",
      "wb.folderPrefix": "文件夹 · {folder}",
      "wb.folderUnset": "未设置文件夹",
      "wb.genericLongEmpty": "未命名长期任务",
      "wb.layoutChatWorkspace": "对话 + 工作区",
      "wb.layoutCustom": "自定义",
      "wb.layoutDefaultThree": "默认三区",
      "wb.layoutDocWorkspace": "文档 + 工作区",
      "wb.layoutMinimal": "极简空壳",
      "wb.layoutSingleFocus": "单列聚焦",
      "wb.layoutThreeColumn": "三列看板",
      "wb.layoutTwoColumn": "双列对照",
      "wb.longTaskEmpty": "长期任务 · 未绑定真实会话",
      "wb.notBound": "未绑定",
      "wb.pendingCandidate": "本轮未接入",
      "wb.projectCardKind": "长期项目 · {layout}",
      "wb.queueEmptyHint": "云端当前没有独立一次性短期任务；本端不创建短期任务或 worker。",
      "wb.realSessionBound": "已绑定真实会话",
      "wb.realSessionUnbound": "未绑定真实会话",
      "wb.removeShort": "移除",
      "wb.removeShortAria": "移除短期任务「{name}」",
      "wb.shellNote": "云端只接入控制台维护的维护 worker 一个真实会话 · Mac/Windows 未接入 · 余额与用量未接入/占位",
      "wb.shortColName": "任务名",
      "wb.shortColReceipt": "最近回执",
      "wb.shortColStatus": "状态",
      "wb.shortColTarget": "目标区",
      "wb.shortOpenHint": "点击仅把 4 区切换到该 worker 的真实对话（3 区留在发包人），不会新建会话或任务卡。",
      "wb.shortReceiptAssistant": "真实会话 assistant：{text}",
      "wb.shortReceiptNone": "暂无回执",
      "wb.shortReceiptReal": "见 4 区真实对话",
      "wb.shortReceiptUnavailable": "会话不可用，无法读取回执",
      "wb.shortReceiptWait": "等待 assistant 输出…",
      "wb.shortStatusAborted": "已取消",
      "wb.shortStatusArchived": "已归档",
      "wb.shortStatusBlocked": "已阻塞",
      "wb.shortStatusCompleted": "已完成",
      "wb.shortStatusDispatched": "已派发",
      "wb.shortStatusFailed": "失败",
      "wb.shortStatusIdle": "会话空闲",
      "wb.shortStatusMissing": "会话不可用",
      "wb.shortStatusRunning": "运行中",
      "wb.shortStatusWaiting": "待审批",
      "wb.shortSyncArchiveFailed": "已与宿主同步，但归档已移除短期任务的 worker 会话失败：{name}（{message}）。请检查原生 Workspace 中的该会话。",
      "wb.shortTargetUnset": "未指定",
      "wb.shortTaskList": "短期任务列表",
      "wb.source": "来源",
      "wb.standby": "备用",
      "wb.workIdle": "空闲（真实会话）",
      "wb.workOnDuty": "值守中（真实会话）",
      "wb.workState": "工作状态：{state}",
      "wb.zoneActiveHint": "全局发包人 active：{zone}（静态事实）；云端未建立发包人绑定。",
      "wb.zoneBoard": "三端发包台",
      "wb.zoneBoardHint": "三端卡片按统一结构展示；云端只读全局 active 的 Mac 静态事实，不读取 Mac 真实发包人绑定；Windows/云端未接入。",
      "wb.zoneUnboundHint": "本轮未接入",
      "wb.cloudBalanceUnavailable": "云端未接入账号余额/用量；需在 Mac 端查看",
      "wb.cloudMacBindingUnreadable": "Mac 真实发包人绑定云端不可读取",
      "wb.cloudMacOnly": "需在 Mac 端操作",
      "wb.cloudNotConnected": "云端未接入",
    };

    const en = {
      "wb.title": "Workbench",
      "wb.prototype": "Real integration · phase 1",
      "wb.close": "Close",
      "wb.closeEsc": "Close (Esc)",
      "wb.menu": "Workbench",
      "wb.threeEnds": "Three-terminal status",
      "wb.mac": "Mac",
      "wb.windows": "Windows",
      "wb.cloud": "Cloud",
      "wb.zoneMacDesc": "Mac side",
      "wb.zoneWindowsDesc": "Another computer",
      "wb.zoneCloudDesc": "ECS",
      "wb.notConnected": "Not connected",
      "wb.unlinked": "Not connected",
      "wb.slice3": "Zone 3",
      "wb.slice4": "Zone 4",
      "wb.longTasks": "Long-term tasks",
      "wb.shortTasks": "Short-term tasks",
      "wb.countLong": "{count} long-term tasks",
      "wb.countShort": "{count} short-term tasks",
      "wb.cloudPlaceholderSection": "Placeholder cards",
      "wb.cloudPlaceholderCount": "{count} placeholders",
      "wb.emptySlot": "Short-task slot",
      "wb.noShort": "No short-term tasks",
      "wb.noShortHint": "The cloud has no standalone one-shot short-term tasks; this side creates no short-term task or worker.",
      "wb.controlRoom": "Control room",
      "wb.controlRoomDesc": "Cloud control room: only the Control maintenance cloud worker is a real long-term session; other cards are unbound placeholders; Mac projects/sessions are neither read nor copied.",
      "wb.cloudControlRoomNote": "Cloud empty shell: local=cloud; no real projects, short tasks, maintenance logs or Mac data; nothing is created automatically.",
      "wb.dispatcher": "Dispatcher",
      "wb.dispatcherDesc": "Three-end dispatch board; the global active dispatcher is on Mac (static fact) and the cloud creates no dispatcher binding; the Mac real binding is not readable from this side.",
      "wb.cloudDispatcherNote": "Only the global active dispatcher on Mac coordinates; this cloud shell binds no dispatcher and all three terminals are not connected.",
      "wb.cloudGlobalActiveNote": "Global active dispatcher: Mac; this shell does not participate in dispatcher binding.",
      "wb.travel": "Travel Atlas",
      "wb.knowledge": "AI knowledge map",
      "wb.resource": "Resource library",
      "wb.controlMaintenance": "Control maintenance",
      "wb.cloudExampleKind": "Example placeholder",
      "wb.cloudDispatcherKind": "Dispatcher placeholder",
      "wb.cloudControlKind": "Built-in maintenance page",
      "wb.cloudPlaceholderStatus": "Not connected",
      "wb.cloudEmptyPageTitle": "No real session bound",
      "wb.cloudEmptyPageDesc": "Cloud empty shell: this page only keeps the UI skeleton and binds no real session.",
      "wb.cloudEmptyPageHint": "No project, session or Workspace is created; no Mac data is used.",
      "wb.cloudShellNote": "Cloud empty shell: local=cloud; no Mac data, real projects, short tasks or sessions; nothing is created automatically.",
      "wb.chat": "Chat",
      "wb.chatCurrent": "Zone 4 · No conversation (control room)",
      "wb.chatControlHint": "The cloud empty shell has no main conversation.",
      "wb.chatNamed": "Zone 4 · {name}",
      "wb.chatDispatcherNamed": "Zone 4 · {zone} dispatcher",
      "wb.chatDispatcherHint": "Dispatcher is not connected",
      "wb.chatTaskHint": "No real session bound",
      "wb.chatEmptyTitle": "Not connected",
      "wb.chatEmptyText": "The cloud empty shell only keeps the UI skeleton; there is no real session.",
      "wb.cloudShellChatChip": "Cloud empty shell",
      "wb.modifyLongTasks": "Edit long tasks",
      "wb.upgradeWorker": "Upgrade existing worker",
      "wb.addLongProject": "Add long project",
      "wb.needMac": "Do this on the Mac side",
      "wb.dispatcherActionsNote": "Editing long tasks, upgrading a worker, adding a long project or adding a short task must be done on the Mac side; the cloud keeps only the placeholder skeleton.",
      "wb.dispatchBoardTitle": "Three-terminal dispatch board",
      "wb.dispatchBoardDesc": "Dispatch board placeholder: no Mac dispatcher, project, task or balance data is read. The only global active is on Mac; the cloud creates no dispatcher binding and all three terminals show not connected / placeholder.",
      "wb.dispatchCurrent": "Current",
      "wb.dispatchBackup": "Backup",
      "wb.dispatchWorkStatus": "Work status",
      "wb.dispatchGlobalActiveChip": "Global active (static)",
      "wb.placeholderStatus": "Placeholder",
      "wb.longProjectsTitle": "Long projects",
      "wb.countLongProjects": "{count} long projects",
      "wb.longProjectsEmpty": "No long projects",
      "wb.longProjectsEmptyHint": "The cloud empty shell creates no long projects; do this on the Mac side.",
      "wb.longProjectSlot": "Long project slot",
      "wb.usageSectionTitle": "Balance / usage",
      "wb.balance": "Balance",
      "wb.usage": "Usage",
      "wb.balanceDesc": "Cloud placeholder; no real balance",
      "wb.usageDesc": "Cloud placeholder; no real usage",
      "wb.addShortTask": "Add short task",
      "wb.dispatcherActiveBanner": "Global dispatcher active: Mac (static fact); the cloud creates no dispatcher and is not connected.",
      "wb.dispatcherFooter": "Cloud empty shell: the only global active is on Mac; this side creates no project, task, worker or dispatcher binding and shows no real balance/usage; actions needing Mac data or permission are disabled and must be done on Mac.",
      "wb.cloudExampleChatHint": "The cloud empty shell binds no real session.",
      "wb.cloudDispatcherChatHint": "The cloud empty shell has no dispatcher binding.",
      "wb.cloudDispatcherChatError": "Dispatcher is not connected",
      "wb.cloudMaintainerBound": "Cloud maintainer connected: {id}",
      "wb.realSession": "Real session",
      "wb.simplifiedView": "Simplified view",
      "wb.openOfficialView": "Official full view",
      "wb.openOfficialViewTitle": "Open this session in the official workspace view",
      "wb.chatRealTarget": "Real session · {id}",
      "wb.chatLoading": "Opening the real session…",
      "wb.chatLoadOlder": "Load older messages",
      "wb.chatNoMessages": "This real session has no messages yet.",
      "wb.chatSessionMissing": "The real session is missing or archived.",
      "wb.chatSessionError": "Failed to open the real session: {message}",
      "wb.chatPromptError": "Send failed: {message}",
      "wb.chatInputPlaceholder": "Type a message for the real DSH session…",
      "wb.chatInputHint": "Enter to send, Shift+Enter for a new line",
      "wb.chatSend": "Send",
      "wb.chatStop": "Stop",
      "wb.chatSending": "Sending…",
      "wb.chatRunning": "Running",
      "wb.chatUser": "You",
      "wb.chatAssistant": "Assistant",
      "wb.chatTool": "Tool",
      "wb.chatToolError": "Tool failed",
      "wb.chatRetry": "Retry",
      "wb.chatRealUnavailable": "Real session unavailable",
      "wb.chatLoadOlderError": "Failed to load older messages: {message}",
      "wb.resizeTeamChat": "Resize Zone 3 / Zone 4",
      "wb.resizeSidebarLower": "Resize Workbench / Workspace sections",
      "wb.cmPageDesc": "Control maintenance · Cloud: the Cloud maintainer is connected to a real session; Mac/Windows are not connected; maintenance logs are written by the Cloud maintainer from now on.",
      "wb.cmHint": "This terminal is Cloud. Clicking a terminal card only filters logs and never opens a remote session; Zone 4 resolves the Cloud maintainer binding and embeds the real session.",
      "wb.cmReadOnly": "The log is read-only; at the end of each maintenance the Cloud maintainer writes one structured record with a fixed marker in the maintainer session.",
      "wb.cmConvention": "Maintenance convention: at the end of every maintenance write one structured record (time, terminal, matter, result, impact, details) with an automatic maintainer-session link.",
      "wb.cmCurrentTerminal": "Current terminal: {zone}",
      "wb.cmCurrentTerminalChip": "Current terminal",
      "wb.cmMaintainerSession": "Maintainer session",
      "wb.cmAccess": "Connection",
      "wb.cmLastMaintenance": "Last maintenance",
      "wb.cmLogCount": "Recent logs",
      "wb.cmCountValue": "{count}",
      "wb.cmConnected": "Connected",
      "wb.cmNotConnected": "Not connected",
      "wb.cmSessionUnavailable": "Session unavailable",
      "wb.cmNoBinding": "No maintainer bound",
      "wb.cmFilterTerminal": "Terminal",
      "wb.cmFilterDate": "Date",
      "wb.cmAllTerminals": "All terminals",
      "wb.cmClearFilters": "Clear filters",
      "wb.cmRefresh": "Refresh",
      "wb.cmLogs": "Maintenance log",
      "wb.cmLogsCountTitle": "{count} logs",
      "wb.cmEmpty": "No maintenance logs",
      "wb.cmEmptyUnconnected": "This terminal is not connected; no maintenance logs",
      "wb.cmEmptyDate": "No maintenance logs on this date",
      "wb.cmMatter": "Matter",
      "wb.cmResult": "Result",
      "wb.cmImpact": "Impact",
      "wb.cmDetails": "Details",
      "wb.cmOpenSession": "Open maintainer session",
      "wb.cmOpenSessionTitle": "Open this log's maintainer session in the official view",
      "wb.cmLoading": "Loading maintenance data…",
      "wb.cmLoadError": "Failed to load maintenance data: {message}",
      "wb.cmChatTitle": "Zone 4 · {zone} maintainer · {name}",
      "wb.cmChatHint": "Maintainer session for this terminal ({zone})",
      "wb.cmChatNoBinding": "This terminal ({zone}) has no maintainer bound",
      "wb.cmChatPreparing": "Loading this terminal's maintainer…",
      "wb.addProject": "Add long-term project",
      "wb.back": "Back to control room",
      "wb.balanceAccountNote": "Cloud account balance/usage is not connected; view it on Mac.",
      "wb.balanceBonus": "Bonus wallet",
      "wb.balanceCacheHit": "Cache hit (month)",
      "wb.balanceHostUnavailable": "Host connection unavailable; please retry",
      "wb.balanceLastReport": "Last report",
      "wb.balanceLastSuccess": "Last success",
      "wb.balanceLoading": "Loading…",
      "wb.balanceMonth": "This month",
      "wb.balanceNoBalance": "No wallet data",
      "wb.balanceNoData": "No data",
      "wb.balanceOfficialUsage": "Official usage",
      "wb.balanceOfficialUsageTitle": "Open the official DeepSeek usage page",
      "wb.balanceQueryFailed": "Balance query failed",
      "wb.balanceRecharge": "Recharge wallet",
      "wb.balanceRefresh": "Refresh",
      "wb.balanceShared": "Shared balance",
      "wb.balanceSharedAccount": "Shared account",
      "wb.balanceSignedOut": "Signed out",
      "wb.balanceSignedOutHint": "No DeepSeek account is signed in; sign in and refresh.",
      "wb.balanceStale": "Refresh failed; showing the last successful data",
      "wb.balanceSubject": "Zone",
      "wb.balanceToday": "Today",
      "wb.balanceTotal": "Total",
      "wb.balanceUsage": "Balance & usage",
      "wb.balanceUsageEvents": "{count} usage events",
      "wb.balanceUsageFailed": "Usage read failed",
      "wb.balanceUsageNote": "Real cloud account balance/usage is not connected; all fields above are placeholders.",
      "wb.balanceUsagePartial": "{count} session log(s) could not be read and are not included",
      "wb.balanceUsageSessions": "{count} sessions",
      "wb.candidateShell": "Real session bound",
      "wb.cmCollapse": "Collapse",
      "wb.cmCollapseLog": "Collapse maintenance log",
      "wb.cmExpand": "Expand",
      "wb.cmExpandLog": "Expand maintenance log",
      "wb.cmUiName": "Control maintenance",
      "wb.currentDispatcher": "Current dispatcher",
      "wb.dispatcherBody": "The Mac dispatcher uses a real DSH session; the cloud creates no dispatcher binding; balance/usage/long-term projects/short-term tasks use this side's real data or show not connected.",
      "wb.dispatcherEmpty": "Three-end dispatch board · real session",
      "wb.dispatcherError": "Dispatcher session binding failed: {message}",
      "wb.dispatcherPreparing": "Preparing the real dispatcher session…",
      "wb.dispatcherRetry": "Retry binding",
      "wb.editLongTask": "Edit long-term task",
      "wb.folderPrefix": "Folder · {folder}",
      "wb.folderUnset": "No folder set",
      "wb.genericLongEmpty": "Unnamed long-term task",
      "wb.layoutChatWorkspace": "Chat + workspace",
      "wb.layoutCustom": "Custom",
      "wb.layoutDefaultThree": "Default three-zone",
      "wb.layoutDocWorkspace": "Document + workspace",
      "wb.layoutMinimal": "Minimal shell",
      "wb.layoutSingleFocus": "Single-column focus",
      "wb.layoutThreeColumn": "Three-column board",
      "wb.layoutTwoColumn": "Two-column compare",
      "wb.longTaskEmpty": "Long-term task · no real session bound",
      "wb.notBound": "Not bound",
      "wb.pendingCandidate": "Not connected this round",
      "wb.projectCardKind": "Long-term project · {layout}",
      "wb.queueEmptyHint": "The cloud has no standalone one-shot short-term tasks; this side creates no short-term task or worker.",
      "wb.realSessionBound": "Real session bound",
      "wb.realSessionUnbound": "No real session bound",
      "wb.removeShort": "Remove",
      "wb.removeShortAria": "Remove short-term task “{name}”",
      "wb.shellNote": "The cloud connects only the Control maintenance maintainer worker as a real session · Mac/Windows not connected · balance and usage not connected/placeholders",
      "wb.shortColName": "Task name",
      "wb.shortColReceipt": "Latest receipt",
      "wb.shortColStatus": "Status",
      "wb.shortColTarget": "Target zone",
      "wb.shortOpenHint": "Clicking only switches Zone 4 to this worker’s real conversation (Zone 3 stays on the dispatcher); it does not create a session or task card.",
      "wb.shortReceiptAssistant": "Real-session assistant: {text}",
      "wb.shortReceiptNone": "No receipts yet",
      "wb.shortReceiptReal": "See the real conversation in Zone 4",
      "wb.shortReceiptUnavailable": "Session unavailable; receipt unavailable",
      "wb.shortReceiptWait": "Waiting for assistant output…",
      "wb.shortStatusAborted": "Cancelled",
      "wb.shortStatusArchived": "Archived",
      "wb.shortStatusBlocked": "Blocked",
      "wb.shortStatusCompleted": "Completed",
      "wb.shortStatusDispatched": "Dispatched",
      "wb.shortStatusFailed": "Failed",
      "wb.shortStatusIdle": "Session idle",
      "wb.shortStatusMissing": "Session unavailable",
      "wb.shortStatusRunning": "Running",
      "wb.shortStatusWaiting": "Pending approval",
      "wb.shortSyncArchiveFailed": "Synced with the Host, but archiving the worker session of a removed short-term task failed: {name} ({message}). Check that session in the native Workspace.",
      "wb.shortTargetUnset": "Unspecified",
      "wb.shortTaskList": "Short-term task list",
      "wb.source": "Source",
      "wb.standby": "Standby",
      "wb.workIdle": "Idle (real session)",
      "wb.workOnDuty": "On duty (real session)",
      "wb.workState": "Work state: {state}",
      "wb.zoneActiveHint": "Global dispatcher active: {zone} (static fact); the cloud has no dispatcher binding.",
      "wb.zoneBoard": "Three-end dispatch board",
      "wb.zoneBoardHint": "The three-end cards use the unified structure; the cloud reads only the static fact that the global active is on Mac and does not read the Mac dispatcher binding; Windows/Cloud are not connected.",
      "wb.zoneUnboundHint": "Not connected this round",
      "wb.cloudBalanceUnavailable": "Cloud account balance/usage is not connected; view on Mac",
      "wb.cloudMacBindingUnreadable": "Mac dispatcher binding is not readable from cloud",
      "wb.cloudMacOnly": "Do this on the Mac side",
      "wb.cloudNotConnected": "Not connected on cloud",
    };

    let localeT = (key) => key;
    const SESSION_SOURCE = 'workbenchShellCloud';
    let runtime = null;
    function T(key, vars) {
      let value = localeT(key);
      if (value == null) value = key;
      if (vars) {
        for (const name of Object.keys(vars)) {
          value = value.split('{' + name + '}').join(String(vars[name]));
        }
      }
      return value;
    }

    function errorMessage(error) {
      if (error && error.rpcError && error.rpcError.message) return error.rpcError.message;
      if (error && error.error && error.error.message) return error.error.message;
      if (error && typeof error.message === 'string' && error.message) return error.message;
      if (typeof error === 'string' && error) return error;
      return 'unknown error';
    }

    const ZONES = [
      { id: 'mac', nameKey: 'wb.mac', descKey: 'wb.zoneMacDesc', color: 'var(--dsw-alias-state-business-primary)' },
      { id: 'windows', nameKey: 'wb.windows', descKey: 'wb.zoneWindowsDesc', color: 'var(--dsw-alias-state-warn-primary)' },
      { id: 'cloud', nameKey: 'wb.cloud', descKey: 'wb.zoneCloudDesc', color: 'var(--dsw-alias-state-success-primary)' }
    ];

    const CONTROL_ROOM_SIDEBAR_ITEM = {
      id: 'control-room',
      nameKey: 'wb.controlRoom',
      icon: '控',
      color: 'var(--dsw-alias-state-business-primary)',
      kind: 'control-room'
    };

    const CLOUD_LONG_ITEMS = [
      {
        id: 'dispatcher',
        nameKey: 'wb.dispatcher',
        icon: '发',
        color: 'var(--dsw-alias-state-done-primary)',
        kind: 'dispatcher'
      },
      {
        id: 'travel',
        nameKey: 'wb.travel',
        icon: '旅',
        color: 'var(--dsw-alias-state-success-primary)',
        kind: 'example'
      },
      {
        id: 'knowledge',
        nameKey: 'wb.knowledge',
        icon: 'AI',
        color: 'var(--dsw-alias-state-warn-primary)',
        kind: 'example'
      },
      {
        id: 'resource',
        nameKey: 'wb.resource',
        icon: '资',
        color: 'var(--dsw-alias-link)',
        kind: 'example'
      },
      {
        id: 'control-maintenance',
        nameKey: 'wb.controlMaintenance',
        icon: '护',
        color: 'var(--dsw-alias-state-warn-primary)',
        kind: 'maintenance'
      }
    ];

    const CLOUD_MAINTENANCE = {
      version: 1,
      currentZone: 'cloud',
      bindings: {
        mac: null,
        windows: null,
        cloud: {
          sessionId: 'session-REPLACE-WITH-CLOUD-MAINTENANCE-SESSION-ID',
          role: 'maintainer',
          createdAt: 0,
          updatedAt: 0
        }
      },
      logs: []
    };

    const CLOUD_MAINTENANCE_SNAPSHOT = {
      phase: 'ready',
      value: CLOUD_MAINTENANCE,
      error: '',
      reload: () => {}
    };

    const SIDEBAR_LOWER_MIN = 150;
    const SIDEBAR_LOWER_DEFAULT = 260;
    const PLUGIN_REGION_MIN = 100;
    const PLUGIN_REGION_DEFAULT = 160;
    const WORKSPACE_REGION_MIN = 180;
    const SECTION_TOP_GAP = 8;
    const PLUGIN_SPLITTER_HEIGHT = 8;
    const SIDEBAR_UPPER_MIN = PLUGIN_REGION_MIN + WORKSPACE_REGION_MIN
      + SECTION_TOP_GAP + PLUGIN_SPLITTER_HEIGHT;
    const CHAT_MIN = 280;
    const MAIN_MIN = 360;
    const CHAT_MAX_RATIO = 0.7;
    const SPLITTER_WIDTH = 7;
    const LAYOUT_KEY = 'dsh.workbenchShell.cloud.layout.v1';

    const css = `
      .wb-side{display:flex;flex-direction:column;flex:1 1 100%;width:100%;min-width:0;max-width:100%;box-sizing:border-box;overflow:hidden;padding:4px 0 10px;color:var(--dsw-alias-label-secondary);font:inherit}
      .wb-side-compact{flex:0 0 auto;width:auto;max-width:none;padding:0}
      .wb-side-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;padding:8px 8px 6px;font-size:12px;letter-spacing:.01em}
      .wb-side-title{font-weight:600;color:var(--dsw-alias-label-secondary)}
      .wb-side-head-actions{display:flex;align-items:center;gap:6px;flex:none}
      .wb-side-badge{flex:none;font-size:10px;padding:1px 6px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .wb-side-add{display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:15px;line-height:1;cursor:pointer}
      .wb-side-add:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent)}
      .wb-side-list{display:flex;flex:1;flex-direction:column;gap:2px;min-height:0;overflow-y:auto}
      .wb-side-row{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:7px 8px;border:0;border-radius:var(--dsw-radius-md,12px);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:14px;line-height:1.3;text-align:left;cursor:pointer}
      .wb-side-row:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
      .wb-side-row.is-active{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
      .wb-side-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:20px;height:20px;border-radius:6px;background:color-mix(in srgb,var(--wb-item-color,var(--dsw-alias-state-business-primary)) 16%,transparent);color:var(--dsw-alias-label-primary);font-size:10px;font-weight:700;line-height:1}
      .wb-side-open{display:flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--dsw-radius-md,12px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:18px;line-height:1;cursor:pointer}
      .wb-side-open:hover{background:var(--dsw-alias-interactive-bg-hover)}
      .wb-overlay{position:absolute;inset:0;z-index:78;box-sizing:border-box;pointer-events:auto;background:var(--dsw-alias-bg-base);border-left:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);font-family:inherit;text-align:left;outline:none}
      .wb-shell{display:flex;flex-direction:column;width:100%;height:100%;min-height:0;background:radial-gradient(circle at 16% 0%,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 42%),var(--dsw-alias-bg-base)}
      .wb-top{display:flex;align-items:center;gap:14px;height:54px;padding:0 20px;box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);flex:none}
      .wb-brand{display:flex;align-items:center;gap:9px;min-width:0;font-size:14px;font-weight:600;white-space:nowrap}
      .wb-brand-icon{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:15px}
      .wb-pill{font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,transparent);border-radius:999px;padding:2px 7px}
      .wb-zones{display:flex;align-items:center;gap:7px;margin-left:auto;min-width:0}
      .wb-zone{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .wb-zone.is-active{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);color:var(--dsw-alias-label-primary)}
      .wb-zone-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--wb-zone-color,var(--dsw-alias-state-idle-primary));flex:none}
      .wb-close{display:flex;align-items:center;justify-content:center;width:30px;height:30px;margin-left:4px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:18px;line-height:1;cursor:pointer;flex:none}
      .wb-close:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
      .wb-body{display:flex;flex:1;min-height:0;min-width:0}
      .wb-main{flex:1;min-width:0;min-height:0;overflow:auto;padding:26px 30px 34px}
      .wb-chat{display:flex;flex-direction:column;flex:none;width:var(--wb-chat-width,clamp(280px,27vw,410px));min-width:0;background:var(--dsw-alias-bg-layer-1)}
      .wb-chat-head{display:flex;flex-direction:column;gap:5px;padding:18px 20px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}
      .wb-chat-title-row{display:flex;align-items:center;gap:8px}
      .wb-chat-title{font-size:16px;font-weight:600}
      .wb-chat-label{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.4}
      .wb-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:999px;font-size:10px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .wb-chip-accent{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent)}
      .wb-chip-real{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 36%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent)}
      .wb-chip-warn{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 40%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent)}
      .wb-chat-session{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-chat-official{margin-left:auto;padding:3px 9px;font-size:11px;white-space:nowrap}
      .wb-chat-body{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:24px;text-align:center;min-height:0;overflow:auto}
      .wb-chat-empty-icon{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:14px;border:1px dashed var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);font-size:18px;background:var(--dsw-alias-bg-layer-2)}
      .wb-chat-empty-title{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wb-chat-empty-text{max-width:260px;font-size:12px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
      .wb-composer{display:flex;align-items:center;gap:8px;margin:14px 16px 16px;padding:10px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:12px;opacity:.75;flex:none}
      .wb-composer-send{margin-left:auto;display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:12px}
      .wb-chat-body.wb-chat-transcript{align-items:stretch;justify-content:flex-start;gap:10px;padding:14px 14px 10px;text-align:left}
      .wb-chat-older{align-self:center;flex:none;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;padding:4px 10px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
      .wb-chat-older:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
      .wb-chat-older:disabled{opacity:.6;cursor:default}
      .wb-msg{display:flex;flex-direction:column;gap:4px;min-width:0;max-width:100%}
      .wb-msg-role{font-size:10px;line-height:1.2;color:var(--dsw-alias-label-tertiary);letter-spacing:.02em}
      .wb-msg-text{max-width:94%;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:12px;line-height:1.55;text-align:left;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere}
      .wb-msg-user{align-items:flex-end}
      .wb-msg-user .wb-msg-text{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,transparent)}
      .wb-msg-assistant{align-items:flex-start}
      .wb-msg-assistant .wb-msg-text{background:var(--dsw-alias-bg-layer-2)}
      .wb-msg.is-live .wb-msg-text{border-style:dashed}
      .wb-msg-tool,.wb-msg-tool-error{flex-direction:row;align-items:center;gap:6px}
      .wb-msg-tool .wb-msg-role,.wb-msg-tool-error .wb-msg-role{flex:none}
      .wb-msg-tool .wb-msg-text,.wb-msg-tool-error .wb-msg-text{max-width:100%;padding:3px 8px;border-radius:999px;font-size:10px;line-height:1.4;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}
      .wb-msg-tool-error .wb-msg-text{color:var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary));border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary)) 35%,transparent)}
      .wb-chat-status{margin:0 16px 4px;font-size:10px;line-height:1.4;color:var(--dsw-alias-state-business-primary);flex:none}
      .wb-chat-send-error{margin:0 16px 4px;font-size:11px;line-height:1.5;color:var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary));flex:none}
      .wb-chat-composer-real{display:flex;align-items:flex-end;gap:6px;margin:10px 14px 14px;padding:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);flex:none}
      .wb-chat-composer-real:focus-within{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 50%,transparent)}
      .wb-chat-input{flex:1;min-width:0;min-height:34px;max-height:120px;box-sizing:border-box;border:0;outline:none;padding:2px 0;resize:vertical;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.5}
      .wb-chat-input::placeholder{color:var(--dsw-alias-label-tertiary)}
      .wb-chat-composer-actions{display:flex;align-items:center;gap:4px;flex:none;padding-bottom:2px}
      .wb-chat-send,.wb-chat-action{display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1;cursor:pointer}
      .wb-chat-send{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent)}
      .wb-chat-send:hover:not(:disabled),.wb-chat-action:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
      .wb-chat-send:disabled{opacity:.45;cursor:not-allowed}
      .wb-page{display:flex;flex-direction:column;min-height:100%}
      .wb-page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:20px}
      .wb-page-heading{min-width:0}
      .wb-page-head-actions{display:flex;align-items:center;gap:8px;flex:none;flex-wrap:wrap}
      .wb-page-title-row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
      .wb-page-title{font-size:26px;line-height:1.2;font-weight:650;letter-spacing:-.02em;margin:0}
      .wb-page-sub{margin:8px 0 0;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .wb-area-tag{display:inline-flex;align-items:center;justify-content:center;padding:1px 6px;border-radius:5px;font-size:10px;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,transparent)}
      .wb-overview{display:grid;grid-template-columns:minmax(0,1fr) 225px;gap:18px;align-items:start}
      .wb-long-section{min-width:0}
      .wb-section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}
      .wb-section-head h2{margin:0;font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wb-section-count{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;position:relative}
      .wb-card{display:flex;flex-direction:column;justify-content:space-between;gap:15px;width:100%;min-height:145px;box-sizing:border-box;padding:15px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s ease,transform .15s ease}
      .wb-long-card{touch-action:none;user-select:none;-webkit-user-select:none}
      .wb-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent);transform:translateY(-1px)}
      .wb-card-grid.is-sorting .wb-card:hover{transform:none}
      .wb-card.wb-card-placeholder{border-style:dashed;border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 40%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,var(--dsw-alias-bg-base));box-shadow:none;cursor:grabbing;pointer-events:none}
      .wb-card.wb-drag-float{position:fixed;z-index:140;pointer-events:none;opacity:.98;cursor:grabbing;border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent);box-shadow:0 18px 42px color-mix(in srgb,var(--dsw-alias-label-primary) 24%,transparent)}
      html[data-wb-card-dragging]{cursor:grabbing}
      html[data-wb-card-dragging] *{cursor:grabbing !important;user-select:none !important;-webkit-user-select:none !important}
      .wb-card-head{display:flex;align-items:center;gap:10px;min-width:0}
      .wb-card-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px;border-radius:9px;background:color-mix(in srgb,var(--wb-item-color,var(--dsw-alias-state-business-primary)) 16%,transparent);color:var(--dsw-alias-label-primary);font-size:13px;font-weight:700}
      .wb-card-title-wrap{display:block;min-width:0}
      .wb-card-name{display:block;font-size:15px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-card-kind{display:block;font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:4px}
      .wb-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-status{display:inline-flex;align-items:center;gap:5px;color:var(--dsw-alias-label-secondary)}
      .wb-status-dot{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--dsw-alias-state-idle-primary)}
      .wb-status.is-bound .wb-status-dot{background:var(--dsw-alias-state-success-primary)}
      .wb-card-zone{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}
      .wb-temp{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:14px;min-width:0}
      .wb-temp-slot{display:flex;align-items:center;justify-content:center;min-height:54px;margin-bottom:10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;color:var(--dsw-alias-label-secondary);font-size:11px;opacity:.75}
      .wb-temp-empty{padding:2px 0}
      .wb-temp-empty-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);margin-bottom:5px}
      .wb-temp-empty-hint{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
      .wb-temp-list{display:flex;flex-direction:column;gap:8px}
      .wb-temp-card{display:flex;flex-direction:column;gap:4px;width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
      .wb-temp-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent)}
      .wb-temp-card.is-active{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 52%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,var(--dsw-alias-bg-base))}
      .wb-temp-card-name{font-size:12px;font-weight:600;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-temp-card-meta{font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-zone-board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:4px 0 18px}
      .wb-zone-card{display:flex;flex-direction:column;width:100%;min-height:132px;box-sizing:border-box;padding:15px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s ease,background-color .15s ease}
      .wb-zone-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent)}
      .wb-zone-card.is-active{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,var(--dsw-alias-bg-layer-1))}
      .wb-zone-card.is-unbound{border-style:dashed}
      .wb-zone-card-head{display:flex;align-items:center;gap:8px;min-width:0}
      .wb-zone-card-dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--wb-zone-color,var(--dsw-alias-state-idle-primary))}
      .wb-zone-card-name{font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-zone-badge{margin-left:auto;flex:none;padding:1px 6px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .wb-zone-badge.is-current{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,transparent)}
      .wb-zone-badge.is-unbound{border-style:dashed}
      .wb-zone-card-desc{font-size:11px;color:var(--dsw-alias-label-secondary);margin-top:4px}
      .wb-zone-card-status{display:flex;flex-direction:column;gap:4px;margin-top:auto;padding-top:18px;font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-zone-card-status strong{font-weight:500;color:var(--dsw-alias-label-primary)}
      .wb-zone-candidate{font-weight:500;color:var(--dsw-alias-label-primary)}
      .wb-zone-work{font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary)}
      .wb-zone-work-hint{font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary);opacity:.85}
      .wb-dispatcher-page .wb-page-head-actions .wb-button{font-size:11px;padding:5px 9px}
      .wb-dispatcher-active{display:flex;align-items:flex-start;gap:8px;margin:4px 0 10px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,var(--dsw-alias-border-l1));border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,var(--dsw-alias-bg-base));font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
      .wb-dispatcher-active-dot{flex:none;width:7px;height:7px;margin-top:4px;border-radius:50%;background:var(--dsw-alias-state-success-primary)}
      .wb-dispatcher-actions-note{margin:0 0 14px;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .wb-section-desc{margin:-4px 0 12px;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
      .wb-section-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .wb-dispatcher-section{margin-bottom:18px}
      .wb-zone-static-chip{display:inline-flex;align-items:center;align-self:flex-start;margin-top:6px;padding:1px 6px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 34%,var(--dsw-alias-border-l1));border-radius:999px;font-size:9px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .wb-zone-status-grid{display:flex;flex-direction:column;gap:4px;margin-top:10px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}
      .wb-zone-status-item{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .wb-zone-status-value{color:var(--dsw-alias-label-primary);font-weight:500}
      .wb-usage-section{margin-bottom:18px}
      .wb-usage-card{cursor:default}
      .wb-usage-card:hover{transform:none;border-color:var(--dsw-alias-border-l1)}
      .wb-dispatcher-projects{margin-bottom:18px}
      .wb-dispatcher-short{margin-bottom:18px}
      .wb-dispatcher-footer{margin-top:18px}
      .wb-queue{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);padding:16px}
      .wb-queue-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}
      .wb-queue-head h2{margin:0;font-size:14px;font-weight:600}
      .wb-queue-head-actions{display:flex;align-items:center;gap:8px;flex:none}
      .wb-queue-empty{display:flex;flex-direction:column;gap:5px;padding:16px;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;text-align:center}
      .wb-queue-empty-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wb-queue-empty-hint{max-width:680px;margin:0 auto;font-size:11px;line-height:1.65;color:var(--dsw-alias-label-secondary)}
      .wb-short-list{display:flex;flex-direction:column;gap:4px}
      .wb-short-row-wrap{display:grid;grid-template-columns:minmax(0,1fr) 54px;gap:8px;align-items:center}
      .wb-short-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(64px,.7fr) minmax(90px,.9fr) minmax(100px,1fr);gap:10px;align-items:center}
      .wb-short-head-row{padding:0 10px 4px;font-size:10px;color:var(--dsw-alias-label-secondary)}
      .wb-short-row{width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;text-align:left;cursor:pointer}
      .wb-short-row:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent)}
      .wb-short-row.is-active{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 52%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,var(--dsw-alias-bg-base))}
      .wb-short-remove{box-sizing:border-box;min-height:38px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
      .wb-short-remove:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-danger-primary,var(--dsw-alias-state-warn-primary)) 48%,transparent);color:var(--dsw-alias-label-primary)}
      .wb-short-remove-head{font-size:10px}
      .wb-short-sync-error{margin:0 0 8px;padding:9px 10px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary) 45%,var(--dsw-alias-border-l1));border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 9%,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);font-size:12px;line-height:1.5}
      .wb-upgrade-state{display:flex;flex-direction:column;gap:4px;padding:14px 10px;border:1px dashed var(--dsw-alias-border-l1);border-radius:9px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.5}
      .wb-upgrade-list{display:flex;flex-direction:column;gap:6px;max-height:260px;overflow:auto;padding:2px}
      .wb-upgrade-candidate{display:flex;flex-direction:column;gap:3px;width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
      .wb-upgrade-candidate:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent)}
      .wb-upgrade-candidate.is-selected{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 60%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,var(--dsw-alias-bg-base))}
      .wb-upgrade-candidate-title{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-upgrade-candidate-meta,.wb-upgrade-candidate-status{font-size:11px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-upgrade-folder{padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);font-size:12px;color:var(--dsw-alias-label-secondary);word-break:break-all}
      .wb-short-cell{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-short-name{font-weight:600}
      .wb-zone-note{font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary);margin:0 0 10px}
      .wb-dispatcher-error{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 14px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary)) 35%,var(--dsw-alias-border-l1));border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary)) 8%,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);font-size:11px;line-height:1.5}
      .wb-empty-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:330px;box-sizing:border-box;margin-top:8px;padding:34px;border:1px dashed var(--dsw-alias-border-l2);border-radius:16px;text-align:center;background:var(--dsw-alias-bg-layer-1)}
      .wb-empty-stage-icon{display:flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:17px;background:color-mix(in srgb,var(--wb-item-color,var(--dsw-alias-state-business-primary)) 16%,transparent);color:var(--dsw-alias-label-primary);font-size:19px;font-weight:700}
      .wb-empty-stage-title{margin:2px 0 0;font-size:16px;font-weight:600}
      .wb-empty-stage-text{max-width:600px;margin:0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
      .wb-button{width:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:6px 11px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
      .wb-button:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent)}
      .wb-button-primary{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent);color:var(--dsw-alias-label-primary)}
      .wb-footer-note{margin-top:14px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);opacity:.8}
      .wb-usage-card{border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-base));padding:16px;margin:0 0 18px}
      .wb-usage-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px}
      .wb-usage-heading{min-width:0}
      .wb-usage-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .wb-usage-title{margin:0;font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .wb-usage-desc{margin:5px 0 0;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .wb-usage-actions{display:flex;align-items:center;gap:6px;flex:none}
      .wb-usage-icon{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;color:var(--dsw-alias-label-tertiary);font:inherit;font-size:13px;line-height:1;cursor:not-allowed;opacity:.65}
      .wb-usage-top{display:grid;grid-template-columns:minmax(170px,220px) minmax(0,1fr);gap:12px}
      .wb-usage-panel{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);padding:12px}
      .wb-usage-balance{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,var(--dsw-alias-bg-base))}
      .wb-usage-label{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-usage-balance-value{margin-top:6px;font-size:22px;font-weight:650;line-height:1.2;letter-spacing:-.01em;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
      .wb-usage-total-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary)}
      .wb-usage-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
      .wb-usage-metric-label{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .wb-usage-metric-value{margin-top:4px;font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
      .wb-usage-subjects{display:flex;flex-direction:column;gap:4px;margin-top:12px;overflow-x:auto}
      .wb-usage-subject-grid{display:grid;grid-template-columns:minmax(78px,1fr) repeat(3,minmax(92px,1fr)) minmax(86px,1fr);gap:10px;align-items:center}
      .wb-usage-subject-head{padding:0 10px 2px;font-size:10px;color:var(--dsw-alias-label-secondary)}
      .wb-usage-subject-row{width:100%;box-sizing:border-box;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base);font-size:12px}
      .wb-usage-subject-name{display:flex;align-items:center;gap:7px;min-width:0;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-usage-subject-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--wb-zone-color,var(--dsw-alias-state-idle-primary))}
      .wb-usage-subject-value{font-size:11px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}
      .wb-usage-note{margin-top:12px;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary);opacity:.85}
      .wb-modal-backdrop{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;padding:24px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 22%,transparent)}
      .wb-modal{display:flex;flex-direction:column;gap:14px;width:min(540px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:20px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 18px 48px color-mix(in srgb,var(--dsw-alias-label-primary) 24%,transparent);outline:none}
      .wb-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
      .wb-modal-title{margin:0;font-size:18px;font-weight:600;line-height:1.3}
      .wb-modal-desc{margin:-6px 0 0;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
      .wb-form{display:flex;flex-direction:column;gap:12px}
      .wb-field{display:flex;flex-direction:column;gap:5px;font-size:12px}
      .wb-field-label{font-weight:600;color:var(--dsw-alias-label-primary)}
      .wb-field-hint{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .wb-check{display:flex;align-items:flex-start;gap:8px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);cursor:pointer}
      .wb-check input{flex:none;margin:2px 0 0;accent-color:var(--dsw-alias-state-business-primary)}
      .wb-input,.wb-select,.wb-textarea{width:100%;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:1.4}
      .wb-input[readonly]{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2)}
      .wb-button:disabled{opacity:.55;cursor:not-allowed}
      .wb-card:disabled{cursor:default;opacity:1}
      .wb-card:disabled:hover{transform:none;border-color:var(--dsw-alias-border-l1)}
      .wb-zone-card:disabled{cursor:default;opacity:1}
      .wb-zone-card:disabled:hover{border-color:var(--dsw-alias-border-l1)}
      .wb-textarea{min-height:84px;resize:vertical}
      .wb-form-error{font-size:12px;line-height:1.5;color:var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary))}
      .wb-modal-actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
      .wb-picker-list{display:flex;flex-direction:column;gap:6px;max-height:260px;overflow:auto;padding-right:2px}
      .wb-picker-row{display:flex;flex-direction:column;gap:4px;width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
      .wb-picker-row:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent)}
      .wb-picker-name{font-size:13px;font-weight:600;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-picker-meta{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-picker-empty{padding:18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;text-align:center;font-size:12px;color:var(--dsw-alias-label-secondary)}
      .wb-splitter{position:relative;flex:none;background:transparent;touch-action:none;user-select:none}
      .wb-splitter::before,.wb-splitter::after{content:'';position:absolute;pointer-events:none;transition:opacity .15s ease,background-color .15s ease,width .15s ease,height .15s ease}
      .wb-splitter::before{background:var(--dsw-alias-border-l1)}
      .wb-splitter::after{top:50%;left:50%;border-radius:999px;background:var(--dsw-alias-border-l2);opacity:.75}
      .wb-splitter-h{width:100%;height:8px;cursor:row-resize}
      .wb-splitter-h::before{top:50%;left:8px;right:8px;height:1px;margin-top:-.5px}
      .wb-splitter-h::after{width:36px;height:3px;margin:-1.5px 0 0 -18px}
      .wb-splitter-v{width:7px;cursor:col-resize}
      .wb-splitter-v::before{top:0;bottom:0;left:50%;width:1px;margin-left:-.5px}
      .wb-splitter-v::after{width:3px;height:38px;margin:-19px 0 0 -1.5px}
      .wb-splitter:hover::before,.wb-splitter.is-dragging::before{background:var(--dsw-alias-state-business-primary)}
      .wb-splitter-h:hover::before,.wb-splitter-h.is-dragging::before{height:2px;margin-top:-1px}
      .wb-splitter-v:hover::before,.wb-splitter-v.is-dragging::before{width:2px;margin-left:-1px}
      .wb-splitter:hover::after,.wb-splitter.is-dragging::after{opacity:1;background:var(--dsw-alias-state-business-primary)}
      .wb-splitter.is-disabled{opacity:.35;pointer-events:none;cursor:default}
      /* 2/3 divider: reuse the host sidebar-width handle (data-side="sidebar")
         and lift it above this overlay's layer only while the overlay is open. */
      html[data-wb-overlay-open]:not([data-wb-modal-open]) [data-side="sidebar"]{z-index:21}
      html[data-wb-overlay-open]:not([data-wb-modal-open]) [data-side="sidebar"]::after{content:'';position:absolute;top:50%;left:50%;width:3px;height:44px;margin:-22px 0 0 -1.5px;border-radius:999px;background:var(--dsw-alias-border-l2);opacity:.7;pointer-events:none;transition:opacity .15s ease,background-color .15s ease}
      html[data-wb-overlay-open]:not([data-wb-modal-open]) [data-side="sidebar"]:hover::after,html[data-wb-overlay-open]:not([data-wb-modal-open]) [data-side="sidebar"][data-dragging]::after{opacity:1;background:var(--dsw-alias-state-business-primary)}
      /* Plugin / workspace divider: reuse the host scroll area's 2px gap row as
         an 8px drag handle. The host's native scroll container becomes a
         fixed-height split; plugin entries and the workspace list scroll inside
         their own regions. */
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav){grid-template-rows:${SECTION_TOP_GAP}px var(--wb-sidebar-plugin-height,${PLUGIN_REGION_DEFAULT}px) ${PLUGIN_SPLITTER_HEIGHT}px minmax(0,1fr);align-content:stretch;overflow-y:hidden}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav) + span{display:none}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav) > nav{margin-bottom:0;min-height:0;overflow-x:hidden;overflow-y:auto}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav) > div:has([data-sidebar-workspace-header]){min-height:0;overflow:hidden}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav) :has(> [data-sidebar-workspace-header]){flex:1 1 auto;min-height:0;max-height:none;height:auto}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav) :has(> [data-sidebar-workspace-header]) [data-sidebar-list-area]{overflow-y:auto}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav)::after{pointer-events:auto;cursor:row-resize;touch-action:none;background:linear-gradient(var(--dsw-alias-border-l2),var(--dsw-alias-border-l2)) center/36px 3px no-repeat,linear-gradient(var(--dsw-alias-border-l1),var(--dsw-alias-border-l1)) center/calc(100% - 16px) 1px no-repeat}
      html[data-wb-sidebar-sections] [data-sidebar-scrollport]:has(> nav)[data-wb-plugin-hover]{cursor:row-resize}
      html[data-wb-sidebar-sections]:not([data-wb-modal-open]) [data-sidebar-scrollport]:has(> nav)[data-wb-plugin-hover]::after,html[data-wb-sidebar-sections]:not([data-wb-modal-open]) [data-sidebar-scrollport]:has(> nav)[data-wb-plugin-drag]::after{background:linear-gradient(var(--dsw-alias-state-business-primary),var(--dsw-alias-state-business-primary)) center/36px 3px no-repeat,linear-gradient(var(--dsw-alias-state-business-primary),var(--dsw-alias-state-business-primary)) center/calc(100% - 16px) 2px no-repeat}
      html[data-wb-sidebar-sections][data-wb-modal-open] [data-sidebar-scrollport]:has(> nav)::after{pointer-events:none}
      .wb-side-row:focus-visible,.wb-side-open:focus-visible,.wb-side-add:focus-visible,.wb-card:focus-visible,.wb-zone-card:focus-visible,.wb-temp-card:focus-visible,.wb-short-row:focus-visible,.wb-short-remove:focus-visible,.wb-upgrade-candidate:focus-visible,.wb-picker-row:focus-visible,.wb-button:focus-visible,.wb-close:focus-visible,.wb-input:focus-visible,.wb-select:focus-visible,.wb-textarea:focus-visible,.wb-chat-send:focus-visible,.wb-chat-action:focus-visible,.wb-chat-older:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
      .wb-modal:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      @media (prefers-reduced-motion: reduce){.wb-card,.wb-zone-card{transition:none}.wb-card:hover{transform:none}}
      @media (max-width: 1180px){.wb-overview{grid-template-columns:minmax(0,1fr)}}
      @media (max-width: 900px){.wb-card-grid{grid-template-columns:1fr}.wb-zone-board{grid-template-columns:1fr}.wb-usage-top{grid-template-columns:1fr}.wb-body{flex-direction:column}.wb-splitter-v{display:none}.wb-chat{width:100%;height:38%;border-top:1px solid var(--dsw-alias-border-l1)}.wb-main{padding:20px}.wb-top{height:auto;min-height:54px;padding:8px 14px;gap:8px;flex-wrap:wrap}.wb-zones{margin-left:0}.wb-page-head{flex-direction:column;gap:8px}.wb-page-head-actions{width:100%;justify-content:flex-start}.wb-modal-backdrop{padding:12px}}

      /* Clip workbench: dedicated Zone 3 UI and its internal splitters. */
      .cw-page{min-height:100%;min-width:0}
      .cw-head{display:flex;flex-direction:column;gap:11px;margin-bottom:14px;min-width:0}
      .cw-head-top{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-width:0}
      .cw-head-main{min-width:0}
      .cw-eyebrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px}
      .cw-title{font-size:26px;line-height:1.2;font-weight:650;letter-spacing:-.02em;margin:0}
      .cw-subtitle{margin:6px 0 0;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .cw-desc{margin:4px 0 0;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary)}
      .cw-path-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}
      .cw-path{display:inline-flex;align-items:center;gap:5px;max-width:100%;box-sizing:border-box;padding:3px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-head-side{display:flex;flex-direction:column;align-items:flex-end;gap:7px;flex:none;min-width:0}
      .cw-badges,.cw-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}
      .cw-chip{display:inline-flex;align-items:center;gap:4px;box-sizing:border-box;padding:2px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.45;white-space:nowrap}
      .cw-chip-ok{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent)}
      .cw-chip-warn{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 35%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 9%,transparent)}
      .cw-chip-info{color:var(--dsw-alias-state-business-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 32%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent)}
      .cw-chat-pill{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 30%,transparent);color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,transparent)}
      .cw-actions .wb-button{padding:7px 11px;border-radius:8px}
      .cw-actions .wb-button-primary{background:var(--dsw-alias-state-business-primary);border-color:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-bg-base)}
      .cw-action-note{display:flex;align-items:center;justify-content:flex-end;gap:5px;flex-wrap:wrap;min-height:16px}
      .cw-workbench{display:flex;align-items:stretch;height:clamp(640px,calc(100vh - 255px),900px);min-height:560px;min-width:760px;overflow:hidden}
      .cw-workbench>*{min-width:0;min-height:0}
      .cw-left{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;overflow:hidden}
      .cw-top-row{display:flex;align-items:stretch;flex:none;min-width:0;min-height:0;overflow:hidden}
      .cw-card{box-sizing:border-box;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;min-width:0;min-height:0;box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
      .cw-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;padding:10px 13px;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
      .cw-card-title-wrap{display:flex;align-items:center;gap:7px;min-width:0}
      .cw-card-title{font-size:13px;font-weight:650;line-height:1.35;color:var(--dsw-alias-label-primary);margin:0;white-space:nowrap}
      .cw-card-sub{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-card-body{min-width:0;min-height:0}
      .cw-preview-card{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}
      .cw-shot-card{display:flex;flex-direction:column;flex:none;min-width:0;min-height:0}
      .cw-shot-body{flex:1;min-height:0;overflow:auto;padding:13px}
      .cw-preview-stage{position:relative;flex:1;min-height:0;min-width:0;overflow:hidden;background:radial-gradient(ellipse at 52% 42%,#27364a 0%,#101d2c 35%,#07111c 72%,#050a10 100%)}
      .cw-preview-stage video{display:block;width:100%;height:100%;object-fit:contain;background:#000}
      .cw-stage-shadow{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(3,10,18,.18),transparent 28%,transparent 68%,rgba(3,10,18,.64))}
      .cw-stage-top{position:absolute;left:11px;right:11px;top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
      .cw-stage-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border:1px solid rgba(255,255,255,.18);border-radius:6px;background:rgba(5,14,24,.45);color:#e8f0fb;font-size:10px;line-height:1.35;backdrop-filter:blur(8px)}
      .cw-stage-empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:22px;text-align:center;color:#dce8f7}
      .cw-play-circle{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border:1px solid rgba(255,255,255,.30);border-radius:50%;background:rgba(255,255,255,.06);color:#fff;font-size:16px;line-height:1;cursor:pointer}
      .cw-play-circle:disabled{opacity:.62;cursor:default}
      .cw-stage-empty-title{font-size:14px;font-weight:650}
      .cw-stage-empty-text{max-width:330px;font-size:11px;line-height:1.55;color:rgba(220,232,247,.70)}
      .cw-stage-bottom{position:absolute;left:12px;right:12px;bottom:11px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;pointer-events:none;color:#e8f0fb}
      .cw-stage-caption{min-width:0;font-size:11px;line-height:1.45;font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.55);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-stage-caption small{display:block;margin-top:2px;font-size:9px;font-weight:400;color:rgba(232,240,251,.66);white-space:normal}
      .cw-stage-time{font-variant-numeric:tabular-nums;font-size:10px;color:rgba(232,240,251,.70);white-space:nowrap}
      .cw-preview-controls{display:flex;align-items:center;gap:8px;flex:none;padding:8px 12px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0}
      .cw-play-btn{display:flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-bg-base);font:inherit;font-size:12px;line-height:1;cursor:pointer}
      .cw-play-btn:disabled{opacity:.38;cursor:not-allowed}
      .cw-time{flex:none;font-size:10px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap}
      .cw-range{flex:1;min-width:32px;height:4px;accent-color:var(--dsw-alias-state-business-primary);cursor:pointer}
      .cw-range:disabled{cursor:not-allowed;opacity:.55}
      .cw-bpm{flex:none;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-preview-ruler{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;padding:4px 12px 8px;min-width:0}
      .cw-ruler-track{position:relative;flex:1;height:14px;overflow:hidden}
      .cw-ruler-tick{position:absolute;top:0;width:1px;height:7px;background:var(--dsw-alias-border-l2)}
      .cw-ruler-tick.is-major{height:11px;background:var(--dsw-alias-label-tertiary)}
      .cw-ruler-label{flex:none;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-empty-card{display:flex;flex-direction:column;align-items:flex-start;gap:7px;box-sizing:border-box;padding:12px;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 52%,transparent)}
      .cw-empty-card.is-center{align-items:center;text-align:center}
      .cw-empty-title{font-size:12px;font-weight:650;line-height:1.4;color:var(--dsw-alias-label-primary)}
      .cw-empty-text{font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .cw-shot-fields{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 10px;margin-top:12px;font-size:10px;line-height:1.5}
      .cw-shot-fields dt{color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-shot-fields dd{margin:0;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-shot-hint{margin:12px 0 0;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1);font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .cw-timeline-card{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;overflow:hidden}
      .cw-timeline-body{display:flex;flex-direction:column;gap:7px;flex:1;min-height:0;overflow:auto;padding:9px 13px 11px;min-width:0}
      .cw-time-ruler{display:grid;grid-template-columns:52px minmax(0,1fr);gap:0 8px;flex:none;min-width:400px}
      .cw-time-ruler-label{font-size:9px;color:var(--dsw-alias-label-tertiary);padding-top:2px}
      .cw-time-ruler-track{position:relative;height:18px;border-bottom:1px solid var(--dsw-alias-border-l1)}
      .cw-time-ruler-tick{position:absolute;bottom:0;width:1px;height:5px;background:var(--dsw-alias-border-l2)}
      .cw-time-ruler-tick.is-major{height:8px;background:var(--dsw-alias-label-tertiary)}
      .cw-time-ruler-text{position:absolute;bottom:9px;transform:translateX(-50%);font-size:9px;line-height:1;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums;white-space:nowrap}
      .cw-timeline-grid{display:grid;grid-template-columns:52px minmax(0,1fr);gap:6px 8px;flex:1;min-height:0;min-width:400px}
      .cw-track-label{display:flex;align-items:center;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-track-lane{position:relative;display:flex;align-items:center;min-height:29px;overflow:hidden;border:1px dashed color-mix(in srgb,var(--dsw-alias-border-l2) 75%,transparent);border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 34%,transparent)}
      .cw-track-lane.is-wave{background:repeating-linear-gradient(90deg,transparent 0 13px,color-mix(in srgb,var(--dsw-alias-border-l2) 38%,transparent) 13px 14px),color-mix(in srgb,var(--dsw-alias-bg-layer-1) 25%,transparent)}
      .cw-track-empty{padding:0 9px;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .cw-timeline-skeleton{display:flex;flex-direction:column;gap:6px;flex:1;min-height:0;min-width:400px;padding-top:2px}
      .cw-timeline-note{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l1);font-size:9px;line-height:1.45;color:var(--dsw-alias-label-tertiary)}
      .cw-playhead{position:absolute;top:0;bottom:0;left:0;width:1px;background:var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary));opacity:.55;pointer-events:none}
      .cw-playhead-label{position:absolute;top:1px;left:4px;font-size:8px;color:var(--dsw-alias-state-error-primary,var(--dsw-alias-state-warn-primary));white-space:nowrap}
      .cw-side{display:flex;flex-direction:column;gap:11px;flex:none;min-width:0;min-height:0;overflow:auto}
      .cw-side .cw-card{flex:none}
      .cw-materials{padding:0 13px 11px}
      .cw-material-row{display:flex;align-items:center;gap:9px;min-width:0;padding:9px 0;border-bottom:1px dashed var(--dsw-alias-border-l1)}
      .cw-material-row:last-of-type{border-bottom:0}
      .cw-material-thumb{display:flex;align-items:center;justify-content:center;flex:none;width:32px;height:38px;border-radius:8px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);font-size:13px}
      .cw-material-meta{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
      .cw-material-name{font-size:11px;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-material-sub{font-size:9px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-material-status{flex:none;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-material-hint{margin:7px 0 0;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .cw-workflow{padding:5px 13px 10px}
      .cw-workflow-step{display:flex;align-items:center;gap:8px;min-height:27px;padding:3px 0;font-size:10px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .cw-step-dot{display:inline-flex;align-items:center;justify-content:center;flex:none;width:17px;height:17px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:50%;font-size:9px;line-height:1;color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base)}
      .cw-workflow-step.is-pending{color:var(--dsw-alias-label-tertiary)}
      .cw-workflow-step.is-pending .cw-step-dot{opacity:.72}
      .cw-render{padding:0 13px 12px}
      .cw-render-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-secondary);padding:5px 0}
      .cw-render-row strong{font-weight:600;color:var(--dsw-alias-label-primary)}
      .cw-progress{height:5px;overflow:hidden;border-radius:999px;background:var(--dsw-alias-bg-layer-2);margin:1px 0 3px}
      .cw-progress>span{display:block;width:0;height:100%;border-radius:999px;background:var(--dsw-alias-state-business-primary)}
      .cw-render-kv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 8px;margin:6px 0 0;font-size:9px;line-height:1.45;color:var(--dsw-alias-label-tertiary)}
      .cw-render-kv dt{white-space:nowrap}
      .cw-render-kv dd{margin:0;color:var(--dsw-alias-label-secondary);word-break:break-word}
      .cw-render-final{margin-top:9px;width:100%;box-sizing:border-box}
      .cw-note{margin:11px 0 0;font-size:9px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .cw-action-note .cw-chip{font-size:9px}
      .cw-workbench .wb-splitter-v{display:block}
      .cw-workbench .wb-splitter-h{display:block}
      .cw-workbench .wb-splitter{flex:none;background:transparent}
      .cw-play-btn:focus-visible,.cw-play-circle:focus-visible,.cw-actions .wb-button:focus-visible,.cw-render-final:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      @media (max-width: 1180px){.cw-head-top{flex-direction:column;gap:10px}.cw-head-side{align-items:flex-start}.cw-badges,.cw-actions,.cw-action-note{justify-content:flex-start}}
      @media (max-width: 900px){.cw-workbench{min-width:760px}.cw-head-top{flex-direction:column}}
      @media (prefers-reduced-motion: reduce){.cw-play-btn,.cw-play-circle{transition:none}}

      /* Confirmed UI design waiting for implementation. */
      .wb-pending-ui{display:flex;flex-direction:column;gap:15px;box-sizing:border-box;padding:22px;border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-base));flex:1;min-height:360px;overflow:auto}
      .wb-pending-ui-head{display:flex;flex-direction:column;gap:8px;min-width:0}
      .wb-pending-ui-title-wrap{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .wb-pending-ui-title{margin:0;font-size:21px;line-height:1.25;font-weight:650;letter-spacing:-.01em;color:var(--dsw-alias-label-primary)}
      .wb-pending-ui-intro{margin:0;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);max-width:920px}
      .wb-pending-ui-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(240px,.85fr);gap:18px;align-items:start}
      .wb-pending-ui-design{min-width:0}
      .wb-pending-ui-image{display:block;width:100%;height:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base)}
      .wb-pending-ui-placeholder{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-height:270px;padding:22px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 58%,transparent);text-align:center}
      .wb-pending-ui-placeholder-icon{font-size:32px;line-height:1;color:var(--dsw-alias-state-business-primary);opacity:.75}
      .wb-pending-ui-placeholder-label{font-size:12px;font-weight:650;color:var(--dsw-alias-label-primary)}
      .wb-pending-ui-ref{max-width:100%;padding:4px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;word-break:break-all}
      .wb-pending-ui-placeholder-hint{max-width:420px;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .wb-pending-ui-meta{display:flex;flex-direction:column;gap:14px;min-width:0}
      .wb-pending-ui-kv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 10px;margin:0;font-size:11px;line-height:1.5}
      .wb-pending-ui-kv dt{color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .wb-pending-ui-kv dd{margin:0;color:var(--dsw-alias-label-secondary);word-break:break-word}
      .wb-pending-ui-summary{padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 76%,transparent)}
      .wb-pending-ui-label{font-size:11px;font-weight:650;color:var(--dsw-alias-label-primary);margin-bottom:5px}
      .wb-pending-ui-summary p{margin:0;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary);white-space:pre-wrap}
      .wb-pending-ui-note{margin:0;font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
      .wb-pending-ui-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      @media (max-width: 900px){.wb-pending-ui{padding:16px}.wb-pending-ui-grid{grid-template-columns:1fr}}

      /* Control maintenance: three-terminal maintainers and read-only log. */
      .cm-page{display:flex;flex-direction:column;gap:14px;min-width:0}
      .cm-notes{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .cm-note{font-size:10px;line-height:1.5;color:var(--dsw-alias-label-tertiary)}
      .cm-current{color:var(--dsw-alias-label-secondary);font-weight:600}
      .cm-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
      .cm-card{display:flex;flex-direction:column;gap:10px;box-sizing:border-box;min-width:0;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-1),var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background .15s}
      .cm-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,var(--dsw-alias-border-l1));background:var(--dsw-alias-bg-layer-1)}
      .cm-card.is-selected{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 58%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,var(--dsw-alias-bg-layer-1))}
      .cm-card.is-current{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,transparent)}
      .cm-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
      .cm-card-title{font-size:14px;line-height:1.3;font-weight:650}
      .cm-current-chip{font-size:9px;white-space:nowrap}
      .cm-card-session{display:flex;flex-direction:column;gap:3px;min-width:0;box-sizing:border-box;padding:8px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent)}
      .cm-card-label{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary)}
      .cm-card-session-title{font-size:11px;line-height:1.4;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cm-card-session-link{border:0;background:transparent;padding:0;color:var(--dsw-alias-link);font:inherit;font-size:9px;line-height:1.4;cursor:pointer;text-align:left;width:fit-content}
      .cm-card-session-link:hover{text-decoration:underline}
      .cm-card-session-id{font-size:9px;line-height:1.35;color:var(--dsw-alias-label-tertiary);word-break:break-all}
      .cm-card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px}
      .cm-card-kv{display:flex;flex-direction:column;gap:2px;min-width:0}
      .cm-card-kv:last-child{grid-column:1/-1}
      .cm-card-value{font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .cm-toolbar{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}
      .cm-filter{display:flex;flex-direction:column;gap:4px;min-width:140px}
      .cm-filter-label{font-size:10px;color:var(--dsw-alias-label-tertiary)}
      .cm-filter .wb-select,.cm-filter .wb-input{width:auto;min-width:150px;padding:7px 9px;font-size:11px}
      .cm-filter .wb-input[type="date"]{min-width:142px}
      .cm-log-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;border-top:1px solid var(--dsw-alias-border-l1)}
      .cm-log-heading{margin:0;font-size:13px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary)}
      .cm-log-list{display:flex;flex-direction:column;gap:10px}
      .cm-log{display:flex;flex-direction:column;gap:9px;box-sizing:border-box;padding:13px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent)}
      .cm-log-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      .cm-log-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
      .cm-log-time{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
      .cm-log-session{border:0;background:transparent;padding:0;color:var(--dsw-alias-link);font:inherit;font-size:10px;line-height:1.45;cursor:pointer;text-align:right;word-break:break-word}
      .cm-log-session:hover{text-decoration:underline}
      .cm-log{cursor:pointer}
      .cm-log:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,var(--dsw-alias-border-l1))}
      .cm-log-top-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;min-width:0}
      .cm-log-toggle{display:inline-flex;align-items:center;gap:3px;flex:none;padding:2px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:9px;line-height:1.4;cursor:pointer}
      .cm-log-toggle:hover{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,var(--dsw-alias-border-l1))}
      .cm-log-result-line{display:flex;align-items:baseline;gap:8px;min-width:0}
      .cm-log-result{flex:1;min-width:0;font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cm-log-body{margin-top:3px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0;cursor:auto}
      .cm-log-toggle:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      .cm-log-title-row{display:flex;align-items:baseline;gap:8px;min-width:0}
      .cm-log-label{flex:none;font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary)}
      .cm-log-title{margin:0;font-size:14px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
      .cm-log-fields{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 10px;margin:0;font-size:11px;line-height:1.55}
      .cm-log-fields dt{color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cm-log-fields dd{margin:0;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;overflow-wrap:anywhere}
      .cm-empty,.cm-loading{display:flex;align-items:center;justify-content:center;min-height:120px;box-sizing:border-box;padding:18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 42%,transparent);font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary);text-align:center}
      .cm-notes-bottom{padding-top:4px;border-top:1px solid var(--dsw-alias-border-l1)}
      .cm-card:focus-visible,.cm-card-session-link:focus-visible,.cm-log-session:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      @media (max-width: 1000px){.cm-cards{grid-template-columns:1fr}}
    `;

    function readCloudLayout() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return {};
        const raw = window.localStorage.getItem(LAYOUT_KEY);
        if (!raw) return {};
        const data = JSON.parse(raw);
        return data && typeof data === 'object' ? data : {};
      } catch (error) {
        return {};
      }
    }

    const savedLayout = readCloudLayout();
    const listeners = new Set();
    let current = {
      open: false,
      page: 'control-room',
      chatPage: 'control-room',
      sidebarRight: 0,
      revision: 0,
      longProjects: CLOUD_LONG_ITEMS,
      shortTasks: [],
      dispatchers: { mac: null, windows: null, cloud: null },
      activeDispatcherZone: 'cloud',
      maintenance: CLOUD_MAINTENANCE,
      sidebarLowerHeight: Number.isFinite(savedLayout.sidebarLowerHeight)
        ? savedLayout.sidebarLowerHeight
        : null,
      sidebarPluginHeight: Number.isFinite(savedLayout.sidebarPluginHeight)
        ? savedLayout.sidebarPluginHeight
        : null,
      chatWidths: savedLayout.chatWidths && typeof savedLayout.chatWidths === 'object'
        ? savedLayout.chatWidths
        : {},
      dialog: null
    };

    function getCurrent() {
      return current;
    }

    function notify() {
      for (const listener of listeners) listener(current);
    }

    function setState(patch) {
      const next = Object.assign({}, current, patch);
      let changed = false;
      for (const key of Object.keys(patch)) {
        if (next[key] !== current[key]) changed = true;
      }
      if (!changed) return;
      current = next;
      notify();
    }

    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function bumpRevision() {
      current = Object.assign({}, current, { revision: current.revision + 1 });
      notify();
    }

    function saveLayoutNow() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        window.localStorage.setItem(LAYOUT_KEY, JSON.stringify({
          sidebarLowerHeight: current.sidebarLowerHeight,
          sidebarPluginHeight: current.sidebarPluginHeight,
          chatWidths: current.chatWidths
        }));
      } catch (error) {
        // Local layout persistence is best effort and never blocks the shell.
      }
    }

    function useWbState() {
      const [snap, setSnap] = React.useState(getCurrent());
      React.useEffect(() => {
        const off = subscribe(setSnap);
        setSnap(getCurrent());
        return off;
      }, []);
      return snap;
    }

    function useObservable(source, fallback) {
      const [value, setValue] = React.useState(() => {
        if (!source || typeof source.getSnapshot !== 'function') return fallback;
        return source.getSnapshot();
      });
      React.useEffect(() => {
        if (!source || typeof source.getSnapshot !== 'function' || typeof source.subscribe !== 'function') {
          setValue(fallback);
          return undefined;
        }
        setValue(source.getSnapshot());
        return source.subscribe(() => setValue(source.getSnapshot()));
      }, [source, fallback]);
      return value;
    }

    function useSessionList() {
      return useObservable(runtime && runtime.sessions ? runtime.sessions.list : null, null);
    }

    const CLOUD_MAINTENANCE_LOG_MARKER = 'DSH-CLOUD-MAINTENANCE-LOG';

    function cloudMaintenanceLogsFromSessionWindow(eventWindow, sessionId) {
      const logs = new Map();
      if (!eventWindow || !Array.isArray(eventWindow.entries)) return [];
      const marker = CLOUD_MAINTENANCE_LOG_MARKER;
      const markerPattern = new RegExp(
        marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          + '\\s*```(?:json)?\\s*([\\s\\S]*?)```',
        'g',
      );
      const isPlaceholder = (value) => value === '...' || /^<.*>$/.test(value)
        || /^\{\{.*\}\}$/.test(value);
      for (const entry of eventWindow.entries) {
        if (!entry || !entry.event || entry.type !== 'event') continue;
        const event = entry.event;
        let content = null;
        if (event.type === 'user/message') {
          content = event.data && event.data.content;
        } else if (event.type === 'assistant/message') {
          content = event.data && event.data.message && event.data.message.content;
        } else if (event.type === 'tool/result') {
          content = event.data && event.data.message && event.data.message.content;
        }
        if (!content) continue;
        const text = messageText(content);
        if (!text || text.indexOf(marker) === -1) continue;
        markerPattern.lastIndex = 0;
        let match;
        while ((match = markerPattern.exec(text)) !== null) {
          let parsed;
          try {
            parsed = JSON.parse(match[1]);
          } catch (error) {
            continue;
          }
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) continue;
          const id = typeof parsed.id === 'string' && parsed.id.trim() ? parsed.id.trim() : '';
          const matter = typeof parsed.matter === 'string' && parsed.matter.trim()
            ? parsed.matter.trim() : '';
          const result = typeof parsed.result === 'string' && parsed.result.trim()
            ? parsed.result.trim() : '';
          if (!id || !matter || !result
            || isPlaceholder(id) || isPlaceholder(matter) || isPlaceholder(result)) continue;
          if (parsed.zone != null && parsed.zone !== 'cloud') continue;
          let time = NaN;
          if (parsed.time != null) {
            if (typeof parsed.time === 'number' && Number.isFinite(parsed.time) && parsed.time > 0) {
              time = parsed.time;
            } else if (typeof parsed.time === 'string') {
              const parsedTime = Date.parse(parsed.time);
              if (Number.isFinite(parsedTime) && parsedTime > 0) time = parsedTime;
              else continue;
            } else {
              continue;
            }
          } else if (Number.isFinite(event.time) && event.time > 0) {
            time = event.time;
          }
          if (!Number.isFinite(time) || time <= 0) continue;
          const log = {
            id,
            time,
            zone: 'cloud',
            maintainerSessionId: sessionId,
            matter,
            result,
            impact: typeof parsed.impact === 'string' ? parsed.impact : '',
            details: typeof parsed.details === 'string' ? parsed.details : '',
          };
          if (!logs.has(id)) logs.set(id, log);
        }
      }
      return Array.from(logs.values()).sort((left, right) => right.time - left.time);
    }

    function findLongItem(list, id) {
      return (Array.isArray(list) ? list : []).find((item) => item.id === id) || null;
    }

    function displayItemName(item) {
      if (!item) return T('wb.controlRoom');
      if (item.nameKey) return T(item.nameKey);
      return item.name || T('wb.controlRoom');
    }

    function longItemIcon(item) {
      if (!item) return '□';
      return item.icon || '□';
    }

    function SidebarIcon({ item }) {
      return h('span', {
        className: 'wb-side-icon',
        style: { '--wb-item-color': item.color },
        'aria-hidden': true,
      }, longItemIcon(item));
    }

    function zoneById(id) {
      return ZONES.find((zone) => zone.id === id) || null;
    }

    function zoneDisplayName(id) {
      const zone = zoneById(id);
      return zone ? T(zone.nameKey) : T('wb.notConnected');
    }

    function PageHeading({ name, desc, tag, actions }) {
      return h('div', { className: 'wb-page-head' },
        h('div', { className: 'wb-page-heading' },
          h('div', { className: 'wb-page-title-row' },
            h('h1', { className: 'wb-page-title' }, name),
            tag ? h('span', { className: 'wb-area-tag' }, tag) : null,
            h('span', { className: 'wb-chip wb-chip-accent' }, T('wb.prototype')),
          ),
          h('p', { className: 'wb-page-sub' }, desc),
        ),
        actions ? h('div', { className: 'wb-page-head-actions' }, actions) : null,
      );
    }

    function rememberSidebar(right) {
      if (!Number.isFinite(right)) return;
      const viewport = typeof window !== 'undefined' && window.innerWidth > 0
        ? window.innerWidth
        : right;
      const rounded = Math.max(0, Math.min(Math.round(right), viewport));
      if (rounded !== current.sidebarRight) setState({ sidebarRight: rounded });
    }

    function findSidebarColumn(start) {
      if (!start) return null;
      const anchor = typeof start.closest === 'function'
        ? start.closest('[data-slot="sidebar"]')
        : null;
      const column = anchor && anchor.parentElement;
      if (column && typeof column.getBoundingClientRect === 'function') return column;
      let el = start;
      while (el && el !== document.body) {
        const parent = el.parentElement;
        if (parent && parent.getAttribute && parent.getAttribute('data-slot') === 'sidebar') return el;
        el = parent;
      }
      return null;
    }

    function findNativeScrollRegion(node) {
      if (!node || typeof node.closest !== 'function') return null;
      const sidebar = node.closest('[data-slot="sidebar"]');
      const scope = sidebar || (typeof document !== 'undefined' ? document : null);
      if (!scope || typeof scope.querySelector !== 'function') return null;
      const scrollPort = scope.querySelector('[data-sidebar-scrollport]');
      return scrollPort ? scrollPort.parentElement : null;
    }

    function findSidebarSectionNodes(node) {
      if (!node || typeof node.closest !== 'function') return null;
      const sidebar = node.closest('[data-slot="sidebar"]');
      const scrollArea = sidebar ? sidebar.querySelector('[data-sidebar-scrollport]') : null;
      if (!scrollArea) return null;
      return {
        scrollArea,
        panelList: scrollArea.querySelector(':scope > nav'),
        regionArea: scrollArea.querySelector(':scope > div:has([data-sidebar-workspace-header])')
          || scrollArea.querySelector(':scope > div'),
        scrollRegion: scrollArea.parentElement,
      };
    }

    function measurePluginRegionMax(scrollRegion) {
      if (!scrollRegion) return null;
      const height = scrollRegion.getBoundingClientRect().height;
      if (!(height > 0)) return null;
      return Math.max(0, Math.round(
        height - SECTION_TOP_GAP - PLUGIN_SPLITTER_HEIGHT - WORKSPACE_REGION_MIN,
      ));
    }

    function clampPluginRegionHeight(preference, maxHeight) {
      const desired = Number.isFinite(preference) ? preference : PLUGIN_REGION_DEFAULT;
      if (!Number.isFinite(maxHeight)) return Math.round(Math.max(PLUGIN_REGION_MIN, desired));
      const max = Math.max(0, maxHeight);
      const min = Math.min(PLUGIN_REGION_MIN, max);
      return Math.round(Math.max(min, Math.min(max, desired)));
    }

    function measureLowerMax(node) {
      if (!node) return null;
      const scrollRegion = findNativeScrollRegion(node);
      const lower = node.getBoundingClientRect().height;
      if (scrollRegion) {
        const upper = scrollRegion.getBoundingClientRect().height;
        return Math.max(0, Math.round(lower + upper - SIDEBAR_UPPER_MIN));
      }
      const column = findSidebarColumn(node);
      if (!column) return null;
      return Math.max(0, Math.round(column.getBoundingClientRect().height - SIDEBAR_UPPER_MIN - 120));
    }

    function clampLowerHeight(preference, maxHeight) {
      const desired = Number.isFinite(preference) ? preference : SIDEBAR_LOWER_DEFAULT;
      if (!Number.isFinite(maxHeight)) return Math.round(Math.max(SIDEBAR_LOWER_MIN, desired));
      const max = Math.max(0, maxHeight);
      const min = Math.min(SIDEBAR_LOWER_MIN, max);
      return Math.round(Math.max(min, Math.min(max, desired)));
    }

    function clampChatWidth(desired, bodyWidth) {
      const width = Number.isFinite(desired) ? desired : CHAT_MIN;
      const frame = Number.isFinite(bodyWidth) && bodyWidth > 0
        ? bodyWidth
        : CHAT_MIN + MAIN_MIN + SPLITTER_WIDTH;
      const max = Math.max(0, Math.min(frame - MAIN_MIN - SPLITTER_WIDTH, frame * CHAT_MAX_RATIO));
      const min = Math.min(CHAT_MIN, max);
      return Math.round(Math.max(min, Math.min(max, width)));
    }

    let overlayOpener = null;
    function closeOverlay() {
      setState({ open: false, dialog: null });
    }
    function openOverlay(patch) {
      if (typeof document !== 'undefined') {
        const active = document.activeElement;
        if (active && typeof active.closest === 'function' && !active.closest('.wb-overlay')) {
          overlayOpener = active;
        }
      }
      setState(Object.assign({ open: true }, patch || {}));
    }

    function SplitHandle({ orientation, label, onStart, onDrag, onEnd, value, min, max, disabled }) {
      const activeRef = React.useRef(null);
      const callbacksRef = React.useRef({ onStart, onDrag, onEnd });
      callbacksRef.current = { onStart, onDrag, onEnd };
      const [dragging, setDragging] = React.useState(false);
      const finish = React.useCallback(() => {
        const active = activeRef.current;
        if (!active) return;
        activeRef.current = null;
        if (active.frame !== null) cancelAnimationFrame(active.frame);
        if (active.element
          && typeof active.element.hasPointerCapture === 'function'
          && active.element.hasPointerCapture(active.pointerId)) {
          active.element.releasePointerCapture(active.pointerId);
        }
        setDragging(false);
        callbacksRef.current.onEnd();
      }, []);
      React.useEffect(() => finish, [finish]);
      React.useEffect(() => {
        if (disabled) finish();
      }, [disabled, finish]);
      const onPointerDown = (event) => {
        if (disabled || event.button !== 0 || activeRef.current) return;
        event.preventDefault();
        const element = event.currentTarget;
        if (typeof element.setPointerCapture === 'function') {
          element.setPointerCapture(event.pointerId);
        }
        activeRef.current = {
          element,
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          latestX: event.clientX,
          latestY: event.clientY,
          frame: null,
          moved: false,
        };
        callbacksRef.current.onStart();
        setDragging(true);
      };
      const onPointerMove = (event) => {
        const active = activeRef.current;
        if (!active || active.pointerId !== event.pointerId) return;
        active.latestX = event.clientX;
        active.latestY = event.clientY;
        if (event.clientX !== active.x || event.clientY !== active.y) active.moved = true;
        if (!active.moved || active.frame !== null) return;
        active.frame = requestAnimationFrame(() => {
          const running = activeRef.current;
          if (!running) return;
          running.frame = null;
          callbacksRef.current.onDrag(
            running.latestX - running.x,
            running.latestY - running.y,
          );
        });
      };
      const onPointerUp = (event) => {
        const active = activeRef.current;
        if (!active || active.pointerId !== event.pointerId) return;
        if (active.moved || event.clientX !== active.x || event.clientY !== active.y) {
          callbacksRef.current.onDrag(event.clientX - active.x, event.clientY - active.y);
        }
        finish();
      };
      const onPointerCancel = (event) => {
        const active = activeRef.current;
        if (active && active.pointerId === event.pointerId) finish();
      };
      return h('div', {
        role: 'separator',
        'aria-orientation': orientation,
        'aria-label': label,
        'aria-disabled': disabled ? 'true' : undefined,
        'aria-valuenow': Number.isFinite(value) ? Math.round(value) : undefined,
        'aria-valuemin': Number.isFinite(min) ? Math.round(min) : undefined,
        'aria-valuemax': Number.isFinite(max) ? Math.round(max) : undefined,
        title: label,
        className: 'wb-splitter ' + (orientation === 'vertical' ? 'wb-splitter-v' : 'wb-splitter-h')
          + (dragging ? ' is-dragging' : '') + (disabled ? ' is-disabled' : ''),
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel,
        onLostPointerCapture: onPointerCancel,
      });
    }

    function cloudMaintenanceValue(maintenance) {
      if (!maintenance) return null;
      return maintenance.value || maintenance;
    }

    function cloudMaintenanceBinding(maintenance) {
      const state = cloudMaintenanceValue(maintenance);
      const zone = state && state.currentZone;
      const binding = state && state.bindings && zone ? state.bindings[zone] : null;
      return binding && binding.sessionId ? binding : null;
    }

    function cloudLongCardKind(item, real) {
      if (!item) return T('wb.longTaskEmpty');
      if (item.kind === 'dispatcher') {
        return T('wb.dispatcher') + ' · ' + T('wb.realSessionUnbound');
      }
      if (real && item.kind === 'maintenance') return T('wb.cloudControlKind');
      return T('wb.longTaskEmpty');
    }

    function CloudCardContent({ item, maintenance, threeEnds }) {
      const real = Boolean(item && item.id === 'control-maintenance' && cloudMaintenanceBinding(maintenance));
      return h(React.Fragment, null,
        h('span', { className: 'wb-card-head' },
          h('span', {
            className: 'wb-card-icon',
            style: { '--wb-item-color': item.color },
            'aria-hidden': true,
          }, longItemIcon(item)),
          h('span', { className: 'wb-card-title-wrap' },
            h('span', { className: 'wb-card-name' }, displayItemName(item)),
            h('span', { className: 'wb-card-kind' }, cloudLongCardKind(item, real)),
          ),
        ),
        h('span', { className: 'wb-card-foot' },
          h('span', { className: 'wb-status' + (real ? ' is-bound' : '') },
            h('span', { className: 'wb-status-dot' }),
            T(real ? 'wb.realSessionBound' : 'wb.realSessionUnbound'),
          ),
          h('span', { className: 'wb-card-zone' }, T('wb.source') + ' · ' + threeEnds),
        ),
      );
    }

    function CloudControlRoom({ snap, maintenance }) {
      const items = snap.longProjects;
      const threeEnds = ZONES.map((zone) => T(zone.nameKey)).join(' / ');
      const shortTasks = Array.isArray(snap.shortTasks) ? snap.shortTasks : [];
      const maintenanceBinding = cloudMaintenanceBinding(maintenance);
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: T('wb.controlRoom'),
          desc: T('wb.controlRoomDesc'),
          tag: T('wb.slice3'),
        }),
        h('div', { className: 'wb-overview' },
          h('section', { className: 'wb-long-section' },
            h('div', { className: 'wb-section-head' },
              h('h2', null, T('wb.longTasks')),
              h('span', { className: 'wb-section-count' },
                T('wb.countLong', { count: items.length })),
            ),
            h('div', { className: 'wb-card-grid' },
              items.map((item) => {
                const real = Boolean(item.id === 'control-maintenance' && maintenanceBinding);
                return h('button', {
                  key: item.id,
                  type: 'button',
                  className: 'wb-card wb-long-card' + (real ? '' : ' is-unavailable'),
                  disabled: !real,
                  title: real ? undefined : T('wb.realSessionUnbound'),
                  'aria-disabled': real ? undefined : 'true',
                  onClick: real ? () => setState({ page: item.id, chatPage: item.id }) : undefined,
                }, h(CloudCardContent, { item, maintenance, threeEnds }));
              }),
            ),
          ),
          h('section', { className: 'wb-temp' },
            h('div', { className: 'wb-section-head' },
              h('h2', null, T('wb.shortTasks')),
              h('span', { className: 'wb-section-count' }, T('wb.countShort', { count: shortTasks.length })),
            ),
            h('div', { className: 'wb-temp-slot' }, T('wb.emptySlot')),
            h('div', { className: 'wb-temp-slot' }, T('wb.emptySlot')),
            h('div', { className: 'wb-temp-empty' },
              h('div', { className: 'wb-temp-empty-title' }, T('wb.noShort')),
              h('div', { className: 'wb-temp-empty-hint' }, T('wb.noShortHint')),
            ),
          ),
        ),
        h('div', { className: 'wb-footer-note' }, T('wb.shellNote')),
      );
    }

    function CloudZoneBoard() {
      return h('div', { className: 'wb-zone-board' },
        ZONES.map((zone) => {
          const isMac = zone.id === 'mac';
          const badgeKey = isMac ? 'wb.notBound' : 'wb.unlinked';
          const workState = isMac ? T('wb.unlinked') : T('wb.pendingCandidate');
          const bindingText = isMac ? T('wb.realSessionUnbound') : T('wb.notBound');
          const hint = isMac
            ? T('wb.cloudMacBindingUnreadable')
            : T('wb.zoneUnboundHint');
          const title = isMac
            ? T('wb.cloudMacBindingUnreadable')
            : T('wb.cloudNotConnected');
          return h('button', {
            key: zone.id,
            type: 'button',
            className: 'wb-zone-card is-unbound',
            style: { '--wb-zone-color': zone.color },
            disabled: true,
            title,
            'aria-disabled': 'true',
          },
            h('span', { className: 'wb-zone-card-head' },
              h('span', { className: 'wb-zone-card-dot' }),
              h('span', { className: 'wb-zone-card-name' }, T(zone.nameKey)),
              h('span', { className: 'wb-zone-badge is-unbound' }, T(badgeKey)),
            ),
            h('span', { className: 'wb-zone-card-desc' }, T(zone.descKey)),
            isMac
              ? h('span', { className: 'wb-zone-static-chip' }, T('wb.dispatchGlobalActiveChip'))
              : null,
            h('span', { className: 'wb-zone-card-status' },
              h('span', { className: 'wb-zone-candidate' }, bindingText),
              h('span', { className: 'wb-zone-work' }, T('wb.workState', { state: workState })),
              h('span', { className: 'wb-zone-work-hint' }, hint),
            ),
          );
        }),
      );
    }

    function CloudBalanceUsageCard() {
      const placeholder = T('wb.unlinked');
      const metrics = [
        { key: 'today', label: T('wb.balanceToday') },
        { key: 'month', label: T('wb.balanceMonth') },
        { key: 'cache', label: T('wb.balanceCacheHit') },
      ];
      return h('section', {
        className: 'wb-usage-card',
        'aria-label': T('wb.balanceUsage'),
        'aria-busy': false,
      },
        h('div', { className: 'wb-usage-head' },
          h('div', { className: 'wb-usage-heading' },
            h('div', { className: 'wb-usage-title-row' },
              h('h2', { className: 'wb-usage-title' }, T('wb.balanceUsage')),
              h('span', { className: 'wb-chip' }, T('wb.balanceSharedAccount')),
            ),
            h('p', { className: 'wb-usage-desc' }, T('wb.balanceAccountNote')),
          ),
          h('div', { className: 'wb-usage-actions' },
            h('button', {
              type: 'button',
              className: 'wb-usage-icon',
              disabled: true,
              title: T('wb.cloudBalanceUnavailable'),
              'aria-label': T('wb.balanceRefresh'),
            }, '↻'),
          ),
        ),
        h('div', { className: 'wb-usage-top' },
          h('div', { className: 'wb-usage-panel wb-usage-balance' },
            h('div', { className: 'wb-usage-label' }, T('wb.balanceShared')),
            h('div', { className: 'wb-usage-balance-value' }, placeholder),
            h('div', { className: 'wb-usage-note' },
              T('wb.balanceLastSuccess') + ' ' + placeholder),
          ),
          h('div', { className: 'wb-usage-panel' },
            h('div', { className: 'wb-usage-total-head' }, T('wb.balanceTotal')),
            h('div', { className: 'wb-usage-metrics' },
              metrics.map((metric) => h('div', { key: metric.key },
                h('div', { className: 'wb-usage-metric-label' }, metric.label),
                h('div', { className: 'wb-usage-metric-value' }, placeholder),
              )),
            ),
            h('div', { className: 'wb-usage-note' },
              T('wb.balanceLastSuccess') + ' ' + placeholder),
          ),
        ),
        h('div', { className: 'wb-usage-subjects' },
          h('div', {
            className: 'wb-usage-subject-grid wb-usage-subject-head',
            'aria-hidden': true,
          },
            h('span', null, T('wb.balanceSubject')),
            h('span', null, T('wb.balanceToday')),
            h('span', null, T('wb.balanceMonth')),
            h('span', null, T('wb.balanceCacheHit')),
            h('span', null, T('wb.balanceLastReport')),
          ),
          ZONES.map((zone) => h('div', {
            key: zone.id,
            className: 'wb-usage-subject-row wb-usage-subject-grid',
            style: { '--wb-zone-color': zone.color },
          },
            h('span', { className: 'wb-usage-subject-name' },
              h('span', { className: 'wb-usage-subject-dot', 'aria-hidden': true }),
              T(zone.nameKey),
            ),
            h('span', { className: 'wb-usage-subject-value' }, placeholder),
            h('span', { className: 'wb-usage-subject-value' }, placeholder),
            h('span', { className: 'wb-usage-subject-value' }, placeholder),
            h('span', { className: 'wb-usage-subject-value' }, placeholder),
          )),
        ),
        h('div', { className: 'wb-usage-note' }, T('wb.balanceUsageNote')),
      );
    }

    function CloudDispatcherPage({ onBack }) {
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: T('wb.dispatcher'),
          desc: T('wb.dispatcherDesc'),
          tag: T('wb.slice3'),
          actions: h(React.Fragment, null,
            h('button', {
              type: 'button',
              className: 'wb-button',
              disabled: true,
              title: T('wb.needMac'),
            }, T('wb.editLongTask')),
            h('button', {
              type: 'button',
              className: 'wb-button',
              disabled: true,
              title: T('wb.needMac'),
            }, T('wb.upgradeWorker')),
            h('button', {
              type: 'button',
              className: 'wb-button wb-button-primary',
              disabled: true,
              title: T('wb.needMac'),
            }, '＋ ' + T('wb.addProject')),
          ),
        }),
        h('p', { className: 'wb-zone-note' }, T('wb.zoneBoardHint')),
        h('div', { className: 'wb-section-head' },
          h('h2', null, T('wb.zoneBoard')),
          h('button', {
            type: 'button',
            className: 'wb-button',
            onClick: () => {
              if (typeof onBack === 'function') onBack();
            },
          }, T('wb.back')),
        ),
        h(CloudZoneBoard),
        h('p', { className: 'wb-zone-note' },
          T('wb.zoneActiveHint', { zone: T('wb.mac') })),
        h(CloudBalanceUsageCard),
        h('section', { className: 'wb-queue' },
          h('div', { className: 'wb-queue-head' },
            h('h2', null, T('wb.shortTaskList')),
            h('div', { className: 'wb-queue-head-actions' },
              h('span', { className: 'wb-chip' }, '0'),
              h('button', {
                type: 'button',
                className: 'wb-button wb-button-primary',
                disabled: true,
                title: T('wb.needMac'),
              }, '＋ ' + T('wb.addShortTask')),
            ),
          ),
          h('div', { className: 'wb-queue-empty' },
            h('div', { className: 'wb-queue-empty-title' }, T('wb.noShort')),
            h('div', { className: 'wb-queue-empty-hint' }, T('wb.queueEmptyHint')),
          ),
        ),
        h('div', { className: 'wb-footer-note' }, T('wb.dispatcherBody')),
      );
    }

    function CloudEmptyPage({ item }) {
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: displayItemName(item),
          desc: T('wb.cloudEmptyPageDesc'),
          tag: T('wb.slice3'),
        }),
        h('section', { className: 'wb-pending-ui' },
          h('div', { className: 'wb-pending-ui-title-wrap' },
            h('span', { className: 'wb-chip wb-chip-accent' }, T('wb.prototype')),
            h('span', { className: 'wb-chip' }, T('wb.cloudPlaceholderStatus')),
          ),
          h('h2', { className: 'wb-pending-ui-title' }, T('wb.cloudEmptyPageTitle')),
          h('p', { className: 'wb-pending-ui-intro' }, T('wb.cloudEmptyPageHint')),
        ),
      );
    }

    function shortSessionId(id) {
      const text = String(id == null ? '' : id);
      if (text.length <= 30) return text;
      return text.slice(0, 18) + '…' + text.slice(-8);
    }

    function maintenanceSessionTitle(sessionList, sessionId) {
      if (!sessionId) return '';
      const row = sessionList && sessionList.byId ? sessionList.byId[sessionId] : null;
      const title = row
        ? (row.title || row.displayTitle || '')
        : '';
      return title || shortSessionId(sessionId);
    }

    function maintenanceLogMs(log) {
      if (!log) return 0;
      if (Number.isFinite(log.time)) return log.time;
      const parsed = Date.parse(log.time);
      return Number.isFinite(parsed) ? parsed : 0;
    }

    function maintenanceTimeLabel(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '—';
      return new Date(ms).toLocaleString();
    }

    function maintenanceDateKey(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return '';
      const date = new Date(ms);
      if (Number.isNaN(date.getTime())) return '';
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return date.getFullYear() + '-' + month + '-' + day;
    }

    function CloudControlMaintenancePage({
      item,
      maintenance,
      sessionList,
      onOpenSession,
    }) {
      const snapshot = maintenance || CLOUD_MAINTENANCE_SNAPSHOT;
      const state = snapshot.value;
      const currentZone = state && ZONES.some((zone) => zone.id === state.currentZone)
        ? state.currentZone
        : null;
      const bindings = state && state.bindings ? state.bindings : {};
      const logs = state && Array.isArray(state.logs) ? state.logs : [];
      const [zoneFilter, setZoneFilter] = React.useState('all');
      const [dateFilter, setDateFilter] = React.useState('');
      const [expandedLogs, setExpandedLogs] = React.useState(() => new Set());
      const toggleLog = (logId) => {
        if (!logId) return;
        setExpandedLogs((previous) => {
          const next = new Set(previous);
          if (next.has(logId)) next.delete(logId);
          else next.add(logId);
          return next;
        });
      };
      const bindingFor = (zone) => (bindings[zone] && bindings[zone].sessionId
        ? bindings[zone]
        : null);
      const statusFor = (zone) => {
        const binding = bindingFor(zone);
        if (!binding) return T('wb.cmNotConnected');
        if (!sessionList) return T('wb.cmConnected');
        const row = sessionList.byId ? sessionList.byId[binding.sessionId] : null;
        return row ? T('wb.cmConnected') : T('wb.cmSessionUnavailable');
      };
      const logsForZone = (zone) => logs.filter((log) => log && log.zone === zone);
      const latestForZone = (zone) => {
        let latest = 0;
        for (const log of logsForZone(zone)) latest = Math.max(latest, maintenanceLogMs(log));
        return latest;
      };
      const zoneCards = ZONES.map((zone) => {
        const binding = bindingFor(zone.id);
        const sessionTitle = binding ? maintenanceSessionTitle(sessionList, binding.sessionId) : '';
        const selected = zoneFilter === zone.id;
        const filterZone = () => setZoneFilter((value) => (value === zone.id ? 'all' : zone.id));
        return h('div', {
          key: zone.id,
          role: 'button',
          tabIndex: 0,
          className: 'cm-card' + (selected ? ' is-selected' : '')
            + (zone.id === currentZone ? ' is-current' : ''),
          'aria-pressed': selected,
          onClick: filterZone,
          onKeyDown: (event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              filterZone();
            }
          },
        },
          h('span', { className: 'cm-card-head' },
            h('span', { className: 'cm-card-title' }, T(zone.nameKey)),
            zone.id === currentZone
              ? h('span', { className: 'wb-chip cm-current-chip' }, T('wb.cmCurrentTerminalChip'))
              : null,
          ),
          h('span', { className: 'cm-card-session' },
            h('span', { className: 'cm-card-label' }, T('wb.cmMaintainerSession')),
            h('span', { className: 'cm-card-session-title' },
              binding ? sessionTitle : T('wb.cmNoBinding')),
            binding
              ? h('button', {
                  type: 'button',
                  className: 'cm-card-session-link',
                  title: T('wb.cmOpenSessionTitle'),
                  onClick: (event) => {
                    event.stopPropagation();
                    if (onOpenSession) onOpenSession(binding.sessionId);
                  },
                }, T('wb.cmOpenSession'))
              : null,
            binding
              ? h('span', { className: 'cm-card-session-id' }, shortSessionId(binding.sessionId))
              : null,
          ),
          h('span', { className: 'cm-card-grid' },
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmAccess')),
              h('span', { className: 'cm-card-value' }, statusFor(zone.id)),
            ),
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmLastMaintenance')),
              h('span', { className: 'cm-card-value' }, maintenanceTimeLabel(latestForZone(zone.id))),
            ),
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmLogCount')),
              h('span', { className: 'cm-card-value' },
                T('wb.cmCountValue', { count: logsForZone(zone.id).length })),
            ),
          ),
        );
      });
      const filteredLogs = logs.filter((log) => {
        if (!log) return false;
        if (zoneFilter !== 'all' && log.zone !== zoneFilter) return false;
        if (dateFilter && maintenanceDateKey(maintenanceLogMs(log)) !== dateFilter) return false;
        return true;
      }).slice().sort((left, right) => maintenanceLogMs(right) - maintenanceLogMs(left));
      let emptyMessage = T('wb.cmEmpty');
      if (dateFilter) emptyMessage = T('wb.cmEmptyDate');
      else if (zoneFilter !== 'all' && !bindingFor(zoneFilter)) {
        emptyMessage = T('wb.cmEmptyUnconnected');
      }
      const reload = snapshot.reload || (() => {});
      return h('div', { className: 'wb-page cm-page' },
        h(PageHeading, {
          name: displayItemName(item),
          desc: T('wb.cmPageDesc'),
          tag: T('wb.slice3'),
          actions: h('button', {
            type: 'button',
            className: 'wb-button',
            onClick: () => reload(),
          }, T('wb.cmRefresh')),
        }),
        h('div', { className: 'cm-notes' },
          h('span', { className: 'cm-note' }, T('wb.cmHint')),
          currentZone
            ? h('span', { className: 'cm-note cm-current' },
                T('wb.cmCurrentTerminal', { zone: zoneDisplayName(currentZone) }))
            : null,
        ),
        snapshot.error
          ? h('div', { className: 'wb-dispatcher-error', role: 'alert' },
              T('wb.cmLoadError', { message: snapshot.error }))
          : null,
        h('div', { className: 'cm-cards' }, zoneCards),
        h('div', { className: 'cm-toolbar' },
          h('label', { className: 'cm-filter' },
            h('span', { className: 'cm-filter-label' }, T('wb.cmFilterTerminal')),
            h('select', {
              className: 'wb-select',
              value: zoneFilter,
              onChange: (event) => setZoneFilter(event.target.value),
            },
              h('option', { value: 'all' }, T('wb.cmAllTerminals')),
              ZONES.map((zone) => h('option', { key: zone.id, value: zone.id }, T(zone.nameKey))),
            ),
          ),
          h('label', { className: 'cm-filter' },
            h('span', { className: 'cm-filter-label' }, T('wb.cmFilterDate')),
            h('input', {
              className: 'wb-input',
              type: 'date',
              value: dateFilter,
              onChange: (event) => setDateFilter(event.target.value),
            }),
          ),
          (zoneFilter !== 'all' || dateFilter)
            ? h('button', {
                type: 'button',
                className: 'wb-button',
                onClick: () => {
                  setZoneFilter('all');
                  setDateFilter('');
                },
              }, T('wb.cmClearFilters'))
            : null,
        ),
        h('div', { className: 'cm-log-head' },
          h('h2', { className: 'cm-log-heading' }, T('wb.cmLogs')),
          h('span', { className: 'wb-section-count' },
            T('wb.cmLogsCountTitle', { count: filteredLogs.length })),
        ),
        h('div', { className: 'cm-log-list' },
          filteredLogs.length > 0
            ? filteredLogs.map((log) => {
                const time = maintenanceLogMs(log);
                const sessionId = log.maintainerSessionId;
                const maintainerName = sessionId ? maintenanceSessionTitle(sessionList, sessionId) : '';
                const logId = log.id ? String(log.id) : '';
                const expanded = Boolean(logId && expandedLogs.has(logId));
                const bodyId = logId
                  ? 'cm-log-body-' + logId.replace(/[^A-Za-z0-9_-]/g, '-')
                  : undefined;
                const toggleLogCard = () => {
                  if (logId) toggleLog(logId);
                };
                return h('article', {
                  key: log.id,
                  className: 'cm-log' + (expanded ? ' is-expanded' : ''),
                  onClick: toggleLogCard,
                },
                  h('div', { className: 'cm-log-top' },
                    h('div', { className: 'cm-log-meta' },
                      h('span', { className: 'cm-log-time' }, maintenanceTimeLabel(time)),
                      h('span', { className: 'wb-chip' }, zoneDisplayName(log.zone)),
                    ),
                    h('div', { className: 'cm-log-top-actions' },
                      sessionId
                        ? h('button', {
                            type: 'button',
                            className: 'cm-log-session',
                            title: T('wb.cmOpenSessionTitle'),
                            onClick: (event) => {
                              event.stopPropagation();
                              if (onOpenSession) onOpenSession(sessionId);
                            },
                          }, T('wb.cmMaintainerSession') + ' · ' + (maintainerName || shortSessionId(sessionId)))
                        : null,
                      h('button', {
                        type: 'button',
                        className: 'cm-log-toggle',
                        'aria-expanded': expanded,
                        'aria-controls': expanded ? bodyId : undefined,
                        'aria-label': T(expanded ? 'wb.cmCollapseLog' : 'wb.cmExpandLog'),
                        title: T(expanded ? 'wb.cmCollapseLog' : 'wb.cmExpandLog'),
                        onClick: (event) => {
                          event.stopPropagation();
                          toggleLogCard();
                        },
                      }, (expanded ? '▾ ' : '▸ ') + T(expanded ? 'wb.cmCollapse' : 'wb.cmExpand')),
                    ),
                  ),
                  h('div', { className: 'cm-log-title-row' },
                    h('span', { className: 'cm-log-label' }, T('wb.cmMatter')),
                    h('h3', {
                      className: 'cm-log-title',
                      title: log.matter || '',
                    }, log.matter || '—'),
                  ),
                  h('div', { className: 'cm-log-result-line' },
                    h('span', { className: 'cm-log-label' }, T('wb.cmResult')),
                    h('span', {
                      className: 'cm-log-result',
                      title: log.result || '',
                    }, log.result || '—'),
                  ),
                  expanded
                    ? h('div', { className: 'cm-log-body', id: bodyId },
                        h('dl', { className: 'cm-log-fields' },
                          h('dt', null, T('wb.cmMatter')),
                          h('dd', null, log.matter || '—'),
                          h('dt', null, T('wb.cmResult')),
                          h('dd', null, log.result || '—'),
                          h('dt', null, T('wb.cmImpact')),
                          h('dd', null, log.impact || '—'),
                          h('dt', null, T('wb.cmDetails')),
                          h('dd', { className: 'cm-log-details' }, log.details || '—'),
                        ),
                      )
                    : null,
                );
              })
            : h('div', { className: 'cm-empty' }, emptyMessage),
        ),
        h('div', { className: 'cm-notes cm-notes-bottom' },
          h('span', { className: 'cm-note' }, T('wb.cmReadOnly')),
          h('span', { className: 'cm-note' }, T('wb.cmConvention')),
        ),
      );
    }

    function truncateText(value, max) {
      const text = String(value == null ? '' : value);
      const characters = Array.from(text);
      if (characters.length <= max) return text;
      return characters.slice(0, Math.max(0, max - 1)).join('') + '…';
    }

    function messageText(content) {
      if (!Array.isArray(content)) return '';
      const parts = [];
      for (const block of content) {
        if (block && block.type === 'text' && typeof block.text === 'string') {
          parts.push(block.text);
        }
      }
      return parts.join('\n');
    }

    function chatRowsFromEventWindow(eventWindow) {
      const rows = [];
      const live = new Map();
      if (!eventWindow || !Array.isArray(eventWindow.entries)) return rows;
      for (const entry of eventWindow.entries) {
        if (!entry || !entry.event) continue;
        const event = entry.event;
        if (entry.type === 'transient') {
          const data = event.data;
          const chunk = data && data.chunk;
          if (chunk && chunk.type === 'text-delta' && typeof chunk.text === 'string') {
            const key = data.attemptId
              || ((data.turn == null ? '' : data.turn) + ':' + (data.step == null ? '' : data.step));
            const current = live.get(key) || { text: '' };
            current.text += chunk.text;
            live.set(key, current);
          }
          continue;
        }
        if (entry.type !== 'event') continue;
        if (event.type === 'user/message') {
          const message = event.data;
          if (!message || !message.source || message.source.kind !== 'user') continue;
          const text = messageText(message.content);
          if (text.trim()) rows.push({ id: 'u-' + event.seq, role: 'user', text });
        } else if (event.type === 'assistant/message') {
          const message = event.data && event.data.message;
          if (!message) continue;
          const text = messageText(message.content);
          if (text.trim()) rows.push({ id: 'a-' + event.seq, role: 'assistant', text });
        } else if (event.type === 'tool/call') {
          const data = event.data || {};
          if (data.name) rows.push({ id: 'tc-' + event.seq, role: 'tool', text: String(data.name) });
        } else if (event.type === 'tool/result') {
          const message = event.data && event.data.message;
          if (message && message.isError) {
            const reason = event.data.error && event.data.error.reason;
            const text = reason || messageText(message.content) || 'error';
            rows.push({ id: 'te-' + event.seq, role: 'tool-error', text: truncateText(text, 280) });
          }
        }
      }
      for (const [key, current] of live) {
        const text = (current.text || '').trim();
        if (text) rows.push({ id: 'live-' + key, role: 'assistant', text, live: true });
      }
      return rows;
    }

    function CloudRealSessionChat({ sessionId, reloadTick, onLogs, onError }) {
      const [binding, setBinding] = React.useState(null);
      const [opening, setOpening] = React.useState(true);
      const [openError, setOpenError] = React.useState('');
      const [draft, setDraft] = React.useState('');
      const [sending, setSending] = React.useState(false);
      const [sendError, setSendError] = React.useState('');
      const [olderBusy, setOlderBusy] = React.useState(false);
      const [olderError, setOlderError] = React.useState('');
      const scrollRef = React.useRef(null);
      const stickRef = React.useRef(true);
      const lastLogsRef = React.useRef('');
      const sessionList = useSessionList();
      const sessionPresent = Boolean(sessionList && sessionList.byId && sessionList.byId[sessionId]);
      const listReady = Boolean(sessionList && sessionList.phase === 'ready');

      React.useEffect(() => {
        let active = true;
        let reference = null;
        setBinding(null);
        setOpening(true);
        setOpenError('');
        setDraft('');
        setSending(false);
        setSendError('');
        setOlderBusy(false);
        setOlderError('');
        if (!runtime || !runtime.sessions || !sessionId) {
          setOpenError(T('wb.chatSessionMissing'));
          setOpening(false);
          return undefined;
        }
        if (!sessionPresent) {
          if (listReady) {
            setOpenError(T('wb.chatSessionMissing'));
            setOpening(false);
          }
          return undefined;
        }
        try {
          reference = runtime.sessions.retain(sessionId, { source: SESSION_SOURCE });
        } catch (error) {
          setOpenError(errorMessage(error));
          setOpening(false);
          return undefined;
        }
        reference.ready.then((readyBinding) => {
          if (!active) return;
          setBinding(readyBinding);
          setOpening(false);
        }).catch((error) => {
          if (!active) return;
          setOpenError(errorMessage(error));
          setOpening(false);
        });
        return () => {
          active = false;
          if (reference) {
            try {
              reference.release();
            } catch (error) {
              // Best-effort release; the DSH Client owns the reference lifecycle.
            }
          }
        };
      }, [sessionId, sessionPresent, listReady, reloadTick]);

      const sessionSnapshot = useObservable(binding ? binding.session : null, null);
      const eventWindow = useObservable(binding ? binding.eventSource : null, null);

      React.useEffect(() => {
        if (typeof onLogs !== 'function') return;
        if (!sessionId || !eventWindow) {
          if (lastLogsRef.current !== '[]') {
            lastLogsRef.current = '[]';
            onLogs([]);
          }
          return;
        }
        const logs = cloudMaintenanceLogsFromSessionWindow(eventWindow, sessionId);
        const key = JSON.stringify(logs);
        if (key !== lastLogsRef.current) {
          lastLogsRef.current = key;
          onLogs(logs);
        }
      }, [eventWindow, sessionId, onLogs]);

      React.useEffect(() => {
        if (typeof onError === 'function') onError(openError || '');
      }, [openError, onError]);

      React.useEffect(() => () => {
        if (typeof onLogs === 'function') onLogs([]);
        if (typeof onError === 'function') onError('');
      }, [onLogs, onError]);
      const rows = React.useMemo(() => chatRowsFromEventWindow(eventWindow), [eventWindow]);
      const running = Boolean(sessionSnapshot && sessionSnapshot.running);
      const revision = eventWindow ? eventWindow.revision : 0;

      React.useEffect(() => {
        stickRef.current = true;
      }, [sessionId]);

      React.useEffect(() => {
        const node = scrollRef.current;
        if (!node || !stickRef.current) return;
        node.scrollTop = node.scrollHeight;
      }, [rows.length, revision, binding, sessionId]);

      const onScroll = React.useCallback(() => {
        const node = scrollRef.current;
        if (!node) return;
        stickRef.current = node.scrollHeight - node.scrollTop - node.clientHeight < 48;
      }, []);

      const send = async () => {
        if (!binding || sending) return;
        const text = draft.trim();
        if (!text) return;
        setSending(true);
        setSendError('');
        stickRef.current = true;
        try {
          const result = await binding.session.prompt([{ type: 'text', text }], 'queue');
          if (!result || !result.ok) {
            throw new Error(result && result.error ? result.error.message : 'prompt failed');
          }
          setDraft('');
        } catch (error) {
          setSendError(errorMessage(error));
        } finally {
          setSending(false);
        }
      };

      const stop = async () => {
        if (!binding || !running) return;
        try {
          const result = await binding.session.cancel();
          if (!result || !result.ok) {
            throw new Error(result && result.error ? result.error.message : 'cancel failed');
          }
        } catch (error) {
          setSendError(errorMessage(error));
        }
      };

      const loadOlder = async () => {
        if (!binding || olderBusy) return;
        setOlderBusy(true);
        setOlderError('');
        try {
          await binding.session.loadOlder();
        } catch (error) {
          setOlderError(errorMessage(error));
        } finally {
          setOlderBusy(false);
        }
      };

      const submit = (event) => {
        event.preventDefault();
        void send();
      };

      const onKeyDown = (event) => {
        if (event.key === 'Enter' && !event.shiftKey
          && !(event.nativeEvent && event.nativeEvent.isComposing)) {
          event.preventDefault();
          void send();
        }
      };

      if (opening) {
        return h('div', { className: 'wb-chat-body' },
          h('div', { className: 'wb-chat-empty-icon', 'aria-hidden': true }, '…'),
          h('div', { className: 'wb-chat-empty-title' }, T('wb.chatLoading')),
        );
      }
      if (openError) {
        return h('div', { className: 'wb-chat-body' },
          h('div', { className: 'wb-chat-empty-icon', 'aria-hidden': true }, '!'),
          h('div', { className: 'wb-chat-empty-title' }, T('wb.chatRealUnavailable')),
          h('div', { className: 'wb-chat-empty-text' }, T('wb.chatSessionError', { message: openError })),
        );
      }
      if (!binding) {
        return h('div', { className: 'wb-chat-body' },
          h('div', { className: 'wb-chat-empty-text' }, T('wb.chatLoading')),
        );
      }

      const bodyChildren = [];
      if (eventWindow && eventWindow.hasMore) {
        bodyChildren.push(h('button', {
          key: 'older',
          type: 'button',
          className: 'wb-chat-older',
          disabled: olderBusy,
          onClick: () => { void loadOlder(); },
        }, T(olderBusy ? 'wb.chatLoading' : 'wb.chatLoadOlder')));
      }
      if (olderError) {
        bodyChildren.push(h('div', {
          key: 'older-error',
          className: 'wb-chat-send-error',
          role: 'alert',
        }, T('wb.chatLoadOlderError', { message: olderError })));
      }
      if (rows.length === 0) {
        bodyChildren.push(h('div', {
          key: 'empty-icon',
          className: 'wb-chat-empty-icon',
          'aria-hidden': true,
        }, '◇'));
        bodyChildren.push(h('div', {
          key: 'empty-title',
          className: 'wb-chat-empty-title',
        }, T('wb.chatNoMessages')));
      } else {
        for (const row of rows) {
          const roleText = row.role === 'user'
            ? T('wb.chatUser')
            : row.role === 'assistant'
              ? T('wb.chatAssistant')
              : row.role === 'tool'
                ? T('wb.chatTool')
                : T('wb.chatToolError');
          bodyChildren.push(h('div', {
            key: row.id,
            className: 'wb-msg wb-msg-' + row.role + (row.live ? ' is-live' : ''),
          },
            h('div', { className: 'wb-msg-role' }, roleText),
            h('div', { className: 'wb-msg-text' }, row.text),
          ));
        }
      }
      const bodyClass = 'wb-chat-body' + (rows.length > 0 ? ' wb-chat-transcript' : '');
      const sendDisabled = sending || !draft.trim();
      const sendTitle = sending ? T('wb.chatSending') : T('wb.chatSend');
      return h(React.Fragment, null,
        h('div', { className: bodyClass, ref: scrollRef, onScroll }, bodyChildren),
        running
          ? h('div', { className: 'wb-chat-status', role: 'status' }, T('wb.chatRunning'))
          : null,
        sendError
          ? h('div', { className: 'wb-chat-send-error', role: 'alert' },
              T('wb.chatPromptError', { message: sendError }))
          : null,
        h('form', { className: 'wb-chat-composer-real', onSubmit: submit },
          h('textarea', {
            className: 'wb-chat-input',
            value: draft,
            rows: 2,
            placeholder: T('wb.chatInputPlaceholder'),
            title: T('wb.chatInputHint'),
            'aria-label': T('wb.chatInputPlaceholder'),
            disabled: sending,
            onChange: (event) => {
              setDraft(event.target.value);
              if (sendError) setSendError('');
            },
            onKeyDown,
          }),
          h('div', { className: 'wb-chat-composer-actions' },
            running
              ? h('button', {
                  type: 'button',
                  className: 'wb-chat-action',
                  title: T('wb.chatStop'),
                  'aria-label': T('wb.chatStop'),
                  onClick: () => { void stop(); },
                }, '■')
              : null,
            h('button', {
              type: 'submit',
              className: 'wb-chat-send',
              disabled: sendDisabled,
              title: sendTitle,
              'aria-label': sendTitle,
            }, sending ? '…' : '↑'),
          ),
        ),
      );
    }

    function CloudChatPanel({
      title,
      hint,
      error,
      width,
      panelRef,
      pageId,
      sessionId,
      onOpenOfficial,
      reloadTick,
      onMaintenanceLogs,
      onMaintenanceError,
    }) {
      return h('aside', {
        className: 'wb-chat',
        ref: panelRef,
        style: Number.isFinite(width) ? { '--wb-chat-width': width + 'px' } : undefined,
        'aria-label': T('wb.chat'),
      },
        h('div', { className: 'wb-chat-head' },
          h('div', { className: 'wb-chat-title-row' },
            h('span', { className: 'wb-chat-title' }, T('wb.chat')),
            h('span', { className: 'wb-chip wb-chip-accent' }, T('wb.slice4')),
            sessionId
              ? h(React.Fragment, null,
                  h('span', { className: 'wb-chip wb-chip-real' }, T('wb.realSession')),
                  h('span', { className: 'wb-chip' }, T('wb.simplifiedView')),
                  onOpenOfficial
                    ? h('button', {
                        type: 'button',
                        className: 'wb-button wb-chat-official',
                        title: T('wb.openOfficialViewTitle'),
                        onClick: onOpenOfficial,
                      }, T('wb.openOfficialView'))
                    : null,
                )
              : h('span', { className: 'wb-chip' }, T('wb.cloudShellChatChip')),
          ),
          h('div', { className: 'wb-chat-label' }, title),
          sessionId
            ? h('div', {
                className: 'wb-chat-session',
                title: String(sessionId),
              }, T('wb.chatRealTarget', { id: shortSessionId(sessionId) }))
            : null,
        ),
        sessionId
          ? h(CloudRealSessionChat, {
              key: sessionId,
              sessionId,
              reloadTick,
              onLogs: onMaintenanceLogs,
              onError: onMaintenanceError,
            })
          : h('div', { className: 'wb-chat-body' },
              h('div', { className: 'wb-chat-empty-icon', 'aria-hidden': true }, error ? '!' : '◇'),
              h('div', { className: 'wb-chat-empty-title' }, T('wb.chatEmptyTitle')),
              h('div', { className: 'wb-chat-empty-text', id: 'wb-cloud-chat-empty-' + pageId },
                error || hint || T('wb.chatEmptyText')),
            ),
      );
    }

    function CloudZoneBar() {
      return h('div', {
        className: 'wb-zones',
        role: 'group',
        'aria-label': T('wb.threeEnds'),
      },
        ZONES.map((zone) => h('span', {
          key: zone.id,
          className: 'wb-zone',
        },
          h('span', { className: 'wb-zone-dot', style: { '--wb-zone-color': zone.color } }),
          T(zone.nameKey),
          ' · ',
          T('wb.notConnected'),
        )),
      );
    }

    function WorkbenchSidebar({ wide = true }) {
      const snap = useWbState();
      const ref = React.useRef(null);
      const lowerDragRef = React.useRef(null);
      const [lowerMax, setLowerMax] = React.useState(null);
      const pages = [CONTROL_ROOM_SIDEBAR_ITEM].concat(snap.longProjects);

      React.useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const sidebar = findSidebarColumn(node);
        if (!sidebar) return undefined;
        const frame = sidebar.parentElement;
        const update = () => {
          const column = sidebar.getBoundingClientRect();
          const frameRect = frame ? frame.getBoundingClientRect() : null;
          const max = frameRect && frameRect.width > 0 ? frameRect.width : window.innerWidth;
          const left = column.right - (frameRect ? frameRect.left : 0);
          rememberSidebar(Math.max(0, Math.min(left, max)));
        };
        update();
        let observer;
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(update);
          observer.observe(sidebar);
          if (frame) observer.observe(frame);
        }
        window.addEventListener('resize', update);
        return () => {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', update);
        };
      }, []);

      React.useEffect(() => {
        if (!wide) return undefined;
        const node = ref.current;
        if (!node) return undefined;
        const sidebar = findSidebarColumn(node);
        if (!sidebar) return undefined;
        const scrollRegion = findNativeScrollRegion(node);
        const measure = () => {
          const max = measureLowerMax(node);
          if (max !== null) setLowerMax(max);
        };
        measure();
        let observer;
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(measure);
          observer.observe(sidebar);
          if (scrollRegion) observer.observe(scrollRegion);
        }
        window.addEventListener('resize', measure);
        return () => {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', measure);
        };
      }, [wide]);

      React.useEffect(() => {
        if (!wide) return undefined;
        const node = ref.current;
        if (!node) return undefined;
        const initial = findSidebarSectionNodes(node);
        if (!initial) return undefined;
        const doc = document.documentElement;
        const find = () => findSidebarSectionNodes(node);
        const applyHeight = () => {
          const sections = find();
          if (!sections || !sections.scrollRegion) return;
          const max = measurePluginRegionMax(sections.scrollRegion);
          const height = clampPluginRegionHeight(getCurrent().sidebarPluginHeight, max);
          doc.style.setProperty('--wb-sidebar-plugin-height', height + 'px');
        };
        doc.setAttribute('data-wb-sidebar-sections', '');
        applyHeight();
        const scrollArea = initial.scrollArea;
        const panelList = initial.panelList;
        scrollArea.scrollTop = 0;
        const stopPanelWheel = (event) => { event.stopPropagation(); };
        if (panelList) panelList.addEventListener('wheel', stopPanelWheel);
        let active = null;
        let frame = null;
        const dividerPoint = (event) => {
          if (event.target !== scrollArea) return false;
          const sections = find();
          if (!sections || !sections.panelList || !sections.regionArea) return false;
          const panelRect = sections.panelList.getBoundingClientRect();
          const regionRect = sections.regionArea.getBoundingClientRect();
          return event.clientY >= panelRect.bottom - 2 && event.clientY <= regionRect.top + 2;
        };
        const applyDrag = (clientY) => {
          if (!active) return;
          const desired = active.base + (clientY - active.y);
          const upper = active.max == null ? desired : Math.min(active.max, desired);
          const next = Math.round(Math.max(active.min, upper));
          if (next !== getCurrent().sidebarPluginHeight) setState({ sidebarPluginHeight: next });
          doc.style.setProperty('--wb-sidebar-plugin-height', next + 'px');
        };
        const start = (event) => {
          if (event.button !== 0 || active || !dividerPoint(event)) return;
          event.preventDefault();
          const sections = find();
          if (!sections || !sections.panelList) return;
          const max = measurePluginRegionMax(sections.scrollRegion);
          const base = sections.panelList.getBoundingClientRect().height;
          const min = max == null ? PLUGIN_REGION_MIN : Math.min(PLUGIN_REGION_MIN, max);
          active = {
            pointerId: event.pointerId,
            y: event.clientY,
            latestY: event.clientY,
            base,
            min,
            max,
            moved: false,
          };
          try {
            scrollArea.setPointerCapture(event.pointerId);
          } catch (error) {
            // The drag still works while the pointer stays over the sidebar.
          }
          scrollArea.setAttribute('data-wb-plugin-drag', '');
          scrollArea.removeAttribute('data-wb-plugin-hover');
        };
        const move = (event) => {
          if (!active || active.pointerId !== event.pointerId) return;
          active.latestY = event.clientY;
          if (event.clientY !== active.y) active.moved = true;
          if (!active.moved || frame !== null) return;
          frame = requestAnimationFrame(() => {
            frame = null;
            if (!active) return;
            applyDrag(active.latestY);
          });
        };
        const end = (event) => {
          if (!active) return;
          if (event && event.pointerId !== undefined && event.pointerId !== active.pointerId) return;
          if (frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
          }
          if (event && event.type === 'pointerup' && (active.moved || event.clientY !== active.y)) {
            applyDrag(event.clientY);
          }
          try {
            if (typeof scrollArea.hasPointerCapture === 'function'
              && scrollArea.hasPointerCapture(active.pointerId)) {
              scrollArea.releasePointerCapture(active.pointerId);
            }
          } catch (error) {
            // Ignore capture release failures.
          }
          scrollArea.removeAttribute('data-wb-plugin-drag');
          scrollArea.removeAttribute('data-wb-plugin-hover');
          active = null;
          saveLayoutNow();
        };
        const hover = (event) => {
          if (active) return;
          if (dividerPoint(event)) scrollArea.setAttribute('data-wb-plugin-hover', '');
          else scrollArea.removeAttribute('data-wb-plugin-hover');
        };
        const leave = () => {
          if (!active) scrollArea.removeAttribute('data-wb-plugin-hover');
        };
        const cancel = (event) => {
          if (active && event.pointerId === active.pointerId) end(event);
        };
        const lost = (event) => {
          if (active && event.pointerId === active.pointerId) end(event);
        };
        scrollArea.addEventListener('pointerdown', start);
        scrollArea.addEventListener('pointermove', move);
        scrollArea.addEventListener('pointermove', hover);
        scrollArea.addEventListener('pointerup', end);
        scrollArea.addEventListener('pointercancel', cancel);
        scrollArea.addEventListener('pointerleave', leave);
        scrollArea.addEventListener('lostpointercapture', lost);
        let observer;
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(applyHeight);
          const sidebar = findSidebarColumn(node);
          if (sidebar) observer.observe(sidebar);
          const sections = find();
          if (sections && sections.scrollRegion) observer.observe(sections.scrollRegion);
        }
        window.addEventListener('resize', applyHeight);
        return () => {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', applyHeight);
          if (panelList) panelList.removeEventListener('wheel', stopPanelWheel);
          scrollArea.removeEventListener('pointerdown', start);
          scrollArea.removeEventListener('pointermove', move);
          scrollArea.removeEventListener('pointermove', hover);
          scrollArea.removeEventListener('pointerup', end);
          scrollArea.removeEventListener('pointercancel', cancel);
          scrollArea.removeEventListener('pointerleave', leave);
          scrollArea.removeEventListener('lostpointercapture', lost);
          if (frame !== null) cancelAnimationFrame(frame);
          if (active) {
            try {
              if (typeof scrollArea.hasPointerCapture === 'function'
                && scrollArea.hasPointerCapture(active.pointerId)) {
                scrollArea.releasePointerCapture(active.pointerId);
              }
            } catch (error) {
              // Ignore capture release failures.
            }
          }
          scrollArea.removeAttribute('data-wb-plugin-drag');
          scrollArea.removeAttribute('data-wb-plugin-hover');
          if (active) saveLayoutNow();
          doc.removeAttribute('data-wb-sidebar-sections');
          doc.style.removeProperty('--wb-sidebar-plugin-height');
        };
      }, [wide]);

      React.useEffect(() => {
        if (!wide) return undefined;
        const node = ref.current;
        if (!node) return undefined;
        const sections = findSidebarSectionNodes(node);
        if (!sections || !sections.scrollRegion) return undefined;
        const max = measurePluginRegionMax(sections.scrollRegion);
        const height = clampPluginRegionHeight(snap.sidebarPluginHeight, max);
        document.documentElement.style.setProperty('--wb-sidebar-plugin-height', height + 'px');
        return undefined;
      }, [wide, snap.sidebarPluginHeight]);

      const startLowerDrag = () => {
        const node = ref.current;
        if (!node) return null;
        const max = measureLowerMax(node);
        const base = node.getBoundingClientRect().height;
        const min = max == null ? SIDEBAR_LOWER_MIN : Math.min(SIDEBAR_LOWER_MIN, max);
        lowerDragRef.current = { base, min, max };
        return null;
      };
      const dragLower = (dx, dy) => {
        const drag = lowerDragRef.current;
        if (!drag) return;
        const desired = drag.base - dy;
        const upper = drag.max == null ? desired : Math.min(drag.max, desired);
        const next = Math.round(Math.max(drag.min, upper));
        if (next !== getCurrent().sidebarLowerHeight) setState({ sidebarLowerHeight: next });
      };
      const endLowerDrag = () => {
        lowerDragRef.current = null;
        saveLayoutNow();
      };
      const lowerHeight = clampLowerHeight(snap.sidebarLowerHeight, lowerMax);

      if (!wide) {
        return h('div', { className: 'wb-side wb-side-compact', ref },
          h('button', {
            type: 'button',
            className: 'wb-side-open',
            title: T('wb.menu'),
            'aria-label': T('wb.menu'),
            'aria-haspopup': 'dialog',
            'aria-expanded': snap.open === true,
            'aria-controls': snap.open ? 'wb-overlay-dialog' : undefined,
            onClick: () => openOverlay(),
          }, '▦'),
        );
      }

      return h('div', {
        className: 'wb-side',
        ref,
        style: { height: lowerHeight + 'px' },
      },
        h(SplitHandle, {
          orientation: 'horizontal',
          label: T('wb.resizeSidebarLower'),
          onStart: startLowerDrag,
          onDrag: dragLower,
          onEnd: endLowerDrag,
        }),
        h('div', { className: 'wb-side-head' },
          h('span', { className: 'wb-side-title' }, T('wb.menu')),
          h('span', { className: 'wb-side-head-actions' },
            h('span', { className: 'wb-side-badge' }, T('wb.prototype')),
          ),
        ),
        h('nav', { className: 'wb-side-list', 'aria-label': T('wb.menu') },
          pages.map((item) => h('button', {
            key: item.id,
            type: 'button',
            className: 'wb-side-row' + (snap.page === item.id ? ' is-active' : ''),
            'aria-current': snap.page === item.id ? 'page' : undefined,
            onClick: () => openOverlay({ page: item.id, chatPage: item.id }),
          },
            h(SidebarIcon, { item }),
            h('span', null, displayItemName(item)),
          )),
        ),
      );
    }

    function WorkbenchOverlay() {
      const snap = useWbState();
      const [maintenanceLogs, setMaintenanceLogs] = React.useState([]);
      const [maintenanceError, setMaintenanceError] = React.useState('');
      const [maintenanceReload, setMaintenanceReload] = React.useState(0);
      const maintenanceState = React.useMemo(() => ({
        phase: 'ready',
        value: Object.assign({}, CLOUD_MAINTENANCE, { logs: maintenanceLogs }),
        error: maintenanceError,
        reload: () => setMaintenanceReload((value) => value + 1),
      }), [maintenanceLogs, maintenanceError]);
      const setMaintenanceLogsStable = React.useCallback((logs) => setMaintenanceLogs(logs), []);
      const setMaintenanceErrorStable = React.useCallback((error) => setMaintenanceError(error), []);
      const sessionList = useSessionList();
      const dialogRef = React.useRef(null);
      const openerRef = React.useRef(null);
      const wasOpenRef = React.useRef(false);
      const bodyRef = React.useRef(null);
      const chatRef = React.useRef(null);
      const chatDragRef = React.useRef(null);
      const [bodyWidth, setBodyWidth] = React.useState(0);

      React.useEffect(() => {
        if (!snap.open) return undefined;
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          closeOverlay();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
      }, [snap.open]);

      React.useEffect(() => {
        if (snap.open) {
          if (!wasOpenRef.current) {
            wasOpenRef.current = true;
            openerRef.current = overlayOpener || document.activeElement;
          }
          const dialog = dialogRef.current;
          if (dialog && !dialog.contains(document.activeElement)) {
            const close = dialog.querySelector('.wb-close');
            const target = close || dialog;
            if (target && typeof target.focus === 'function') {
              target.focus({ preventScroll: true });
            }
          }
          return undefined;
        }
        if (wasOpenRef.current) {
          wasOpenRef.current = false;
          const opener = openerRef.current;
          openerRef.current = null;
          overlayOpener = null;
          if (opener && opener.isConnected && typeof opener.focus === 'function') {
            opener.focus({ preventScroll: true });
          }
        }
        return undefined;
      }, [snap.open]);

      React.useEffect(() => {
        if (!snap.open) return;
        const dialog = dialogRef.current;
        if (!dialog) return;
        const active = document.activeElement;
        if (active === null || active === document.body || active === document.documentElement) {
          dialog.focus({ preventScroll: true });
        }
      }, [snap.open, snap.page, snap.chatPage]);

      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined;
        const root = document.documentElement;
        if (snap.open) root.setAttribute('data-wb-overlay-open', '');
        else root.removeAttribute('data-wb-overlay-open');
        return () => {
          root.removeAttribute('data-wb-overlay-open');
        };
      }, [snap.open]);

      React.useEffect(() => {
        if (!snap.open) return undefined;
        const node = bodyRef.current;
        if (!node) return undefined;
        const measure = () => {
          const width = node.getBoundingClientRect().width;
          if (width > 0) setBodyWidth(Math.round(width));
        };
        measure();
        let observer;
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(measure);
          observer.observe(node);
        }
        window.addEventListener('resize', measure);
        return () => {
          if (observer) observer.disconnect();
          window.removeEventListener('resize', measure);
        };
      }, [snap.open]);

      if (!snap.open) return null;

      const pageItem = snap.page === 'control-room'
        ? null
        : findLongItem(snap.longProjects, snap.page);
      const chatId = snap.chatPage || snap.page;
      let chatTitle = T('wb.chatCurrent');
      let chatHint = '';
      let chatError = '';
      let chatSessionId = null;
      if (chatId === 'control-room') {
        chatTitle = T('wb.chatCurrent');
        chatHint = T('wb.chatControlHint');
      } else if (chatId === 'dispatcher') {
        chatTitle = T('wb.chatDispatcherNamed', { zone: T('wb.cloud') });
        chatHint = T('wb.cloudDispatcherChatHint');
        chatError = T('wb.cloudDispatcherChatError');
      } else {
        const item = findLongItem(snap.longProjects, chatId);
        if (item && item.kind === 'maintenance') {
          const maintenance = maintenanceState.value || snap.maintenance || CLOUD_MAINTENANCE;
          const zone = maintenance.currentZone;
          const binding = maintenance.bindings ? maintenance.bindings[zone] : null;
          const sessionId = binding && binding.sessionId ? binding.sessionId : null;
          const sessionTitle = sessionId ? maintenanceSessionTitle(sessionList, sessionId) : '';
          chatSessionId = sessionId;
          chatTitle = sessionTitle || T('wb.cmChatTitle', {
            zone: zoneDisplayName(zone),
            name: displayItemName(item),
          });
          chatHint = T('wb.cmChatHint', { zone: zoneDisplayName(zone) });
          chatError = sessionId
            ? ''
            : T('wb.cmChatNoBinding', { zone: zoneDisplayName(zone) });
        } else {
          chatTitle = T('wb.chatNamed', { name: displayItemName(item) });
          chatHint = T('wb.cloudExampleChatHint');
        }
      }
      const openSession = (sessionId) => {
        if (!sessionId || !runtime || !runtime.uiWorkspace
          || typeof runtime.uiWorkspace.openSession !== 'function') return;
        closeOverlay();
        runtime.uiWorkspace.openSession(sessionId);
      };
      const openOfficial = chatSessionId && runtime && runtime.uiWorkspace
        && typeof runtime.uiWorkspace.openSession === 'function'
        ? () => openSession(chatSessionId)
        : null;

      let main;
      if (snap.page === 'control-room') main = h(CloudControlRoom, { snap, maintenance: maintenanceState });
      else if (snap.page === 'dispatcher') main = h(CloudDispatcherPage, {
        onBack: () => setState({ page: 'control-room', chatPage: 'control-room' }),
      });
      else if (pageItem && pageItem.kind === 'maintenance') {
        main = h(CloudControlMaintenancePage, {
          key: pageItem.id,
          item: pageItem,
          maintenance: maintenanceState,
          sessionList,
          onOpenSession: openSession,
        });
      } else {
        main = h(CloudEmptyPage, { item: pageItem });
      }

      const storedChatWidth = snap.chatWidths[snap.page];
      const chatWidth = Number.isFinite(storedChatWidth)
        ? (bodyWidth > 0 ? clampChatWidth(storedChatWidth, bodyWidth) : storedChatWidth)
        : null;
      const startChatDrag = () => {
        const body = bodyRef.current;
        const chat = chatRef.current;
        if (!body || !chat) return;
        const bodyRect = body.getBoundingClientRect();
        const chatRect = chat.getBoundingClientRect();
        chatDragRef.current = {
          base: chatRect.width,
          page: getCurrent().page,
        };
        if (bodyRect.width > 0) setBodyWidth(Math.round(bodyRect.width));
      };
      const dragChat = (dx) => {
        const drag = chatDragRef.current;
        if (!drag) return;
        const body = bodyRef.current;
        if (!body) return;
        const width = body.getBoundingClientRect().width;
        if (!(width > 0)) return;
        const next = clampChatWidth(drag.base - dx, width);
        const state = getCurrent();
        if (state.chatWidths[drag.page] === next) return;
        setState({ chatWidths: Object.assign({}, state.chatWidths, { [drag.page]: next }) });
      };
      const endChatDrag = () => {
        chatDragRef.current = null;
        saveLayoutNow();
      };

      return h('div', {
        className: 'wb-overlay',
        id: 'wb-overlay-dialog',
        ref: dialogRef,
        tabIndex: -1,
        role: 'dialog',
        'aria-label': T('wb.title'),
        style: { left: (snap.sidebarRight > 0 ? snap.sidebarRight : 0) + 'px' },
      },
        h('div', { className: 'wb-shell' },
          h('div', { className: 'wb-top' },
            h('div', { className: 'wb-brand' },
              h('span', { className: 'wb-brand-icon', 'aria-hidden': true }, '▦'),
              h('span', null, T('wb.title')),
              h('span', { className: 'wb-pill' }, T('wb.prototype')),
            ),
            h(CloudZoneBar),
            h('button', {
              type: 'button',
              className: 'wb-close',
              title: T('wb.closeEsc'),
              'aria-label': T('wb.close'),
              'aria-keyshortcuts': 'Escape',
              onClick: closeOverlay,
            }, '×'),
          ),
          h('div', { className: 'wb-body', ref: bodyRef },
            h('div', { className: 'wb-main' }, main),
            h(SplitHandle, {
              orientation: 'vertical',
              label: T('wb.resizeTeamChat'),
              onStart: startChatDrag,
              onDrag: dragChat,
              onEnd: endChatDrag,
            }),
            h(CloudChatPanel, {
              pageId: chatId,
              title: chatTitle,
              hint: chatHint,
              error: chatError,
              panelRef: chatRef,
              width: chatWidth,
              sessionId: chatSessionId,
              onOpenOfficial: openOfficial,
              reloadTick: maintenanceReload,
              onMaintenanceLogs: setMaintenanceLogsStable,
              onMaintenanceError: setMaintenanceErrorStable,
            }),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale', 'sessions', 'connection', 'uiWorkspace'],
      apply(ctx) {
        runtime = {
          sessions: ctx.sessions,
          connection: ctx.connection,
          uiWorkspace: ctx.uiWorkspace,
        };
        localeT = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'workbench-shell-cloud: dictionaries');
        ctx.effect(() => ctx.locale.subscribe(() => bumpRevision()), 'workbench-shell-cloud: locale');
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-plugin', 'dsh-workbench-shell-cloud');
          style.textContent = css;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'workbench-shell-cloud: styles');
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'workbench-shell-cloud.sidebar',
          order: 18,
          locale: NS,
        }, WorkbenchSidebar), 'workbench-shell-cloud: sidebar');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'workbench-shell-cloud.overlay',
          order: 100,
          locale: NS,
        }, WorkbenchOverlay), 'workbench-shell-cloud: overlay');
      },
    };
  },
});
