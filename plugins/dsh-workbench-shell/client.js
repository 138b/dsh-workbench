/**
 * Mac-local workbench integration.
 *
 * Renders the workbench sidebar section and the shell.overlay surface. Real
 * DSH sessions back the dispatcher, real long-term projects and short-term
 * workers; project and task records persist in localStorage. The three example
 * cards, Windows/Cloud dispatchers and balance/usage remain placeholders.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-workbench-shell',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = '@local/dsh-workbench-shell';

    const zh = {
      "wb.title": "工作台",
      "wb.prototype": "真实接入 · 阶段1",
      "wb.controlRoom": "控制室",
      "wb.travel": "旅行 Atlas",
      "wb.knowledge": "AI知识地图",
      "wb.resource": "资源库",
      "wb.dispatcher": "发包人",
      "wb.longTasks": "长期任务",
      "wb.shortTasks": "短期任务",
      "wb.shortQueue": "短期任务队列",
      "wb.shortTaskList": "短期任务列表",
      "wb.noShort": "暂无短期任务",
      "wb.noShortHint": "短期任务只用于不隶属长期项目的一次性独立任务；长期项目（如剪辑）本身是持续 worker，项目内工作请直接发到其主对话。",
      "wb.emptySlot": "短期任务空位",
      "wb.notBound": "未绑定",
      "wb.longTaskEmpty": "长期任务 · 未绑定真实会话",
      "wb.dispatcherEmpty": "三端发包台 · 真实会话",
      "wb.controlRoomDesc": "工作台可视化层；Mac 发包人、真实长期项目与短期任务使用真实 DSH 会话；三个示例卡仍为占位。",
      "wb.dispatcherDesc": "三端发包台；Mac 已绑定真实 DSH 发包人会话，Windows/云端本轮未接入。点击 Mac 卡片切到该真实主对话。",
      "wb.emptyTaskDesc": "未绑定真实会话",
      "wb.threeEnds": "三端来源",
      "wb.mac": "Mac",
      "wb.windows": "Windows",
      "wb.cloud": "云端",
      "wb.idle": "空闲",
      "wb.unlinked": "未接入",
      "wb.chat": "对话",
      "wb.chatCurrent": "4区 · 无主对话（控制室）",
      "wb.chatNamed": "4区 · {name} 主对话",
      "wb.chatDispatcherNamed": "4区 · {zone} 发包人主对话",
      "wb.chatEmptyTitle": "未绑定真实会话",
      "wb.chatEmpty": "未绑定真实会话",
      "wb.chatControlHint": "控制室是可视化层，不持有自己的主对话；点击真实长期项目或短期任务后，这里显示对应的真实 DSH 会话。",
      "wb.chatTaskHint": "该长期任务尚未绑定真实 DSH 主会话。",
      "wb.chatDispatcherHint": "当前活动发包人：{zone}。Mac 发包人尚未绑定真实 DSH 会话。",
      "wb.chatShortHint": "该短期任务尚未绑定真实 DSH worker 会话。目标区：{zone}。",
      "wb.composer": "输入消息…（未绑定真实会话）",
      "wb.close": "关闭",
      "wb.closeEsc": "关闭（Esc）",
      "wb.back": "返回控制室",
      "wb.zoneBoard": "三端发包台",
      "wb.zoneBoardHint": "三端卡片显示当前发包人、备用状态与工作状态；Mac 已绑定真实 DSH 发包人会话，Windows/云端本轮未接入。",
      "wb.queueEmpty": "队列为空",
      "wb.queueEmptyHint": "还没有独立一次性短期任务。长期项目（如剪辑）本身是持续 worker，项目内工作请直接发到其主对话，不要新建短期任务。",
      "wb.emptyBody": "尚未填入任务内容",
      "wb.emptyLongTail": "该长期任务尚未绑定真实 DSH 主会话；当前保持占位。",
      "wb.dispatcherBody": "Mac 发包人使用真实 DSH 会话；Windows/云端本轮仍为未接入占位；余额与用量来自官方账号与真实会话 usage。",
      "wb.shellNote": "Mac 本地真实会话已接入 · Windows/云端未接入 · 余额与用量仍为占位",
      "wb.placeholder": "输入消息…（未绑定真实会话）",
      "wb.open": "打开",
      "wb.menu": "工作台",
      "wb.zoneIdle": "空闲",
      "wb.tasksEmpty": "任务为空",
      "wb.state": "状态",
      "wb.source": "来源",
      "wb.noBinding": "未绑定",
      "wb.countLong": "{count} 个长期任务",
      "wb.countShort": "{count} 个短期任务",
      "wb.emptyZone": "暂无活动",
      "wb.emptyZoneHint": "任务接入后显示这里的状态",
      "wb.zoneMacDesc": "本机",
      "wb.zoneWindowsDesc": "另一台电脑",
      "wb.zoneCloudDesc": "ECS",
      "wb.collapse": "收起",
      "wb.genericLongEmpty": "未命名长期任务",
      "wb.controls": "控制室",
      "wb.slice3": "3区",
      "wb.slice4": "4区",
      "wb.addProject": "添加长期项目",
      "wb.addShortTask": "添加短期任务",
      "wb.editLongTask": "修改长期任务",
      "wb.editLongTaskPickTitle": "选择要修改的真实长期项目",
      "wb.editLongTaskPickDesc": "只列出已绑定真实主会话、可由发包人修改的长期项目；三个示例占位卡和发包人不在这里修改。",
      "wb.searchLongTask": "搜索长期任务",
      "wb.searchLongTaskPlaceholder": "按名称、布局、文件夹或所属区搜索",
      "wb.noLongProjectMatch": "没有匹配的真实长期项目",
      "wb.projectDialogTitle": "创建项目",
      "wb.projectDialogDesc": "填写项目文件夹并创建真实目录与真实 DSH 主会话；手动＋是旧空壳/测试项目卡逻辑，不套用发包人的 UI 设计与主对话绑定门禁；路径不存在时会自动创建目录。",
      "wb.editProjectTitle": "修改长期任务",
      "wb.editProjectDesc": "修改真实长期项目的基础配置（名称、布局模式、所属区）；项目文件夹和真实主会话保持不变，当前版本不迁移目录。",
      "wb.layoutMode": "布局模式",
      "wb.layoutName": "布局名称",
      "wb.layoutNamePlaceholder": "例如：我的工作台",
      "wb.projectFolder": "项目文件夹",
      "wb.projectFolderPlaceholder": "例如：~/Documents/projects/my-project 或 /Users/…/projects/my-project",
      "wb.projectZone": "所属区",
      "wb.projectNameRequired": "请填写布局名称",
      "wb.projectEnter": "进入工作区",
      "wb.projectCreate": "创建项目",
      "wb.projectSave": "保存修改",
      "wb.cancel": "取消",
      "wb.layoutDefaultThree": "默认三区",
      "wb.layoutSingleFocus": "单列聚焦",
      "wb.layoutTwoColumn": "双列对照",
      "wb.layoutThreeColumn": "三列看板",
      "wb.layoutChatWorkspace": "对话 + 工作区",
      "wb.layoutDocWorkspace": "文档 + 工作区",
      "wb.layoutMinimal": "极简空壳",
      "wb.layoutCustom": "自定义",
      "wb.layoutCustomHint": "自定义模式仅作为占位标记；本轮不生成真实布局。",
      "wb.projectCardKind": "长期项目 · {layout}",
      "wb.projectPageDesc": "长期项目 · {layout} · 所属区：{zone} · 文件夹：{folder}",
      "wb.folderUnset": "未设置文件夹",
      "wb.folderPrefix": "文件夹 · {folder}",
      "wb.projectFolderHint": "会在此创建真实目录，并创建一个真实 DSH 主会话（关联该目录）。",
      "wb.currentDispatcher": "当前发包人",
      "wb.standby": "备用",
      "wb.pendingCandidate": "本轮未接入",
      "wb.candidateShell": "已绑定真实会话",
      "wb.workState": "工作状态：{state}",
      "wb.workOnDuty": "值守中（真实会话）",
      "wb.workIdle": "空闲（真实会话）",
      "wb.zoneActiveHint": "当前活动发包人：{zone}。本轮仅 Mac 为真实接入。",
      "wb.zoneUnboundHint": "本轮未接入",
      "wb.bindCandidateTitle": "{zone} 发包人未接入",
      "wb.bindCandidateDesc": "本轮仅 Mac 为真实发包人会话；{zone} 仍为未绑定占位，不会创建假角色或假 worker。",
      "wb.bindCandidateAction": "知道了",
      "wb.bindCandidateAfter": "Mac 发包人会话由插件自动绑定真实 DSH 会话。",
      "wb.shortDialogTitle": "添加短期任务",
      "wb.shortDialogDesc": "短期任务只用于不隶属长期项目的一次性独立任务：创建真实 Mac worker 会话并发送任务内容/目标。长期项目（如剪辑）本身是持续 worker，项目内工作请直接发到其主对话，不要在这里新建子任务。Windows/云端本轮未接入。",
      "wb.shortName": "任务名",
      "wb.shortNamePlaceholder": "例如：整理本周回执",
      "wb.shortContent": "任务内容",
      "wb.shortContentPlaceholder": "输入任务内容（将作为 worker 的真实首条输入发送）",
      "wb.shortTargetZone": "目标区（本轮仅 Mac）",
      "wb.shortTargetUnset": "未指定",
      "wb.shortNameRequired": "请填写任务名",
      "wb.shortStatusQueued": "已派发",
      "wb.shortReceiptNone": "暂无回执",
      "wb.shortColName": "任务名",
      "wb.shortColTarget": "目标区",
      "wb.shortColStatus": "状态",
      "wb.shortColReceipt": "最近回执",
      "wb.shortOpenHint": "点击仅把 4 区切换到该 worker 的真实对话（3 区留在发包人），不会新建会话或任务卡。",
      "wb.removeShort": "移除",
      "wb.removeShortTitle": "移除短期任务",
      "wb.removeShortDesc": "将归档短期任务「{name}」的 worker 会话，并从短期任务列表移除记录；不会影响长期项目、主对话或其他任务。",
      "wb.removeShortSession": "worker 会话：{sessionId}",
      "wb.removeShortNoSession": "未绑定 worker 会话",
      "wb.removeShortAria": "移除短期任务「{name}」",
      "wb.removeShortConfirm": "移除并归档",
      "wb.removingShort": "正在归档…",
      "wb.removeShortFailed": "无法归档 worker 会话，短期任务记录保留：{message}",
      "wb.removeShortMissing": "该短期任务已不存在，可能已被其他窗口移除。",
      "wb.shortSyncArchiveFailed": "已与宿主同步，但归档已移除短期任务的 worker 会话失败：{name}（{message}）。请检查原生 Workspace 中的该会话。",
      "wb.resizeSidebarLower": "调整工作台高度",
      "wb.resizeTeamChat": "调整 4 区宽度",
      "wb.balanceUsage": "余额与用量",
      "wb.balanceSharedAccount": "共享账号",
      "wb.balanceAccountNote": "Mac / Windows / 云端共用一个 DeepSeek 账号；余额来自已登录账号，用量按主体分开统计。",
      "wb.balanceShared": "共享余额",
      "wb.balanceTotal": "总计",
      "wb.balanceSubject": "主体",
      "wb.balanceToday": "今日用量",
      "wb.balanceMonth": "本月用量",
      "wb.balanceCacheHit": "缓存命中（本月）",
      "wb.balanceLastReport": "最近上报",
      "wb.balanceRefresh": "刷新",
      "wb.balanceOfficialUsage": "官方用量",
      "wb.balanceOfficialUsageTitle": "打开 DeepSeek 官方用量页面",
      "wb.balanceLoading": "读取中…",
      "wb.balanceNoData": "暂无",
      "wb.balanceSignedOut": "未登录",
      "wb.balanceSignedOutHint": "当前未登录 DeepSeek 账号；登录后点刷新。",
      "wb.balanceQueryFailed": "余额查询失败",
      "wb.balanceNoBalance": "暂无余额数据",
      "wb.balanceRecharge": "充值钱包",
      "wb.balanceBonus": "赠送钱包",
      "wb.balanceUsageFailed": "用量读取失败",
      "wb.balanceUsagePartial": "{count} 个会话日志无法读取，统计未包含",
      "wb.balanceUsageSessions": "{count} 个会话",
      "wb.balanceUsageEvents": "usage 事件 {count}",
      "wb.balanceStale": "刷新失败，显示上次成功数据",
      "wb.balanceHostUnavailable": "Host 连接不可用，请重试",
      "wb.balanceLastSuccess": "上次成功",
      "wb.balanceUsageNote": "用量来自真实 assistant/message.usage（含子代理）；总量 = input + output + cacheRead + cacheWrite；今日/本月按 Asia/Shanghai；缓存命中率 = cacheRead / (input + cacheRead + cacheWrite)，按本月；最近上报 = 最近一条 usage 事件时间。只读统计，不做金额估算；未登录或读取失败不清零，显示真实错误。",
      "wb.realSessionBound": "已绑定真实会话",
      "wb.realSessionUnbound": "未绑定真实会话",
      "wb.realSession": "真实会话",
      "wb.chatWorkerNamed": "4区 · {name} worker 对话",
      "wb.chatRealTarget": "真实会话 · {id}",
      "wb.simplifiedView": "精简视图",
      "wb.openOfficialView": "官方完整视图",
      "wb.openOfficialViewTitle": "在官方 ChatView 中打开当前真实会话",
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
      "wb.chatIdle": "空闲",
      "wb.chatUser": "你",
      "wb.chatAssistant": "助手",
      "wb.chatTool": "工具",
      "wb.chatToolError": "工具失败",
      "wb.chatRetry": "重试",
      "wb.projectFolderRequired": "请填写项目文件夹路径",
      "wb.projectFolderInvalid": "项目文件夹必须是本机绝对路径（可使用 ~/ 开头）",
      "wb.projectFolderHomeUnavailable": "无法确定本机主目录，不能展开 ~ 路径",
      "wb.projectFolderRootNotAllowed": "不能使用根目录作为项目文件夹",
      "wb.projectFolderLocked": "已绑定真实主会话；当前版本不支持在这里迁移目录。",
      "wb.projectCreating": "正在创建目录与真实主会话…",
      "wb.projectCreateFailed": "创建项目失败：{message}",
      "wb.projectEditSaving": "正在保存…",
      "wb.projectEditFailed": "保存失败：{message}",
      "wb.shortContentRequired": "请填写任务内容",
      "wb.shortCreating": "正在创建真实 worker 会话并发送首条任务…",
      "wb.shortCreateFailed": "创建短期任务失败：{message}",
      "wb.shortTargetHint": "本轮仅 Mac 可真实派发；Windows/云端未接入。",
      "wb.shortStatusDispatched": "已派发",
      "wb.shortStatusRunning": "运行中",
      "wb.shortStatusIdle": "会话空闲",
      "wb.shortStatusMissing": "会话不可用",
      "wb.shortStatusCompleted": "已完成",
      "wb.shortStatusFailed": "失败",
      "wb.shortStatusWaiting": "待审批",
      "wb.shortStatusArchived": "已归档",
      "wb.shortStatusAborted": "已取消",
      "wb.shortStatusBlocked": "已阻塞",
      "wb.shortReceiptReal": "见 4 区真实对话",
      "wb.shortReceiptAssistant": "真实会话 assistant：{text}",
      "wb.shortReceiptWait": "等待 assistant 输出…",
      "wb.shortReceiptUnavailable": "会话不可用，无法读取回执",
      "wb.dispatcherError": "发包人会话绑定失败：{message}",
      "wb.dispatcherPreparing": "正在准备真实发包人会话…",
      "wb.dispatcherRetry": "重试绑定",
      "wb.hostStorageUnavailable": "宿主存储不可用，使用浏览器备份",
      "wb.shortPromptTaskLabel": "短期任务：",
      "wb.shortPromptZoneLabel": "目标区：",
      "wb.shortPromptContentLabel": "任务内容：",
      "wb.projectBoundBody": "该长期项目已绑定真实 DSH 主会话；业务继续请使用右侧 4 区原主对话，不要新建会话。",
      "wb.chatRealUnavailable": "真实会话不可用",
      "wb.chatLoadOlderError": "加载更早消息失败：{message}",
      "wb.clipCurrentProjectValue": "当前项目：{name}",
      "wb.clipRootProject": "根目录",
      "wb.clipProjectAuto": "自动跟随最近媒体变化",
      "wb.clipCurrentProject": "当前项目",
      "wb.mvWaitingUpload": "等待上传",
      "wb.mvAnalyzing": "AI 分析中",
      "wb.mvPromptReady": "提示词方案已生成",
      "wb.mvWaitingVideos": "等待上传视频",
      "wb.mvWaitingConfirm": "等待确认生成 MV",
      "wb.mvEditing": "剪辑中",
      "wb.mvPreviewReady": "预览完成",
      "wb.mvExporting": "正式导出中",
      "wb.mvDone": "完成",
      "wb.mvError": "真实错误",
      "wb.mvExisting": "旧项目只读审片",
      "wb.mvSongTitle": "歌曲名",
      "wb.mvSongPlaceholder": "留空则用音频名/日期",
      "wb.mvTarget": "目标时长",
      "wb.mvFull": "完整歌曲",
      "wb.mv60": "60 秒试剪（AI 自动选段）",
      "wb.mvTrim": "截取",
      "wb.mvStart": "开始秒",
      "wb.mvEnd": "结束秒",
      "wb.mvAudio": "音频",
      "wb.mvLyrics": "歌词",
      "wb.mvPromptPlan": "提示词方案",
      "wb.mvPromptWait": "等待 AI 生成提示词方案…",
      "wb.mvPromptMissing": "提示词方案尚未生成",
      "wb.mvPromptError": "提示词方案读取失败",
      "wb.mvOutStart": "起",
      "wb.mvOutEnd": "止",
      "wb.mvLyricsField": "歌词",
      "wb.mvVisual": "画面",
      "wb.mvPromptField": "Prompt",
      "wb.mvNegativePrompt": "Negative prompt",
      "wb.mvCopyAll": "复制全部",
      "wb.mvCopy": "复制",
      "wb.mvExportPrompts": "导出",
      "wb.mvCopied": "已复制",
      "wb.mvVideos": "视频素材",
      "wb.mvVideosHint": "提示词方案生成后上传外部工具生成的视频；全部上传后确认生成 MV。",
      "wb.mvUploadVideos": "上传视频",
      "wb.mvNoVideos": "尚无视频",
      "wb.mvConfirm": "确认生成 MV",
      "wb.mvConfirming": "触发中…",
      "wb.mvConfirmDisabled": "需要提示词方案和至少一个视频",
      "wb.mvExportAction": "确认导出正式成片",
      "wb.mvExportingAction": "触发导出中…",
      "wb.mvExportDisabled": "需要低清预览",
      "wb.mvUploading": "上传中…",
      "wb.mvUploadFailed": "上传失败",
      "wb.mvRetry": "重试",
      "wb.mvCreating": "创建项目…",
      "wb.mvAudioLabel": "音频",
      "wb.mvLyricsLabel": "歌词",
      "wb.mvTargetLabel": "目标",
      "wb.mvDrop": "拖拽或选择文件",
      "wb.mvFileError": "文件类型/大小不符合",
      "wb.mvTriggerError": "触发失败",
      "wb.mvAdvanced": "高级/人工修改",
      "wb.mvChatCollapse": "收起",
      "wb.mvChatHidden": "4 区已收起；标准流程在 3 区完成。",
      "wb.mvNoAudio": "请先选择音频",
      "wb.mvPromptTitle": "标题",
      "wb.mvPromptStyle": "风格",
      "wb.mvKeywords": "关键意象",
      "wb.mvShortPrompt": "短提示",
      "wb.mvPromptEn": "英文短提示",
      "wb.mvInlineTitle": "音频/歌词上传",
      "wb.mvInlineHint": "音频+歌词齐全后自动新建 MV 并解析提示词；AI 只出提示词，视频自行上传。",
      "wb.mvAutoStart": "齐全后自动解析",
      "wb.mvWaitAudio": "等待音频",
      "wb.mvWaitLyrics": "等待歌词",
      "wb.mvReadyForPrompt": "准备解析…",
      "wb.mvUploaded": "已上传",
      "wb.mvRecentProject": "已创建并切换到 {name}",
      "wb.mvNoLyrics": "请选择歌词文件（音频+歌词齐全后自动解析）",
      "wb.mvExistingOnly": "当前旧项目；上传音频+歌词会自动新建并切换到新 MV 项目。",
      "wb.mvVideoClickHint": "点击视频可切到预览；列表可上下滚动。",
      "wb.mvVideoRetry": "重试上传",
      "wb.mvSlotEmpty": "等待选择",
      "wb.clipPlanSource": "来自 analysis/edit-plan.json",
      "wb.clipPlanReadOnly": "只读计划",
      "wb.clipPlanMissing": "未找到 analysis/edit-plan.json",
      "wb.clipPlanUnreadable": "无法读取编辑计划",
      "wb.clipPlanStale": "无法读取最新编辑计划，显示上一份",
      "wb.clipNotProvided": "未提供",
      "wb.clipTimelineRealChip": "真实编辑计划",
      "wb.clipTimelineRealHint": "来自 analysis/edit-plan.json · 只读",
      "wb.clipTimelineMissing": "未找到编辑计划",
      "wb.clipTimelineMissingHint": "当前项目没有 analysis/edit-plan.json，不显示假时间线。",
      "wb.clipTimelineError": "无法读取编辑计划",
      "wb.clipTimelineErrorHint": "计划读取/解析失败；不显示假时间线。",
      "wb.clipTimelineStale": "无法读取最新编辑计划，显示上一份",
      "wb.clipTimelineBpmMissing": "节拍/BPM：计划未提供（未推断）",
      "wb.clipTimelinePlayhead": "播放头",
      "wb.clipTimelineShotCount": "{count} 个镜头",
      "wb.clipTimelineSubtitleCount": "{count} 条字幕",
      "wb.clipTimelineUsedClips": "{count} 个使用中的素材",
      "wb.clipTimelineDuration": "整段 {duration}",
      "wb.clipLoading": "读取中…",
      "wb.clipShotCount": "镜头 {index}/{total}",
      "wb.clipShotClipIndex": "素材编号",
      "wb.clipShotClipDescription": "素材描述",
      "wb.clipShotNote": "画面备注",
      "wb.clipShotSrcIn": "源入点",
      "wb.clipShotSrcOut": "源出点",
      "wb.clipShotOutStart": "时间线入点",
      "wb.clipShotOutEnd": "时间线出点",
      "wb.clipShotFrames": "帧数",
      "wb.clipShotCrop": "裁切",
      "wb.clipShotWatermark": "水印",
      "wb.clipShotSourceSize": "源尺寸",
      "wb.clipShotClickHint": "点击时间线镜头可选中并跳转到该镜头。",
      "wb.clipShotMissing": "未找到编辑计划",
      "wb.clipShotMissingHint": "当前项目没有可用的 analysis/edit-plan.json；不显示假镜头。",
      "wb.clipShotErrorHint": "编辑计划无法读取；不显示假镜头。",
      "wb.clipFlowShotsReady": "已载入 {count} 个真实镜头",
      "wb.clipChatCta": "4区 · {name} 主对话",
      "wb.clipSubtitle": "音乐 + Kling / 即梦素材 → 卡点 MV",
      "wb.clipWaitingMedia": "待素材",
      "wb.clipNoMedia": "素材与成片从当前项目只读读取；本页不改文件，不执行真实拼剪、渲染或导出。",
      "wb.clipPreview": "预览",
      "wb.clipPreviewPending": "待生成",
      "wb.clipPreviewEmpty": "未找到可播放视频",
      "wb.clipPreviewEmptyText": "previews/ 与 output/ 中没有可播放视频；素材区显示已扫描到的真实媒体文件。",
      "wb.clipPreviewMeta": "{duration} · {resolution}",
      "wb.clipDurationPlaceholder": "—:—",
      "wb.clipPlayer": "预览播放器",
      "wb.clipPlay": "播放",
      "wb.clipPause": "暂停",
      "wb.clipBpmPlaceholder": "BPM 未载入",
      "wb.clipBeatsPending": "节拍未载入",
      "wb.clipLowRes": "低清",
      "wb.clipNoPreview": "无预览视频",
      "wb.clipPreviewHint": "当前没有可播放的视频",
      "wb.clipCurrentShot": "当前镜头",
      "wb.clipNoShot": "未选择镜头",
      "wb.clipNoShotHint": "本轮不生成结构化镜头数据；可从素材区切换真实预览。",
      "wb.clipShotNumber": "镜头编号",
      "wb.clipShotSource": "素材来源",
      "wb.clipShotBeat": "节拍",
      "wb.clipShotDuration": "时长",
      "wb.clipShotTransition": "转场",
      "wb.clipShotFit": "适配",
      "wb.clipShotHint": "本轮不生成真实时间线/镜头数据；4 区主对话继续处理剪辑内容。",
      "wb.clipTimeline": "时间线",
      "wb.clipTimelineChip": "真实编辑计划",
      "wb.clipTimelineHint": "来自 analysis/edit-plan.json · 只读",
      "wb.clipTrackMusic": "音乐",
      "wb.clipTrackVideo": "画面",
      "wb.clipTrackText": "字幕",
      "wb.clipTrackRender": "输出",
      "wb.clipTrackEmpty": "暂无结构化片段",
      "wb.clipTimelineEmpty": "本轮不生成真实时间线；真实素材与成片仅用于预览。",
      "wb.clipTimelinePending": "未生成",
      "wb.clipPlayhead": "播放头",
      "wb.clipRulerPending": "节拍刻度待分析",
      "wb.clipMaterials": "素材",
      "wb.clipMaterialsPending": "待上传",
      "wb.clipMaterialMusic": "音乐",
      "wb.clipMaterialKling": "Kling 素材",
      "wb.clipMaterialJimeng": "即梦素材",
      "wb.clipMaterialPending": "待上传",
      "wb.clipMaterialHint": "素材区只读扫描当前项目 inbox（含 clips/audio 等）、previews、output、analysis 中的真实媒体；排除 remotion/public 与 scripts；点击切换预览。",
      "wb.clipMaterialOriginal": "不移动/覆盖/删除剪辑目录中的素材与成片；本页不执行真实剪辑/渲染。",
      "wb.clipRefresh": "刷新",
      "wb.clipRefreshTitle": "刷新项目文件与剪辑主对话状态",
      "wb.clipReadOnly": "只读审片",
      "wb.clipTrainingNote": "关键词训练当前：方案一「反馈记忆 + 风格检索」——先用你的调整积累反馈；每次调整及原因都会记入剪辑风格记忆，等数据足够后再评估切换到方案二「本地小模型重排」。",
      "wb.clipReadOnlyNote": "素材与成片从当前项目只读读取；本页不改动文件，不执行真实拼剪、渲染或导出。",
      "wb.clipInventoryError": "项目文件/状态读取失败",
      "wb.clipMainStatusRunning": "主对话：执行中",
      "wb.clipMainStatusIdle": "主对话：空闲",
      "wb.clipMainStatusArchived": "主对话：已归档",
      "wb.clipMainStatusUnavailable": "主对话：不可用",
      "wb.clipMainStatusLoading": "主对话状态读取中",
      "wb.clipSourcePreview": "低清预览",
      "wb.clipSourceOutput": "成片",
      "wb.clipSourceInbox": "原始素材",
      "wb.clipSourceClips": "工作副本",
      "wb.clipSourceAnalysis": "分析文件",
      "wb.clipSourceFile": "文件",
      "wb.clipKindVideo": "视频",
      "wb.clipKindAudio": "音频",
      "wb.clipKindImage": "图片",
      "wb.clipKindFile": "文件",
      "wb.clipMediaCount": "{count} 个真实文件",
      "wb.clipMediaSub": "只读扫描",
      "wb.clipMediaInfo": "{kind} · {size}",
      "wb.clipMediaSelected": "正在预览",
      "wb.clipMediaEmpty": "未找到真实媒体文件",
      "wb.clipMediaEmptyHint": "只扫描当前项目 inbox（含 clips/audio）、previews、output、analysis 的真实媒体。",
      "wb.clipShotNoData": "暂无结构化数据",
      "wb.clipPreviewFailed": "视频无法播放",
      "wb.clipPreviewFailedText": "浏览器无法解码此文件，或媒体接口返回错误；未伪造预览。",
      "wb.clipNoLowPreview": "暂无低清预览",
      "wb.clipNoOutput": "暂无成片",
      "wb.clipRenderReadOnly": "只读文件状态",
      "wb.clipRenderAutoPreview": "当前自动预览",
      "wb.clipRenderExternal": "外部交付",
      "wb.clipRenderExternalPending": "未由本页验证",
      "wb.clipFlowMaterialsReady": "已检测到真实素材",
      "wb.clipFlowMaterialsEmpty": "inbox/ 暂无媒体",
      "wb.clipFlowAnalysisPending": "计划未提供 BPM/节拍",
      "wb.clipFlowShotsPending": "计划未提供镜头",
      "wb.clipFlowPreviewReady": "可审片：{source}",
      "wb.clipFlowPreviewEmpty": "暂无视频可审",
      "wb.clipFlowOutputReady": "output/ 已有成片；外部交付未验证",
      "wb.clipFlowOutputEmpty": "output/ 暂无成片",
      "wb.clipWorkflow": "工作流",
      "wb.clipWorkflowSub": "卡点 MV 生产流程",
      "wb.clipStep1": "接入素材与音乐",
      "wb.clipStep2": "分析 BPM / 节拍",
      "wb.clipStep3": "素材预处理 / 分镜",
      "wb.clipStep4": "预览与确认",
      "wb.clipStep5": "最终导出",
      "wb.clipWorkflowPending": "待开始",
      "wb.clipRenderDelivery": "渲染与交付",
      "wb.clipLocalRender": "本地文件",
      "wb.clipPreviewProgress": "低清预览",
      "wb.clipProgressPending": "待生成",
      "wb.clipRenderSpec": "1080p · H.264 / AAC",
      "wb.clipRenderEngine": "Remotion",
      "wb.clipIntermediate": "中间产物",
      "wb.clipIntermediateValue": "本地 {path}",
      "wb.clipFinal": "最终成品",
      "wb.clipFinalValue": "小新PSSD + 百度网盘，各一份",
      "wb.clipFinalExportButton": "最终导出（预览确认后）",
      "wb.clipUiNotBoundTitle": "尚未绑定界面设计",
      "wb.clipUiNotBoundBody": "该真实项目已绑定主会话，但还没有 3 区专属 UI 设计/实现。请先与发包人确认界面设计；4 区主对话仍可使用。",
      "wb.clipUiNotBoundTag": "等待 UI 设计",
      "wb.clipSplitSide": "调整剪辑侧栏宽度",
      "wb.clipSplitTimeline": "调整预览区与时间线高度",
      "wb.clipSplitShot": "调整预览区与当前镜头宽度",
      "wb.clipPageDesc": "本页是剪辑任务的 3 区可视化/审片层；4 区仍是「{name}」主对话，风格、镜头和节奏修改在 4 区里说。",
      "wb.clipTime": "时间",
      "wb.projectUi": "3 区 UI 设计",
      "wb.projectUiPlaceholder": "选择已确认并注册的 3 区 UI",
      "wb.projectUiHint": "只列出已注册且已确认的 3 区 UI；未完成 UI 设计/实现不能创建真实长期项目。",
      "wb.projectUiRequired": "必须选择并绑定一个已确认、已注册的 3 区 UI 设计，才能创建真实长期项目。",
      "wb.projectUiUnbound": "未绑定 UI 设计",
      "wb.projectUiLocked": "UI 绑定在创建时确定；编辑不改变。",
      "wb.projectMainSession": "真实主对话",
      "wb.projectMainSessionHint": "创建时会先创建真实主对话并绑定 mainSessionId；主对话创建/绑定失败则项目不创建，不留下半张卡片。",
      "wb.projectMainSessionBound": "已绑定真实主对话：{id}",
      "wb.projectMainRequired": "真实主对话未创建/未绑定，项目创建失败。",
      "wb.projectWorkspaceRequired": "项目主会话需要挂到对应 DSH Workspace。",
      "wb.projectWorkspaceFailed": "项目主会话已创建，但挂到 DSH Workspace 失败：{message}",
      "wb.projectWorkspaceNotAttached": "项目主会话未出现在对应 DSH Workspace 的会话列表。",
      "wb.clipUiName": "剪辑工作台 UI（clip-workbench）",
      "wb.clipUiDesc": "剪辑项目的 3 区专属 UI（设计图 clip-workbench-ui.png）",
      "wb.dispatcherProjectDialogTitle": "添加发包人长期任务",
      "wb.upgradeWorker": "升级现有 worker",
      "wb.upgradeWorkerTitle": "升级现有 worker 为长期任务",
      "wb.upgradeWorkerDesc": "选择现有会话作为长期项目主对话。同一会话保留；只改项目归属和会话标题，不新建/归档会话，不改 cwd、preset、历史或 Workspace。",
      "wb.upgradeWorkerSearch": "搜索",
      "wb.upgradeWorkerSearchPlaceholder": "标题 / cwd / Workspace",
      "wb.upgradeWorkerLoading": "会话列表加载中…",
      "wb.upgradeWorkerEmpty": "没有可升级的 worker 会话",
      "wb.upgradeWorkerEmptyHint": "已排除：已归档、owner 发包人、已绑定长期主对话、子代理/侧对话、Windows/云端，以及没有 Workspace 归属的会话。",
      "wb.upgradeWorkerNeedSelect": "请选择要升级的会话",
      "wb.upgradeWorkerName": "长期项目名",
      "wb.upgradeWorkerNamePlaceholder": "例如：控制台维护",
      "wb.upgradeWorkerFolder": "项目文件夹（来自会话 cwd，不移动）",
      "wb.upgradeWorkerShortHint": "该会话当前有短期任务记录；升级后会移除 shortTask 记录，不归档会话。",
      "wb.upgradeWorkerConfirm": "升级并改名",
      "wb.upgradingWorker": "正在升级…",
      "wb.upgradeWorkerFailed": "升级失败：{message}",
      "wb.upgradeWorkerConflict": "另一窗口更新了 Host 状态，已刷新；请重试。",
      "wb.upgradeWorkerWorkspace": "Workspace",
      "wb.upgradeWorkerStatusRunning": "运行中",
      "wb.upgradeWorkerStatusWaiting": "待审批",
      "wb.upgradeWorkerStatusIdle": "空闲",
      "wb.upgradeWorkerStatusBlank": "空会话",
      "wb.dispatcherProjectDialogDesc": "发包人添加真实长期任务：必须先有已确认的 UI 设计（已实现或 UI 实现中占位），并自动创建/绑定真实主对话；UI 或主对话失败不留半截卡片。",
      "wb.projectUiDesign": "UI 设计",
      "wb.projectUiSelectPlaceholder": "选择已确认的 UI 设计",
      "wb.projectUiImplemented": "已实现",
      "wb.projectUiPendingOption": "已确认设计稿 · UI 实现中",
      "wb.projectUiPendingHint": "允许先建项目卡，3 区展示已确认设计稿/摘要与「UI 实现中」占位；UI 实现注册后切换真实 UI，不重建项目或会话。",
      "wb.projectUiDesignRef": "设计稿引用",
      "wb.projectUiDesignRefPlaceholder": "设计图路径或可访问 URL",
      "wb.projectUiDesignSummary": "设计摘要",
      "wb.projectUiDesignSummaryPlaceholder": "摘要：布局、主区、侧栏、交互",
      "wb.projectUiConfirmed": "我确认该 UI 设计已在需求确认阶段经用户确认",
      "wb.projectUiDesignRequired": "发包人添加真实长期任务必须选择已确认 UI 设计；UI 实现中需填写设计稿引用和摘要，并确认设计。",
      "wb.projectUiManualShell": "手动＋空壳（未绑定 UI 设计）",
      "wb.projectUiUpgraded": "由现有会话升级（无专属 UI）",
      "wb.projectUiPendingReadonly": "UI 实现中（尚未绑定已实现 UI）",
      "wb.projectUiPendingPageTitle": "UI 实现中",
      "wb.projectUiPendingPageDesc": "已确认的 UI 设计稿和摘要保存在项目记录里；真实 UI 实现完成并注册后会切换到完整界面，不重建项目、不新建主会话。",
      "wb.projectUiPendingSwitch": "UI 实现完成后切换真实 UI；项目和主对话保持不变。",
      "wb.projectUiImplementedId": "已实现 UI",
      "wb.projectUiPendingNotBound": "未绑定（UI 实现中）",
      "wb.projectUiStatus": "UI 状态",
      "wb.projectUiStatusPending": "UI 实现中",
      "wb.projectUiDesignConfirmed": "已确认的 UI 设计",
      "wb.projectUiDesignInfo": "已确认设计",
      "wb.projectUiConfirmedAt": "确认时间",
      "wb.projectUiDesignSummaryMissing": "设计摘要未记录",
      "wb.projectUiDesignImage": "已确认的 UI 设计稿",
      "wb.projectUiDesignImageUnavailable": "设计稿引用已保存；当前为本地路径或非图片 URL，浏览器不直接渲染。",
      "wb.cmUiName": "控制台维护",
      "wb.cmUiDesc": "三端维护者绑定与只读维护日志时间线",
      "wb.backupUiName": "工作台版本库",
      "wb.backupUiDesc": "简单备份面板（仅备份元数据）",
      "wb.backupPageDesc": "公开脱敏源码/文档 + 私有真实状态；本面板只显示备份元数据，不显示真实状态内容、sessionId、凭据、余额或个人数据。",
      "wb.backupRepos": "仓库",
      "wb.backupPublic": "公开仓库",
      "wb.backupPrivate": "私有仓库",
      "wb.backupOpenRepo": "打开仓库",
      "wb.backupStatus": "状态",
      "wb.backupStatusReady": "已就绪",
      "wb.backupStatusPending": "等待中",
      "wb.backupStatusSyncing": "同步中",
      "wb.backupStatusError": "错误",
      "wb.backupStatusNever": "尚未快照",
      "wb.backupLastSnapshot": "上次快照",
      "wb.backupNoSnapshot": "尚未快照",
      "wb.backupNoSnapshotHint": "首次备份任务由 root 下发给独立主对话后生成。",
      "wb.backupTag": "Tag",
      "wb.backupCommit": "Commit",
      "wb.backupTime": "时间",
      "wb.backupVersions": "最近版本",
      "wb.backupVersionCount": "{count} 个版本",
      "wb.backupNoVersions": "暂无版本",
      "wb.backupRestore": "恢复说明",
      "wb.backupRestoreEmpty": "等待备份 worker 写入恢复说明",
      "wb.backupUpdatedAt": "更新时间",
      "wb.backupNotAvailable": "—",
      "wb.backupLoading": "读取备份状态…",
      "wb.backupError": "读取备份状态失败：{message}",
      "wb.backupNoMain": "独立主对话尚未绑定",
      "wb.backupTrigger": "立即整理并推送快照",
      "wb.backupTriggering": "正在触发…",
      "wb.backupTriggered": "已向独立主对话发送触发消息（等待处理）",
      "wb.backupTriggerError": "触发失败：{message}",
      "wb.backupTriggerHint": "此按钮只向本项目独立主对话发送一条触发消息；Git/备份由该主对话执行，本面板不执行。",
      "wb.backupPageNote": "公开仓库只放脱敏源码/文档；私有仓库放真实状态。面板只读元数据，公开仓库不展示私有内容。",
      "wb.backupStateFile": "状态文件由备份 worker 维护",
      "wb.backupMain": "独立主对话",
      "wb.backupMainHint": "主对话已独立绑定；面板不显示真实 sessionId。",
      "wb.cmPageDesc": "控制台维护 · 三端维护者与只读维护日志时间线。当前终端固定显示自己的维护者；点击其他终端卡片只筛选日志。",
      "wb.cmHint": "点击终端卡片只切换日志筛选，不打开 Windows/云端远程会话；4 区始终使用当前终端自己的维护者。",
      "wb.cmReadOnly": "日志只读；每次维护收尾由维护者在 Host 维护日志追加一条结构化记录。",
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
      "wb.cmExpand": "展开",
      "wb.cmCollapse": "收起",
      "wb.cmExpandLog": "展开维护日志",
      "wb.cmCollapseLog": "收起维护日志",
      "wb.cmLoading": "正在读取维护数据…",
      "wb.cmLoadError": "维护数据读取失败：{message}",
      "wb.cmChatTitle": "4区 · {zone} 维护者 · {name}",
      "wb.cmChatHint": "当前终端（{zone}）维护者会话",
      "wb.cmChatNoBinding": "当前终端（{zone}）未绑定维护者",
      "wb.cmChatPreparing": "正在读取当前终端维护者…"
    };
    const en = {
      "wb.title": "Workbench",
      "wb.prototype": "Real integration · phase 1",
      "wb.controlRoom": "Control room",
      "wb.travel": "Travel Atlas",
      "wb.knowledge": "AI knowledge map",
      "wb.resource": "Resource library",
      "wb.dispatcher": "Dispatcher",
      "wb.longTasks": "Long-term tasks",
      "wb.shortTasks": "Short-term tasks",
      "wb.shortQueue": "Short-term task queue",
      "wb.shortTaskList": "Short-term task list",
      "wb.noShort": "No short-term tasks yet",
      "wb.noShortHint": "Short-term tasks are only for standalone one-off work that does not belong to a long-term project. A long-term project (such as Editing) is itself a persistent worker; send project work directly to its main conversation.",
      "wb.emptySlot": "Short-term task slot",
      "wb.notBound": "Not bound",
      "wb.longTaskEmpty": "Long-term task · no real session bound",
      "wb.dispatcherEmpty": "Three-end dispatch board · real session",
      "wb.controlRoomDesc": "Visual workbench layer; the Mac dispatcher, real long-term projects and short-term tasks use real DSH sessions; the three example cards remain placeholders.",
      "wb.dispatcherDesc": "Three-end dispatch board; Mac is bound to a real DSH dispatcher session, while Windows/Cloud are not connected this round. Click the Mac card to open that real main conversation.",
      "wb.emptyTaskDesc": "No real session bound",
      "wb.threeEnds": "Three-end source",
      "wb.mac": "Mac",
      "wb.windows": "Windows",
      "wb.cloud": "Cloud",
      "wb.idle": "Idle",
      "wb.unlinked": "Not connected",
      "wb.chat": "Chat",
      "wb.chatCurrent": "Zone 4 · No conversation (control room)",
      "wb.chatNamed": "Zone 4 · {name} main conversation",
      "wb.chatDispatcherNamed": "Zone 4 · {zone} dispatcher main conversation",
      "wb.chatEmptyTitle": "No real session bound",
      "wb.chatEmpty": "No real session bound",
      "wb.chatControlHint": "The control room is a visual layer and has no main conversation of its own; when you open a real long-term project or short-term task, this area shows its real DSH session.",
      "wb.chatTaskHint": "This long-term task is not bound to a real DSH main session yet.",
      "wb.chatDispatcherHint": "Current active dispatcher: {zone}. The Mac dispatcher is not bound to a real DSH session yet.",
      "wb.chatShortHint": "This short-term task is not bound to a real DSH worker session yet. Target zone: {zone}.",
      "wb.composer": "Type a message… (no real session bound)",
      "wb.close": "Close",
      "wb.closeEsc": "Close (Esc)",
      "wb.back": "Back to control room",
      "wb.zoneBoard": "Three-end dispatch board",
      "wb.zoneBoardHint": "The three-end cards show the current dispatcher, standby state and work state; Mac is bound to a real DSH dispatcher session, while Windows/Cloud are not connected this round.",
      "wb.queueEmpty": "Queue is empty",
      "wb.queueEmptyHint": "No standalone one-off short-term tasks yet. A long-term project (such as Editing) is itself a persistent worker; send project work directly to its main conversation instead of creating a short-term task.",
      "wb.emptyBody": "No task content yet",
      "wb.emptyLongTail": "This long-term task is not bound to a real DSH main session yet; it remains a placeholder.",
      "wb.dispatcherBody": "The Mac dispatcher uses a real DSH session; Windows and Cloud remain unconnected placeholders this round; balance and usage use the official account and real session usage.",
      "wb.shellNote": "Mac local real sessions connected · Windows/Cloud not connected · balance and usage remain placeholders",
      "wb.placeholder": "Type a message… (no real session bound)",
      "wb.open": "Open",
      "wb.menu": "Workbench",
      "wb.zoneIdle": "Idle",
      "wb.tasksEmpty": "No tasks",
      "wb.state": "State",
      "wb.source": "Source",
      "wb.noBinding": "Not bound",
      "wb.countLong": "{count} long-term tasks",
      "wb.countShort": "{count} short-term tasks",
      "wb.emptyZone": "No activity",
      "wb.emptyZoneHint": "Status will appear here when tasks are connected",
      "wb.zoneMacDesc": "Local machine",
      "wb.zoneWindowsDesc": "Another computer",
      "wb.zoneCloudDesc": "ECS",
      "wb.collapse": "Collapse",
      "wb.genericLongEmpty": "Unnamed long-term task",
      "wb.controls": "Control room",
      "wb.slice3": "Zone 3",
      "wb.slice4": "Zone 4",
      "wb.addProject": "Add long-term project",
      "wb.addShortTask": "Add short-term task",
      "wb.editLongTask": "Edit long-term task",
      "wb.editLongTaskPickTitle": "Select a real long-term project to edit",
      "wb.editLongTaskPickDesc": "Only long-term projects bound to a real main session and eligible for dispatcher editing are listed; the three example placeholders and the dispatcher are not edited here.",
      "wb.searchLongTask": "Search long-term tasks",
      "wb.searchLongTaskPlaceholder": "Search by name, layout, folder or zone",
      "wb.noLongProjectMatch": "No matching real long-term projects",
      "wb.projectDialogTitle": "Create project",
      "wb.projectDialogDesc": "Enter a project folder to create the real directory and real DSH main session; manual + uses the old empty/test project-card logic and does not apply the dispatcher UI-design or main-session binding gate. Missing directories are created automatically.",
      "wb.editProjectTitle": "Edit long-term task",
      "wb.editProjectDesc": "Edit the basic settings of a real long-term project (name, layout mode, zone); the folder and real main session stay as they are, and this version does not migrate directories.",
      "wb.layoutMode": "Layout mode",
      "wb.layoutName": "Layout name",
      "wb.layoutNamePlaceholder": "e.g. My workspace",
      "wb.projectFolder": "Project folder",
      "wb.projectFolderPlaceholder": "e.g. ~/Documents/projects/my-project or /Users/…/projects/my-project",
      "wb.projectZone": "Zone",
      "wb.projectNameRequired": "Please enter a layout name",
      "wb.projectEnter": "Enter workspace",
      "wb.projectCreate": "Create project",
      "wb.projectSave": "Save changes",
      "wb.cancel": "Cancel",
      "wb.layoutDefaultThree": "Default three-zone",
      "wb.layoutSingleFocus": "Single-column focus",
      "wb.layoutTwoColumn": "Two-column compare",
      "wb.layoutThreeColumn": "Three-column board",
      "wb.layoutChatWorkspace": "Chat + workspace",
      "wb.layoutDocWorkspace": "Document + workspace",
      "wb.layoutMinimal": "Minimal shell",
      "wb.layoutCustom": "Custom",
      "wb.layoutCustomHint": "Custom mode is only a placeholder marker; no real layout is generated this round.",
      "wb.projectCardKind": "Long-term project · {layout}",
      "wb.projectPageDesc": "Long-term project · {layout} · Zone: {zone} · Folder: {folder}",
      "wb.folderUnset": "No folder set",
      "wb.folderPrefix": "Folder · {folder}",
      "wb.projectFolderHint": "A real directory will be created here, along with a real DSH main session associated with it.",
      "wb.currentDispatcher": "Current dispatcher",
      "wb.standby": "Standby",
      "wb.pendingCandidate": "Not connected this round",
      "wb.candidateShell": "Real session bound",
      "wb.workState": "Work state: {state}",
      "wb.workOnDuty": "On duty (real session)",
      "wb.workIdle": "Idle (real session)",
      "wb.zoneActiveHint": "Current active dispatcher: {zone}. Only Mac is truly connected this round.",
      "wb.zoneUnboundHint": "Not connected this round",
      "wb.bindCandidateTitle": "{zone} dispatcher is not connected",
      "wb.bindCandidateDesc": "Only Mac has a real dispatcher session this round; {zone} remains an unbound placeholder and no fake role or worker will be created.",
      "wb.bindCandidateAction": "OK",
      "wb.bindCandidateAfter": "The Mac dispatcher session is automatically bound to a real DSH session by the plugin.",
      "wb.shortDialogTitle": "Add short-term task",
      "wb.shortDialogDesc": "Short-term tasks are only for standalone one-off work that does not belong to a long-term project: create a real Mac worker session and send the task content/target. A long-term project (such as Editing) is itself a persistent worker; send project work directly to its main conversation instead of creating a subtask here. Windows and Cloud are not connected this round.",
      "wb.shortName": "Task name",
      "wb.shortNamePlaceholder": "e.g. Summarize this week’s receipts",
      "wb.shortContent": "Task content",
      "wb.shortContentPlaceholder": "Enter task content (sent as the worker’s real first input)",
      "wb.shortTargetZone": "Target zone (Mac only this round)",
      "wb.shortTargetUnset": "Unspecified",
      "wb.shortNameRequired": "Please enter a task name",
      "wb.shortStatusQueued": "Dispatched",
      "wb.shortReceiptNone": "No receipts yet",
      "wb.shortColName": "Task name",
      "wb.shortColTarget": "Target zone",
      "wb.shortColStatus": "Status",
      "wb.shortColReceipt": "Latest receipt",
      "wb.shortOpenHint": "Clicking only switches Zone 4 to this worker’s real conversation (Zone 3 stays on the dispatcher); it does not create a session or task card.",
      "wb.removeShort": "Remove",
      "wb.removeShortTitle": "Remove short-term task",
      "wb.removeShortDesc": "Archives the worker session for “{name}” and removes the record from the short-term task list; other long-term projects, main conversations and tasks are not touched.",
      "wb.removeShortSession": "Worker session: {sessionId}",
      "wb.removeShortNoSession": "No worker session bound",
      "wb.removeShortAria": "Remove short-term task “{name}”",
      "wb.removeShortConfirm": "Remove and archive",
      "wb.removingShort": "Archiving…",
      "wb.removeShortFailed": "Could not archive the worker session; the short-term task record was kept: {message}",
      "wb.removeShortMissing": "This short-term task no longer exists; another window may have removed it.",
      "wb.shortSyncArchiveFailed": "Synced with the Host, but archiving the worker session of a removed short-term task failed: {name} ({message}). Check that session in the native Workspace.",
      "wb.resizeSidebarLower": "Resize workbench height",
      "wb.resizeTeamChat": "Resize Zone 4 width",
      "wb.balanceUsage": "Balance & usage",
      "wb.balanceSharedAccount": "Shared account",
      "wb.balanceAccountNote": "Mac / Windows / Cloud share one DeepSeek account; balance comes from the signed-in account and usage is tracked per zone.",
      "wb.balanceShared": "Shared balance",
      "wb.balanceTotal": "Total",
      "wb.balanceSubject": "Zone",
      "wb.balanceToday": "Today",
      "wb.balanceMonth": "This month",
      "wb.balanceCacheHit": "Cache hit (month)",
      "wb.balanceLastReport": "Last report",
      "wb.balanceRefresh": "Refresh",
      "wb.balanceOfficialUsage": "Official usage",
      "wb.balanceOfficialUsageTitle": "Open the official DeepSeek usage page",
      "wb.balanceLoading": "Loading…",
      "wb.balanceNoData": "No data",
      "wb.balanceSignedOut": "Signed out",
      "wb.balanceSignedOutHint": "No DeepSeek account is signed in; sign in and refresh.",
      "wb.balanceQueryFailed": "Balance query failed",
      "wb.balanceNoBalance": "No wallet data",
      "wb.balanceRecharge": "Recharge wallet",
      "wb.balanceBonus": "Bonus wallet",
      "wb.balanceUsageFailed": "Usage read failed",
      "wb.balanceUsagePartial": "{count} session log(s) could not be read and are not included",
      "wb.balanceUsageSessions": "{count} sessions",
      "wb.balanceUsageEvents": "{count} usage events",
      "wb.balanceStale": "Refresh failed; showing the last successful data",
      "wb.balanceHostUnavailable": "Host connection unavailable; please retry",
      "wb.balanceLastSuccess": "Last success",
      "wb.balanceUsageNote": "Usage comes from real assistant/message.usage (including subagents). Total = input + output + cacheRead + cacheWrite; today/month use Asia/Shanghai; cache hit rate = cacheRead / (input + cacheRead + cacheWrite) for the month; last report = latest usage event time. Read-only token accounting, no billing estimate; signed-out or read failures do not zero previous values and show the real error.",
      "wb.realSessionBound": "Real session bound",
      "wb.realSessionUnbound": "No real session bound",
      "wb.realSession": "Real session",
      "wb.chatWorkerNamed": "Zone 4 · {name} worker conversation",
      "wb.chatRealTarget": "Real session · {id}",
      "wb.simplifiedView": "Simplified view",
      "wb.openOfficialView": "Open official view",
      "wb.openOfficialViewTitle": "Open the current real session in the official ChatView",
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
      "wb.chatIdle": "Idle",
      "wb.chatUser": "You",
      "wb.chatAssistant": "Assistant",
      "wb.chatTool": "Tool",
      "wb.chatToolError": "Tool failed",
      "wb.chatRetry": "Retry",
      "wb.projectFolderRequired": "Please enter a project folder path",
      "wb.projectFolderInvalid": "The project folder must be an absolute local path (may start with ~/)",
      "wb.projectFolderHomeUnavailable": "Cannot resolve the home directory to expand a ~ path",
      "wb.projectFolderRootNotAllowed": "The root directory cannot be used as a project folder",
      "wb.projectFolderLocked": "Bound to a real main session; moving the folder is not supported in this version.",
      "wb.projectCreating": "Creating the folder and real main session…",
      "wb.projectCreateFailed": "Failed to create project: {message}",
      "wb.projectEditSaving": "Saving…",
      "wb.projectEditFailed": "Save failed: {message}",
      "wb.shortContentRequired": "Please enter task content",
      "wb.shortCreating": "Creating the real worker session and sending the first task…",
      "wb.shortCreateFailed": "Failed to create short-term task: {message}",
      "wb.shortTargetHint": "Only Mac can be dispatched for real this round; Windows and Cloud are not connected.",
      "wb.shortStatusDispatched": "Dispatched",
      "wb.shortStatusRunning": "Running",
      "wb.shortStatusIdle": "Session idle",
      "wb.shortStatusMissing": "Session unavailable",
      "wb.shortStatusCompleted": "Completed",
      "wb.shortStatusFailed": "Failed",
      "wb.shortStatusWaiting": "Pending approval",
      "wb.shortStatusArchived": "Archived",
      "wb.shortStatusAborted": "Cancelled",
      "wb.shortStatusBlocked": "Blocked",
      "wb.shortReceiptReal": "See the real conversation in Zone 4",
      "wb.shortReceiptAssistant": "Real-session assistant: {text}",
      "wb.shortReceiptWait": "Waiting for assistant output…",
      "wb.shortReceiptUnavailable": "Session unavailable; receipt unavailable",
      "wb.dispatcherError": "Dispatcher session binding failed: {message}",
      "wb.dispatcherPreparing": "Preparing the real dispatcher session…",
      "wb.dispatcherRetry": "Retry binding",
      "wb.hostStorageUnavailable": "Host storage unavailable; using browser backup",
      "wb.shortPromptTaskLabel": "Short-term task: ",
      "wb.shortPromptZoneLabel": "Target zone: ",
      "wb.shortPromptContentLabel": "Task content: ",
      "wb.projectBoundBody": "This long-term project is bound to a real DSH main session; continue in the original main conversation in Zone 4, without creating a new session.",
      "wb.chatRealUnavailable": "Real session unavailable",
      "wb.chatLoadOlderError": "Failed to load older messages: {message}",
      "wb.clipCurrentProjectValue": "Current project: {name}",
      "wb.clipRootProject": "Root directory",
      "wb.clipProjectAuto": "Auto-following the latest media change",
      "wb.clipCurrentProject": "Current project",
      "wb.mvWaitingUpload": "Waiting for upload",
      "wb.mvAnalyzing": "AI analyzing",
      "wb.mvPromptReady": "Prompt plan ready",
      "wb.mvWaitingVideos": "Waiting for videos",
      "wb.mvWaitingConfirm": "Waiting for confirmation",
      "wb.mvEditing": "Editing",
      "wb.mvPreviewReady": "Preview ready",
      "wb.mvExporting": "Exporting",
      "wb.mvDone": "Done",
      "wb.mvError": "Error",
      "wb.mvExisting": "Existing project review",
      "wb.mvSongTitle": "Song title",
      "wb.mvSongPlaceholder": "Optional; audio name/date",
      "wb.mvTarget": "Target duration",
      "wb.mvFull": "Full song",
      "wb.mv60": "60-second trial (AI auto-select)",
      "wb.mvTrim": "Trim",
      "wb.mvStart": "Start seconds",
      "wb.mvEnd": "End seconds",
      "wb.mvAudio": "Audio",
      "wb.mvLyrics": "Lyrics",
      "wb.mvPromptPlan": "Prompt plan",
      "wb.mvPromptWait": "Waiting for the AI prompt plan…",
      "wb.mvPromptMissing": "Prompt plan not generated yet",
      "wb.mvPromptError": "Prompt plan could not be read",
      "wb.mvOutStart": "Start",
      "wb.mvOutEnd": "End",
      "wb.mvLyricsField": "Lyrics",
      "wb.mvVisual": "Visual",
      "wb.mvPromptField": "Prompt",
      "wb.mvNegativePrompt": "Negative prompt",
      "wb.mvCopyAll": "Copy all",
      "wb.mvCopy": "Copy",
      "wb.mvExportPrompts": "Export",
      "wb.mvCopied": "Copied",
      "wb.mvVideos": "Video assets",
      "wb.mvVideosHint": "After the prompt plan is generated, upload externally generated videos, then confirm MV generation.",
      "wb.mvUploadVideos": "Upload videos",
      "wb.mvNoVideos": "No videos yet",
      "wb.mvConfirm": "Confirm MV generation",
      "wb.mvConfirming": "Triggering…",
      "wb.mvConfirmDisabled": "A prompt plan and at least one video are required",
      "wb.mvExportAction": "Confirm final export",
      "wb.mvExportingAction": "Triggering export…",
      "wb.mvExportDisabled": "A low-res preview is required",
      "wb.mvUploading": "Uploading…",
      "wb.mvUploadFailed": "Upload failed",
      "wb.mvRetry": "Retry",
      "wb.mvCreating": "Creating project…",
      "wb.mvAudioLabel": "Audio",
      "wb.mvLyricsLabel": "Lyrics",
      "wb.mvTargetLabel": "Target",
      "wb.mvDrop": "Drop or choose a file",
      "wb.mvFileError": "Unsupported file type or size",
      "wb.mvTriggerError": "Trigger failed",
      "wb.mvAdvanced": "Advanced/manual edit",
      "wb.mvChatCollapse": "Collapse",
      "wb.mvChatHidden": "Zone 4 is collapsed; the standard flow runs in Zone 3.",
      "wb.mvNoAudio": "Choose an audio file first",
      "wb.mvPromptTitle": "Title",
      "wb.mvPromptStyle": "Style",
      "wb.mvKeywords": "Keywords",
      "wb.mvShortPrompt": "Prompt",
      "wb.mvPromptEn": "English prompt",
      "wb.mvInlineTitle": "Audio/lyrics upload",
      "wb.mvInlineHint": "Both files ready → new MV + auto prompt; AI only plans, videos are yours.",
      "wb.mvAutoStart": "Auto-parse when both are ready",
      "wb.mvWaitAudio": "Waiting for audio",
      "wb.mvWaitLyrics": "Waiting for lyrics",
      "wb.mvReadyForPrompt": "Preparing to parse…",
      "wb.mvUploaded": "Uploaded",
      "wb.mvRecentProject": "Created and switched to {name}",
      "wb.mvNoLyrics": "Choose a lyrics file (auto-parse starts when audio and lyrics are both ready)",
      "wb.mvExistingOnly": "Current old project; uploading audio + lyrics creates and switches to a new MV project.",
      "wb.mvVideoClickHint": "Click a video to preview it; the list scrolls.",
      "wb.mvVideoRetry": "Retry upload",
      "wb.mvSlotEmpty": "Waiting for selection",
      "wb.clipPlanSource": "From analysis/edit-plan.json",
      "wb.clipPlanReadOnly": "Read-only plan",
      "wb.clipPlanMissing": "analysis/edit-plan.json not found",
      "wb.clipPlanUnreadable": "Unable to read the edit plan",
      "wb.clipPlanStale": "Unable to read the latest edit plan; showing the previous copy",
      "wb.clipNotProvided": "Not provided",
      "wb.clipTimelineRealChip": "Real edit plan",
      "wb.clipTimelineRealHint": "From analysis/edit-plan.json · read only",
      "wb.clipTimelineMissing": "Edit plan not found",
      "wb.clipTimelineMissingHint": "The current project has no analysis/edit-plan.json; no fake timeline is shown.",
      "wb.clipTimelineError": "Unable to read the edit plan",
      "wb.clipTimelineErrorHint": "The plan could not be read or parsed; no fake timeline is shown.",
      "wb.clipTimelineStale": "Unable to read the latest edit plan; showing the previous copy",
      "wb.clipTimelineBpmMissing": "BPM/beat: not provided by the plan (not inferred)",
      "wb.clipTimelinePlayhead": "Playhead",
      "wb.clipTimelineShotCount": "{count} shots",
      "wb.clipTimelineSubtitleCount": "{count} subtitles",
      "wb.clipTimelineUsedClips": "{count} clips in use",
      "wb.clipTimelineDuration": "Full {duration}",
      "wb.clipLoading": "Loading…",
      "wb.clipShotCount": "Shot {index}/{total}",
      "wb.clipShotClipIndex": "Clip index",
      "wb.clipShotClipDescription": "Clip description",
      "wb.clipShotNote": "Picture note",
      "wb.clipShotSrcIn": "Source in",
      "wb.clipShotSrcOut": "Source out",
      "wb.clipShotOutStart": "Timeline in",
      "wb.clipShotOutEnd": "Timeline out",
      "wb.clipShotFrames": "Frames",
      "wb.clipShotCrop": "Crop",
      "wb.clipShotWatermark": "Watermark",
      "wb.clipShotSourceSize": "Source size",
      "wb.clipShotClickHint": "Click a timeline shot to select it and jump to that shot.",
      "wb.clipShotMissing": "Edit plan not found",
      "wb.clipShotMissingHint": "The current project has no usable analysis/edit-plan.json; no fake shot is shown.",
      "wb.clipShotErrorHint": "The edit plan could not be read; no fake shot is shown.",
      "wb.clipFlowShotsReady": "Loaded {count} real shots",
      "wb.clipChatCta": "Zone 4 · {name} main conversation",
      "wb.clipSubtitle": "Music + Kling / Jimeng footage → beat-synced MV",
      "wb.clipWaitingMedia": "Waiting for media",
      "wb.clipNoMedia": "Media and output are read only from the current project; this page does not change files or perform real editing, rendering, or export.",
      "wb.clipPreview": "Preview",
      "wb.clipPreviewPending": "Pending",
      "wb.clipPreviewEmpty": "No playable video found",
      "wb.clipPreviewEmptyText": "No playable video in previews/ or output/; the media list shows the real files that were scanned.",
      "wb.clipPreviewMeta": "{duration} · {resolution}",
      "wb.clipDurationPlaceholder": "—:—",
      "wb.clipPlayer": "Preview player",
      "wb.clipPlay": "Play",
      "wb.clipPause": "Pause",
      "wb.clipBpmPlaceholder": "BPM not loaded",
      "wb.clipBeatsPending": "Beats not loaded",
      "wb.clipLowRes": "Low-res",
      "wb.clipNoPreview": "No preview video",
      "wb.clipPreviewHint": "No playable video currently",
      "wb.clipCurrentShot": "Current shot",
      "wb.clipNoShot": "No shot selected",
      "wb.clipNoShotHint": "No structured shot data is generated this round; switch real previews from the media list.",
      "wb.clipShotNumber": "Shot number",
      "wb.clipShotSource": "Source",
      "wb.clipShotBeat": "Beat",
      "wb.clipShotDuration": "Duration",
      "wb.clipShotTransition": "Transition",
      "wb.clipShotFit": "Fit",
      "wb.clipShotHint": "No real timeline or shot data is generated this round; the Zone 4 main conversation continues the editing work.",
      "wb.clipTimeline": "Timeline",
      "wb.clipTimelineChip": "Real edit plan",
      "wb.clipTimelineHint": "From analysis/edit-plan.json · read only",
      "wb.clipTrackMusic": "Music",
      "wb.clipTrackVideo": "Footage",
      "wb.clipTrackText": "Subtitles",
      "wb.clipTrackRender": "Output",
      "wb.clipTrackEmpty": "No structured clips",
      "wb.clipTimelineEmpty": "No real timeline is generated this round; real media and output are for preview only.",
      "wb.clipTimelinePending": "Not generated",
      "wb.clipPlayhead": "Playhead",
      "wb.clipRulerPending": "Beat ruler pending analysis",
      "wb.clipMaterials": "Media",
      "wb.clipMaterialsPending": "Pending upload",
      "wb.clipMaterialMusic": "Music",
      "wb.clipMaterialKling": "Kling footage",
      "wb.clipMaterialJimeng": "Jimeng footage",
      "wb.clipMaterialPending": "Pending upload",
      "wb.clipMaterialHint": "Read-only scan of the current project's real media under inbox (including clips/audio), previews, output, and analysis; remotion/public and scripts are excluded; click to switch the preview.",
      "wb.clipMaterialOriginal": "The clip directory's media and output are never moved, overwritten, or deleted; this page performs no real editing or rendering.",
      "wb.clipRefresh": "Refresh",
      "wb.clipRefreshTitle": "Refresh project files and clip main-conversation status",
      "wb.clipReadOnly": "Read-only review",
      "wb.clipTrainingNote": "Keyword training currently uses Scheme 1: Feedback Memory + Style Retrieval — first accumulate feedback from your adjustments; every adjustment and its reason will be recorded in the clip style memory, and once enough data is collected we will evaluate switching to Scheme 2: Local Small-Model Reranking.",
      "wb.clipReadOnlyNote": "Media and output are read from the current project only; this page never changes files or performs real editing, rendering, or export.",
      "wb.clipInventoryError": "Failed to read project files/status",
      "wb.clipMainStatusRunning": "Main chat: running",
      "wb.clipMainStatusIdle": "Main chat: idle",
      "wb.clipMainStatusArchived": "Main chat: archived",
      "wb.clipMainStatusUnavailable": "Main chat: unavailable",
      "wb.clipMainStatusLoading": "Reading main chat status",
      "wb.clipSourcePreview": "Low-res preview",
      "wb.clipSourceOutput": "Final output",
      "wb.clipSourceInbox": "Source media",
      "wb.clipSourceClips": "Working copy",
      "wb.clipSourceAnalysis": "Analysis file",
      "wb.clipSourceFile": "File",
      "wb.clipKindVideo": "Video",
      "wb.clipKindAudio": "Audio",
      "wb.clipKindImage": "Image",
      "wb.clipKindFile": "File",
      "wb.clipMediaCount": "{count} real files",
      "wb.clipMediaSub": "Read-only scan",
      "wb.clipMediaInfo": "{kind} · {size}",
      "wb.clipMediaSelected": "Previewing",
      "wb.clipMediaEmpty": "No real media files found",
      "wb.clipMediaEmptyHint": "Scans only the current project's real media under inbox (including clips/audio), previews, output, and analysis.",
      "wb.clipShotNoData": "No structured data",
      "wb.clipPreviewFailed": "Video cannot play",
      "wb.clipPreviewFailedText": "The browser cannot decode this file or the media endpoint failed; no preview is faked.",
      "wb.clipNoLowPreview": "No low-res preview",
      "wb.clipNoOutput": "No output",
      "wb.clipRenderReadOnly": "Read-only file status",
      "wb.clipRenderAutoPreview": "Auto preview",
      "wb.clipRenderExternal": "External delivery",
      "wb.clipRenderExternalPending": "Not verified by this page",
      "wb.clipFlowMaterialsReady": "Real media detected",
      "wb.clipFlowMaterialsEmpty": "No media in inbox/",
      "wb.clipFlowAnalysisPending": "Plan does not provide BPM/beat",
      "wb.clipFlowShotsPending": "Plan does not provide shots",
      "wb.clipFlowPreviewReady": "Ready to review: {source}",
      "wb.clipFlowPreviewEmpty": "No video to review",
      "wb.clipFlowOutputReady": "Output exists; external delivery unverified",
      "wb.clipFlowOutputEmpty": "No output video",
      "wb.clipWorkflow": "Workflow",
      "wb.clipWorkflowSub": "Beat-synced MV workflow",
      "wb.clipStep1": "Connect music and footage",
      "wb.clipStep2": "Analyze BPM / beats",
      "wb.clipStep3": "Preprocess footage / storyboard",
      "wb.clipStep4": "Preview and confirm",
      "wb.clipStep5": "Final export",
      "wb.clipWorkflowPending": "Not started",
      "wb.clipRenderDelivery": "Render and delivery",
      "wb.clipLocalRender": "Local files",
      "wb.clipPreviewProgress": "Low-res preview",
      "wb.clipProgressPending": "Pending",
      "wb.clipRenderSpec": "1080p · H.264 / AAC",
      "wb.clipRenderEngine": "Remotion",
      "wb.clipIntermediate": "Intermediate",
      "wb.clipIntermediateValue": "Local {path}",
      "wb.clipFinal": "Final deliverable",
      "wb.clipFinalValue": "Xiaoxin PSSD + Baidu Netdisk, one copy each",
      "wb.clipFinalExportButton": "Final export (after preview confirmation)",
      "wb.clipUiNotBoundTitle": "No UI design bound yet",
      "wb.clipUiNotBoundBody": "This real project is bound to a main session, but it has no Zone 3 UI design/implementation yet. Confirm the UI design with the dispatcher first; the Zone 4 main conversation remains available.",
      "wb.clipUiNotBoundTag": "Waiting for UI design",
      "wb.clipSplitSide": "Resize clip sidebar",
      "wb.clipSplitTimeline": "Resize preview row and timeline",
      "wb.clipSplitShot": "Resize preview and current shot",
      "wb.clipPageDesc": "This is the Zone 3 visual review layer for the clip task; Zone 4 remains the \"{name}\" main conversation for style, shot and rhythm changes.",
      "wb.clipTime": "Time",
      "wb.projectUi": "Zone 3 UI design",
      "wb.projectUiPlaceholder": "Select a confirmed, registered Zone 3 UI",
      "wb.projectUiHint": "Only registered, confirmed Zone 3 UIs are listed; a real long-term project cannot be created without a completed UI design/implementation.",
      "wb.projectUiRequired": "Select and bind a confirmed, registered Zone 3 UI design before creating a real long-term project.",
      "wb.projectUiUnbound": "No UI design bound",
      "wb.projectUiLocked": "The UI binding is fixed at creation; editing does not change it.",
      "wb.projectMainSession": "Real main conversation",
      "wb.projectMainSessionHint": "A real main conversation is created and bound to mainSessionId first; if creation/binding fails, the project is not created and no partial card remains.",
      "wb.projectMainSessionBound": "Bound real main conversation: {id}",
      "wb.projectMainRequired": "The real main conversation was not created/bound; project creation failed.",
      "wb.projectWorkspaceRequired": "A project main session must be attached to its DSH Workspace.",
      "wb.projectWorkspaceFailed": "The project main session was created, but attaching it to the DSH Workspace failed: {message}",
      "wb.projectWorkspaceNotAttached": "The project main session does not appear in the target DSH Workspace session list.",
      "wb.clipUiName": "Clip workbench UI (clip-workbench)",
      "wb.clipUiDesc": "Dedicated Zone 3 UI for clip projects (design: clip-workbench-ui.png)",
      "wb.dispatcherProjectDialogTitle": "Add dispatcher long-term task",
      "wb.upgradeWorker": "Upgrade existing worker",
      "wb.upgradeWorkerTitle": "Upgrade an existing worker to a long-term task",
      "wb.upgradeWorkerDesc": "Choose an existing session as the long-term project main conversation. The same session is kept; only the project record and session title change. No new/archived sessions, cwd/preset/history/Workspace changes.",
      "wb.upgradeWorkerSearch": "Search",
      "wb.upgradeWorkerSearchPlaceholder": "Title / cwd / Workspace",
      "wb.upgradeWorkerLoading": "Loading sessions…",
      "wb.upgradeWorkerEmpty": "No worker session available to upgrade",
      "wb.upgradeWorkerEmptyHint": "Excluded: archived sessions, the dispatcher owner, sessions already bound as a long-project main conversation, subagent/side sessions, Windows/Cloud sessions, and sessions without a Workspace.",
      "wb.upgradeWorkerNeedSelect": "Select a session to upgrade",
      "wb.upgradeWorkerName": "Long-term project name",
      "wb.upgradeWorkerNamePlaceholder": "e.g. Control console maintenance",
      "wb.upgradeWorkerFolder": "Project folder (from session cwd, not moved)",
      "wb.upgradeWorkerShortHint": "This session currently has a short-term task record. Upgrading removes the shortTask record without archiving the session.",
      "wb.upgradeWorkerConfirm": "Upgrade and rename",
      "wb.upgradingWorker": "Upgrading…",
      "wb.upgradeWorkerFailed": "Upgrade failed: {message}",
      "wb.upgradeWorkerConflict": "Another window updated the Host state; it has been refreshed. Please retry.",
      "wb.upgradeWorkerWorkspace": "Workspace",
      "wb.upgradeWorkerStatusRunning": "Running",
      "wb.upgradeWorkerStatusWaiting": "Pending approval",
      "wb.upgradeWorkerStatusIdle": "Idle",
      "wb.upgradeWorkerStatusBlank": "Blank session",
      "wb.dispatcherProjectDialogDesc": "A real dispatcher long-term project requires a confirmed UI design (implemented, or a confirmed design with UI implementation in progress) and automatically creates/binds a real main conversation; failure never leaves a partial card.",
      "wb.projectUiDesign": "UI design",
      "wb.projectUiSelectPlaceholder": "Select a confirmed UI design",
      "wb.projectUiImplemented": "implemented",
      "wb.projectUiPendingOption": "Confirmed design · UI implementation in progress",
      "wb.projectUiPendingHint": "The project card may be created now; Zone 3 shows the confirmed design/summary and an \"UI implementation in progress\" placeholder, then switches to the real UI after implementation without recreating the project or session.",
      "wb.projectUiDesignRef": "Design reference",
      "wb.projectUiDesignRefPlaceholder": "Design image path or accessible URL",
      "wb.projectUiDesignSummary": "Design summary",
      "wb.projectUiDesignSummaryPlaceholder": "Summary: layout, main area, sidebar, interactions",
      "wb.projectUiConfirmed": "I confirm this UI design was confirmed by the user during requirements confirmation",
      "wb.projectUiDesignRequired": "Dispatcher-created real projects require a confirmed UI design; an implementation-in-progress project needs a design reference and summary, plus design confirmation.",
      "wb.projectUiManualShell": "Manual + empty shell (no UI design bound)",
      "wb.projectUiUpgraded": "Upgraded from an existing session (no dedicated UI)",
      "wb.projectUiPendingReadonly": "UI implementation in progress (no implemented UI bound yet)",
      "wb.projectUiPendingPageTitle": "UI implementation in progress",
      "wb.projectUiPendingPageDesc": "The confirmed UI design and summary are stored in the project record; once the real UI is implemented and registered, this switches to the full UI without recreating the project or main conversation.",
      "wb.projectUiPendingSwitch": "The real UI replaces this placeholder after implementation; the project and main conversation stay unchanged.",
      "wb.projectUiImplementedId": "Implemented UI",
      "wb.projectUiPendingNotBound": "Not bound yet (UI implementation in progress)",
      "wb.projectUiStatus": "UI status",
      "wb.projectUiStatusPending": "UI implementation in progress",
      "wb.projectUiDesignConfirmed": "Confirmed UI design",
      "wb.projectUiDesignInfo": "Confirmed design",
      "wb.projectUiConfirmedAt": "Confirmed at",
      "wb.projectUiDesignSummaryMissing": "Design summary not recorded",
      "wb.projectUiDesignImage": "Confirmed UI design",
      "wb.projectUiDesignImageUnavailable": "The design reference is stored; a local path or non-image URL is not rendered directly in the browser.",
      "wb.cmUiName": "Control maintenance",
      "wb.cmUiDesc": "Three-terminal maintainers and read-only maintenance log timeline",
      "wb.backupUiName": "Workbench version repository",
      "wb.backupUiDesc": "Simple backup panel (backup metadata only)",
      "wb.backupPageDesc": "Public sanitized source/docs + private real state; this panel shows only backup metadata, never real state contents, sessionId, credentials, balances, or personal data.",
      "wb.backupRepos": "Repositories",
      "wb.backupPublic": "Public",
      "wb.backupPrivate": "Private",
      "wb.backupOpenRepo": "Open repository",
      "wb.backupStatus": "Status",
      "wb.backupStatusReady": "Ready",
      "wb.backupStatusPending": "Pending",
      "wb.backupStatusSyncing": "Syncing",
      "wb.backupStatusError": "Error",
      "wb.backupStatusNever": "Not snapshotted",
      "wb.backupLastSnapshot": "Last snapshot",
      "wb.backupNoSnapshot": "No snapshot yet",
      "wb.backupNoSnapshotHint": "The first backup task will be dispatched by root to the independent main conversation.",
      "wb.backupTag": "Tag",
      "wb.backupCommit": "Commit",
      "wb.backupTime": "Time",
      "wb.backupVersions": "Recent versions",
      "wb.backupVersionCount": "{count} versions",
      "wb.backupNoVersions": "No versions yet",
      "wb.backupRestore": "Restore instructions",
      "wb.backupRestoreEmpty": "Waiting for the backup worker to write restore instructions",
      "wb.backupUpdatedAt": "Updated",
      "wb.backupNotAvailable": "—",
      "wb.backupLoading": "Reading backup state…",
      "wb.backupError": "Failed to read backup state: {message}",
      "wb.backupNoMain": "Independent main conversation is not bound",
      "wb.backupTrigger": "Organize and push snapshot now",
      "wb.backupTriggering": "Triggering…",
      "wb.backupTriggered": "Trigger message queued for the independent main conversation",
      "wb.backupTriggerError": "Trigger failed: {message}",
      "wb.backupTriggerHint": "This button only sends one trigger message to this project's independent main conversation. Git/backup is performed there, not in this panel.",
      "wb.backupPageNote": "Public repo contains sanitized source/docs; private repo contains real state. This panel reads only metadata and shows no private content.",
      "wb.backupStateFile": "State file maintained by the backup worker",
      "wb.backupMain": "Independent main conversation",
      "wb.backupMainHint": "Main conversation is independently bound; this panel does not display the real sessionId.",
      "wb.cmPageDesc": "Control maintenance · three-terminal maintainers and a read-only maintenance log timeline. This terminal always shows its own maintainer; clicking another terminal card only filters the log.",
      "wb.cmHint": "Clicking a terminal card only changes the log filter and never opens a remote Windows/Cloud session. Zone 4 always uses this terminal's own maintainer.",
      "wb.cmReadOnly": "The log is read-only; the maintainer appends one structured record to the Host maintenance log at the end of each maintenance.",
      "wb.cmConvention": "Maintenance convention: at the end of every maintenance append one structured record (time, terminal, matter, result, impact, details) with an automatic maintainer-session link.",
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
      "wb.cmExpand": "Expand",
      "wb.cmCollapse": "Collapse",
      "wb.cmExpandLog": "Expand maintenance log",
      "wb.cmCollapseLog": "Collapse maintenance log",
      "wb.cmLoading": "Loading maintenance data…",
      "wb.cmLoadError": "Failed to load maintenance data: {message}",
      "wb.cmChatTitle": "Zone 4 · {zone} maintainer · {name}",
      "wb.cmChatHint": "Maintainer session for this terminal ({zone})",
      "wb.cmChatNoBinding": "This terminal ({zone}) has no maintainer bound",
      "wb.cmChatPreparing": "Loading this terminal's maintainer…"
    };

    let localeT = (key) => key;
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

    const LONG_TERMS = [
      { id: 'travel', nameKey: 'wb.travel', icon: '旅', color: 'var(--dsw-alias-state-success-primary)', kind: 'task' },
      { id: 'knowledge', nameKey: 'wb.knowledge', icon: 'AI', color: 'var(--dsw-alias-state-warn-primary)', kind: 'task' },
      { id: 'resource', nameKey: 'wb.resource', icon: '资', color: 'var(--dsw-alias-link)', kind: 'task' },
      { id: 'dispatcher', nameKey: 'wb.dispatcher', icon: '发', color: 'var(--dsw-alias-state-done-primary)', kind: 'dispatcher' }
    ];
    const ZONES = [
      { id: 'mac', nameKey: 'wb.mac', descKey: 'wb.zoneMacDesc', color: 'var(--dsw-alias-state-business-primary)' },
      { id: 'windows', nameKey: 'wb.windows', descKey: 'wb.zoneWindowsDesc', color: 'var(--dsw-alias-state-warn-primary)' },
      { id: 'cloud', nameKey: 'wb.cloud', descKey: 'wb.zoneCloudDesc', color: 'var(--dsw-alias-state-success-primary)' }
    ];
    const PRESET_LAYOUTS = [
      { id: 'default-three', nameKey: 'wb.layoutDefaultThree', icon: '三' },
      { id: 'single-focus', nameKey: 'wb.layoutSingleFocus', icon: '一' },
      { id: 'two-column', nameKey: 'wb.layoutTwoColumn', icon: '二' },
      { id: 'three-column', nameKey: 'wb.layoutThreeColumn', icon: '板' },
      { id: 'chat-workspace', nameKey: 'wb.layoutChatWorkspace', icon: '话' },
      { id: 'doc-workspace', nameKey: 'wb.layoutDocWorkspace', icon: '文' },
      { id: 'minimal', nameKey: 'wb.layoutMinimal', icon: '简' }
    ];
    const CUSTOM_LAYOUT = { id: 'custom', nameKey: 'wb.layoutCustom', icon: '自', custom: true };
    const LAYOUT_MODES = [...PRESET_LAYOUTS, CUSTOM_LAYOUT];
    const PROJECT_COLORS = [
      'var(--dsw-alias-state-business-primary)',
      'var(--dsw-alias-state-warn-primary)',
      'var(--dsw-alias-state-success-primary)',
      'var(--dsw-alias-link)'
    ];
    const CONTROL_ROOM_SIDEBAR_ITEM = {
      id: 'control-room',
      nameKey: 'wb.controlRoom',
      icon: '控',
      color: 'var(--dsw-alias-state-business-primary)'
    };
    const SIDEBAR_LOWER_MIN = 150;
    const SIDEBAR_LOWER_DEFAULT = 260;
    const PLUGIN_REGION_MIN = 100;
    const PLUGIN_REGION_DEFAULT = 160;
    const WORKSPACE_REGION_MIN = 180;
    const SECTION_TOP_GAP = 8;
    const PLUGIN_SPLITTER_HEIGHT = 8;
    // The upper native sidebar is split into plugin + workspace regions; the
    // 1/2 clamp reserves both minimums so dragging never squeezes either one.
    const SIDEBAR_UPPER_MIN = PLUGIN_REGION_MIN + WORKSPACE_REGION_MIN
      + SECTION_TOP_GAP + PLUGIN_SPLITTER_HEIGHT;
    const CHAT_MIN = 280;
    const MAIN_MIN = 360;
    const CHAT_MAX_RATIO = 0.7;
    const SPLITTER_WIDTH = 7;

    const listeners = new Set();
    const PERSISTENCE_KEY = 'dsh.workbenchShell.state.v1';
    const HOST_STATE_CHANNEL = '/workbench-shell';
    const PERSISTED_KEYS = ['longProjects', 'longOrder', 'shortTasks', 'dispatchers', 'activeDispatcherZone'];
    const SESSION_SOURCE = 'workbenchShell';
    const DISPATCHER_PRESET = 'workbench-dispatcher';
    const STANDARD_PRESET = 'standard';
    // Set by apply(). Components use it for real session operations; the
    // dispatcher/task/project records are persisted separately in localStorage.
    let runtime = null;

    function persistError(error) {
      console.warn('[dsh-workbench-shell]', error);
    }

    function errorMessage(error) {
      if (error && error.rpcError && error.rpcError.message) return error.rpcError.message;
      if (error && error.error && error.error.message) return error.error.message;
      if (error && typeof error.message === 'string' && error.message) return error.message;
      if (typeof error === 'string' && error) return error;
      return 'unknown error';
    }

    function newId(prefix) {
      try {
        if (typeof crypto !== 'undefined' && crypto && typeof crypto.randomUUID === 'function') {
          return prefix + '-' + crypto.randomUUID();
        }
      } catch (error) {
        persistError(error);
      }
      return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    }

    function normalizePosixPath(value) {
      const stack = [];
      for (const part of String(value).split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') {
          if (stack.length > 0) stack.pop();
          continue;
        }
        stack.push(part);
      }
      return '/' + stack.join('/');
    }

    function normalizeProjectFolder(raw) {
      let value = String(raw == null ? '' : raw).trim();
      if (!value) throw new Error(T('wb.projectFolderRequired'));
      if (/[\0-\x1f\x7f]/.test(value)) throw new Error(T('wb.projectFolderInvalid'));
      if (value === '~' || value.indexOf('~/') === 0) {
        const home = runtime && runtime.remote && runtime.remote.$host
          ? runtime.remote.$host.home
          : undefined;
        if (typeof home !== 'string' || !home) {
          throw new Error(T('wb.projectFolderHomeUnavailable'));
        }
        value = value === '~'
          ? home
          : home.replace(/\/+$/u, '') + value.slice(1);
      }
      if (value.indexOf('~') === 0) throw new Error(T('wb.projectFolderInvalid'));
      if (value.indexOf('/') !== 0) throw new Error(T('wb.projectFolderInvalid'));
      const normalized = normalizePosixPath(value);
      if (normalized === '/') throw new Error(T('wb.projectFolderRootNotAllowed'));
      return normalized;
    }

    function isLayoutModeIcon(icon) {
      return typeof icon === 'string' && LAYOUT_MODES.some((mode) => mode.icon === icon);
    }

    function projectIconForName(name) {
      const chars = Array.from(String(name == null ? '' : name).trim());
      return chars.length > 0 ? chars[0] : '项';
    }

    function longItemIcon(item) {
      if (!item) return '□';
      if (item.kind !== 'project') return item.icon || '□';
      if (item.iconSource === 'name' && typeof item.icon === 'string' && item.icon) {
        return item.icon;
      }
      if (typeof item.icon === 'string' && item.icon && !isLayoutModeIcon(item.icon)) {
        return item.icon;
      }
      return projectIconForName(item.name);
    }

    function serializePersistedState(
      state = current,
      candidate = persistedDispatcherCandidate,
    ) {
      const macSource = state.dispatchers && state.dispatchers.mac
        ? state.dispatchers.mac
        : candidate;
      return {
        version: 1,
        longOrder: state.longOrder,
        longProjects: state.longProjects
          .filter((item) => item && item.kind === 'project' && item.id !== 'dispatcher')
          .map((item) => ({
            id: item.id,
            kind: 'project',
            name: item.name,
            layoutMode: item.layoutMode,
            folder: item.folder || '',
            zone: 'mac',
            icon: item.icon,
            iconSource: item.iconSource || null,
            dispatcherPicker: item.dispatcherPicker !== false,
            uiId: typeof item.uiId === 'string' && item.uiId ? item.uiId : null,
            creationSource: item.creationSource === 'dispatcher'
              || item.creationSource === 'manual'
              || item.creationSource === 'legacy'
              || item.creationSource === 'upgraded'
              ? item.creationSource
              : (typeof item.uiId === 'string' && item.uiId ? 'legacy' : 'manual'),
            uiStatus: item.uiStatus === 'implemented'
              || item.uiStatus === 'pending'
              || item.uiStatus === 'none'
              ? item.uiStatus
              : (typeof item.uiId === 'string' && item.uiId ? 'implemented' : 'none'),
            uiDesign: item.uiDesign && typeof item.uiDesign === 'object'
              ? {
                  confirmed: item.uiDesign.confirmed === true,
                  confirmedAt: Number.isFinite(item.uiDesign.confirmedAt) ? item.uiDesign.confirmedAt : 0,
                  designRef: typeof item.uiDesign.designRef === 'string' ? item.uiDesign.designRef : '',
                  summary: typeof item.uiDesign.summary === 'string' ? item.uiDesign.summary : '',
                }
              : null,
            previewUrl: typeof item.previewUrl === 'string' && item.previewUrl
              ? item.previewUrl
              : null,
            color: item.color,
            mainSessionId: item.mainSessionId || null,
            createdAt: item.createdAt || 0,
            updatedAt: item.updatedAt || 0,
          })),
        shortTasks: state.shortTasks.map((task) => ({
          id: task.id,
          kind: 'short',
          name: task.name,
          content: task.content || '',
          targetZone: task.targetZone || 'mac',
          sessionId: task.sessionId || null,
          role: 'short-worker',
          status: task.status || 'dispatched',
          receipt: task.receipt || '',
          createdAt: task.createdAt || 0,
          updatedAt: task.updatedAt || 0,
        })),
        dispatchers: {
          mac: macSource
            ? {
              sessionId: macSource.sessionId,
              role: 'dispatcher',
              agentPreset: macSource.agentPreset
                || (macSource.bindingSource === 'owner'
                  ? 'standard'
                  : DISPATCHER_PRESET),
              bindingSource: macSource.bindingSource || 'managed',
              candidateStatus: 'bound',
              createdAt: macSource.createdAt || 0,
            }
            : null,
          windows: null,
          cloud: null,
        },
        activeDispatcherZone: 'mac',
      };
    }

    function persistRecords() {
      if (persistenceSuspended) return;
      try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        window.localStorage.setItem(PERSISTENCE_KEY, JSON.stringify(serializePersistedState()));
      } catch (error) {
        persistError(error);
      }
      scheduleHostWrite();
    }

    // The persisted dispatcher binding is only a candidate until it has been
    // checked against the live session list and archive set. Never hydrate it
    // directly into the active dispatcher: an archived test session must not be
    // shown as the active Mac dispatcher while the session list is loading.
    let persistedDispatcherCandidate = null;

    let hostStateRevision = 0;
    let hostLocalStorageMigratedAt = null;
    let hostOwnerSeedVersion = 0;
    let hostStorageReady = false;
    let hostDispatcherReady = false;
    let hostBootstrapPromise = null;
    let hostWriteRunning = false;
    let hostWritePending = false;
    let hostStorageError = '';
    let persistenceSuspended = false;
    let hostSyncPromise = null;
    const LAYOUT_FORMAT = 'dsh.workbenchShell.layout.v1';
    const LAYOUT_BACKUP_KEY = 'dsh.workbenchShell.layouts.v1';
    const WINDOW_ID_STORAGE_KEY = 'dsh.workbenchShell.windowId.v1';
    const WINDOW_NAME_PREFIX = 'dsh-workbench-window-';
    let workbenchWindowId = null;
    let layoutStorageReady = false;
    let layoutStorageError = '';
    let layoutSaveRunning = false;
    let layoutSavePending = false;

    function getWorkbenchWindowId() {
      if (workbenchWindowId) return workbenchWindowId;
      let id = '';
      try {
        if (typeof window !== 'undefined' && typeof window.name === 'string'
          && window.name.indexOf(WINDOW_NAME_PREFIX) === 0) {
          id = window.name;
        }
        if (!id && typeof sessionStorage !== 'undefined') {
          const stored = sessionStorage.getItem(WINDOW_ID_STORAGE_KEY);
          if (stored && stored.indexOf(WINDOW_NAME_PREFIX) === 0) id = stored;
        }
        if (!id) id = WINDOW_NAME_PREFIX + newId('window');
        if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(WINDOW_ID_STORAGE_KEY, id);
        if (typeof window !== 'undefined' && (!window.name || window.name.indexOf(WINDOW_NAME_PREFIX) === 0)) {
          window.name = id;
        }
      } catch (error) {
        id = id || (WINDOW_NAME_PREFIX + newId('window'));
      }
      workbenchWindowId = id;
      return id;
    }

    function readLayoutBackupMap() {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return {};
        const raw = window.localStorage.getItem(LAYOUT_BACKUP_KEY);
        if (!raw) return {};
        const data = JSON.parse(raw);
        return data && typeof data === 'object' ? data : {};
      } catch (error) {
        return {};
      }
    }

    function normalizeClientLayout(layout) {
      const pages = {};
      if (layout && layout.pages && typeof layout.pages === 'object') {
        for (const [key, entry] of Object.entries(layout.pages)) {
          if (!key || !entry || !Number.isFinite(entry.chatWidth) || entry.chatWidth <= 0) continue;
          pages[key] = entry.chatWidth;
        }
      }
      const projects = {};
      if (layout && layout.projects && typeof layout.projects === 'object') {
        for (const [key, entry] of Object.entries(layout.projects)) {
          if (!key || !entry) continue;
          if (!Number.isFinite(entry.side) || entry.side <= 0) continue;
          if (!Number.isFinite(entry.top) || entry.top <= 0) continue;
          if (!Number.isFinite(entry.shot) || entry.shot <= 0) continue;
          projects[key] = { side: entry.side, top: entry.top, shot: entry.shot };
        }
      }
      const sidebar = layout && layout.sidebar && typeof layout.sidebar === 'object'
        ? layout.sidebar
        : {};
      return {
        chatWidths: pages,
        clipPanels: projects,
        sidebarLowerHeight: Number.isFinite(sidebar.lowerHeight) && sidebar.lowerHeight > 0
          ? sidebar.lowerHeight
          : null,
        sidebarPluginHeight: Number.isFinite(sidebar.pluginHeight) && sidebar.pluginHeight > 0
          ? sidebar.pluginHeight
          : null,
      };
    }

    function readWindowLayoutBackup(windowId) {
      const map = readLayoutBackupMap();
      const layout = map && map[windowId];
      return layout ? normalizeClientLayout(layout) : null;
    }

    function writeWindowLayoutBackup(windowId, layout) {
      try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        const map = readLayoutBackupMap();
        map[windowId] = layout;
        window.localStorage.setItem(LAYOUT_BACKUP_KEY, JSON.stringify(map));
      } catch (error) {
        console.warn('[dsh-workbench-shell] layout backup failed:', errorMessage(error));
      }
    }

    function serializeWindowLayout() {
      const pages = {};
      for (const [key, width] of Object.entries(current.chatWidths || {})) {
        if (!key || !Number.isFinite(width) || width <= 0) continue;
        pages[key] = { chatWidth: width };
      }
      const projects = {};
      for (const [key, entry] of Object.entries(current.clipPanels || {})) {
        if (!key || !entry) continue;
        if (!Number.isFinite(entry.side) || entry.side <= 0) continue;
        if (!Number.isFinite(entry.top) || entry.top <= 0) continue;
        if (!Number.isFinite(entry.shot) || entry.shot <= 0) continue;
        projects[key] = { side: entry.side, top: entry.top, shot: entry.shot };
      }
      return {
        version: 1,
        format: LAYOUT_FORMAT,
        pages,
        projects,
        sidebar: {
          lowerHeight: Number.isFinite(current.sidebarLowerHeight) ? current.sidebarLowerHeight : null,
          pluginHeight: Number.isFinite(current.sidebarPluginHeight) ? current.sidebarPluginHeight : null,
        },
        updatedAt: Date.now(),
      };
    }

    function applyWindowLayout(layout) {
      const normalized = normalizeClientLayout(layout);
      current = Object.assign({}, current, {
        chatWidths: normalized.chatWidths,
        clipPanels: normalized.clipPanels,
        sidebarLowerHeight: normalized.sidebarLowerHeight,
        sidebarPluginHeight: normalized.sidebarPluginHeight,
        layoutStorageError: '',
      });
      notify();
    }

    function saveLayoutNow() {
      const windowId = getWorkbenchWindowId();
      const layout = serializeWindowLayout();
      writeWindowLayoutBackup(windowId, layout);
      if (!layoutStorageReady || layoutStorageError) return;
      layoutSavePending = true;
      if (layoutSaveRunning) return;
      layoutSaveRunning = true;
      void drainLayoutSaves();
    }

    async function drainLayoutSaves() {
      try {
        while (layoutSavePending && !layoutStorageError) {
          layoutSavePending = false;
          const windowId = getWorkbenchWindowId();
          const layout = serializeWindowLayout();
          try {
            const result = await hostRpc('layout/write', { windowId, layout });
            if (!result.ok) {
              throw new Error(result.error && result.error.message ? result.error.message : 'layout write failed');
            }
            layoutStorageError = '';
            if (current.layoutStorageError) setState({ layoutStorageError: '' });
          } catch (error) {
            layoutStorageError = error instanceof Error ? error.message : String(error);
            console.warn('[dsh-workbench-shell] layout host write failed:', layoutStorageError);
            setState({ layoutStorageError });
            break;
          }
        }
      } finally {
        layoutSaveRunning = false;
        if (layoutSavePending && !layoutStorageError) {
          layoutSaveRunning = true;
          void drainLayoutSaves();
        }
      }
    }

    async function bootstrapLayoutStorage() {
      const windowId = getWorkbenchWindowId();
      const backup = readWindowLayoutBackup(windowId);
      if (!hostConnection()) {
        layoutStorageReady = true;
        layoutStorageError = 'Host layout storage unavailable; using the window browser backup only.';
        setState({ layoutStorageError });
        return;
      }
      try {
        const result = await hostRpc('layout/read', { windowId });
        if (!result.ok) {
          throw new Error(result.error && result.error.message ? result.error.message : 'layout read failed');
        }
        if (result.value) {
          applyWindowLayout(result.value);
        } else if (backup) {
          const serialized = {
            version: 1,
            format: LAYOUT_FORMAT,
            pages: Object.fromEntries(Object.entries(backup.chatWidths).map(([key, width]) => [key, { chatWidth: width }])),
            projects: backup.clipPanels,
            sidebar: {
              lowerHeight: backup.sidebarLowerHeight,
              pluginHeight: backup.sidebarPluginHeight,
            },
            updatedAt: Date.now(),
          };
          const write = await hostRpc('layout/write', { windowId, layout: serialized });
          if (write.ok) applyWindowLayout(write.value);
        }
        layoutStorageError = '';
        layoutStorageReady = true;
        if (current.layoutStorageError) setState({ layoutStorageError: '' });
      } catch (error) {
        layoutStorageReady = true;
        layoutStorageError = error instanceof Error ? error.message : String(error);
        console.warn('[dsh-workbench-shell] layout host read failed:', layoutStorageError);
        setState({ layoutStorageError });
      }
    }

    function normalizePersistedData(input) {
      const data = input && typeof input === 'object' ? input : {};
      let iconMigrationNeeded = false;
      const projects = [];
      if (Array.isArray(data.longProjects)) {
        for (const item of data.longProjects) {
          if (!item || typeof item !== 'object' || item.kind !== 'project') continue;
          if (typeof item.id !== 'string' || typeof item.name !== 'string') continue;
          const mode = layoutModeById(item.layoutMode) || PRESET_LAYOUTS[0];
          const rawIcon = typeof item.icon === 'string' ? item.icon : '';
          const rawSource = typeof item.iconSource === 'string' ? item.iconSource : null;
          let icon = rawIcon;
          let iconSource = rawSource;
          if (!(rawSource === 'name' && rawIcon)) {
            if (!rawIcon || isLayoutModeIcon(rawIcon)) {
              icon = projectIconForName(item.name);
              iconSource = 'name';
              iconMigrationNeeded = true;
            }
          }
          projects.push({
            id: item.id,
            kind: 'project',
            name: item.name,
            layoutMode: mode.id,
            folder: typeof item.folder === 'string' ? item.folder : '',
            zone: 'mac',
            icon,
            iconSource,
            dispatcherPicker: item.dispatcherPicker !== false,
            uiId: typeof item.uiId === 'string' && item.uiId ? item.uiId : null,
            creationSource: item.creationSource === 'dispatcher'
              || item.creationSource === 'manual'
              || item.creationSource === 'legacy'
              || item.creationSource === 'upgraded'
              ? item.creationSource
              : (typeof item.uiId === 'string' && item.uiId ? 'legacy' : 'manual'),
            uiStatus: item.uiStatus === 'implemented'
              || item.uiStatus === 'pending'
              || item.uiStatus === 'none'
              ? item.uiStatus
              : (typeof item.uiId === 'string' && item.uiId ? 'implemented' : 'none'),
            uiDesign: item.uiDesign && typeof item.uiDesign === 'object'
              ? {
                  confirmed: item.uiDesign.confirmed === true,
                  confirmedAt: Number.isFinite(item.uiDesign.confirmedAt) ? item.uiDesign.confirmedAt : 0,
                  designRef: typeof item.uiDesign.designRef === 'string' ? item.uiDesign.designRef : '',
                  summary: typeof item.uiDesign.summary === 'string' ? item.uiDesign.summary : '',
                }
              : null,
            previewUrl: typeof item.previewUrl === 'string' && item.previewUrl
              ? item.previewUrl
              : null,
            color: typeof item.color === 'string'
              ? item.color
              : PROJECT_COLORS[projects.length % PROJECT_COLORS.length],
            mainSessionId: typeof item.mainSessionId === 'string' ? item.mainSessionId : null,
            createdAt: Number.isFinite(item.createdAt) ? item.createdAt : 0,
            updatedAt: Number.isFinite(item.updatedAt) ? item.updatedAt : 0,
          });
        }
      }
      const shortTasks = [];
      if (Array.isArray(data.shortTasks)) {
        for (const task of data.shortTasks) {
          if (!task || typeof task !== 'object') continue;
          if (typeof task.id !== 'string' || typeof task.name !== 'string') continue;
          shortTasks.push({
            id: task.id,
            kind: 'short',
            name: task.name,
            content: typeof task.content === 'string' ? task.content : '',
            targetZone: zoneById(task.targetZone) ? task.targetZone : 'mac',
            sessionId: typeof task.sessionId === 'string' ? task.sessionId : null,
            role: 'short-worker',
            status: typeof task.status === 'string' ? task.status : 'dispatched',
            receipt: typeof task.receipt === 'string' ? task.receipt : '',
            createdAt: Number.isFinite(task.createdAt) ? task.createdAt : 0,
            updatedAt: Number.isFinite(task.updatedAt) ? task.updatedAt : 0,
          });
        }
      }
      let dispatcherCandidate = null;
      const storedMac = data.dispatchers && data.dispatchers.mac;
      if (storedMac && typeof storedMac.sessionId === 'string' && storedMac.sessionId) {
        const storedBindingSource = typeof storedMac.bindingSource === 'string'
          ? storedMac.bindingSource
          : 'managed';
        dispatcherCandidate = {
          sessionId: storedMac.sessionId,
          agentPreset: typeof storedMac.agentPreset === 'string'
            ? storedMac.agentPreset
            : (storedBindingSource === 'owner' ? 'standard' : DISPATCHER_PRESET),
          bindingSource: storedBindingSource,
          createdAt: Number.isFinite(storedMac.createdAt) ? storedMac.createdAt : 0,
        };
      }
      const baseLongItems = LONG_TERMS.map((item) => Object.assign({}, item)).concat(projects);
      const longById = new Map(baseLongItems.map((item) => [item.id, item]));
      const orderedLong = [];
      const seenLong = new Set();
      if (Array.isArray(data.longOrder)) {
        for (const id of data.longOrder) {
          if (typeof id !== 'string' || seenLong.has(id)) continue;
          const item = longById.get(id);
          if (!item) continue;
          orderedLong.push(item);
          seenLong.add(id);
        }
      }
      for (const item of baseLongItems) {
        if (seenLong.has(item.id)) continue;
        orderedLong.push(item);
        seenLong.add(item.id);
      }
      return {
        longProjects: orderedLong,
        longOrder: orderedLong.map((item) => item.id),
        shortTasks,
        dispatchers: { mac: null, windows: null, cloud: null },
        activeDispatcherZone: 'mac',
        iconMigrationNeeded,
        dispatcherCandidate,
      };
    }

    function loadPersistedState() {
      persistedDispatcherCandidate = null;
      const empty = {
        longProjects: LONG_TERMS.map((item) => Object.assign({}, item)),
        longOrder: LONG_TERMS.map((item) => item.id),
        shortTasks: [],
        dispatchers: { mac: null, windows: null, cloud: null },
        activeDispatcherZone: 'mac',
        iconMigrationNeeded: false,
        dispatcherCandidate: null,
      };
      try {
        if (typeof window === 'undefined' || !window.localStorage) return empty;
        const raw = window.localStorage.getItem(PERSISTENCE_KEY);
        if (!raw) return empty;
        const data = JSON.parse(raw);
        if (!data || data.version !== 1) return empty;
        const normalized = normalizePersistedData(data);
        persistedDispatcherCandidate = normalized.dispatcherCandidate;
        return normalized;
      } catch (error) {
        persistError(error);
        return empty;
      }
    }

    const persisted = loadPersistedState();
    const savedWindowLayout = readWindowLayoutBackup(getWorkbenchWindowId());
    // page drives 3区; chatPage drives 4区. Long-task selection changes both,
    // while a short-term task row/card changes only chatPage.
    let current = {
      open: false,
      page: 'control-room',
      chatPage: 'control-room',
      sidebarRight: 0,
      revision: 0,
      // The three example cards and the dispatcher card stay static. Real
      // projects are merged from local persistence; longOrder is the canonical
      // order shared by the grid, the sidebar and the edit picker.
      longProjects: persisted.longProjects,
      longOrder: persisted.longOrder,
      shortTasks: persisted.shortTasks,
      sidebarLowerHeight: savedWindowLayout ? savedWindowLayout.sidebarLowerHeight : null,
      sidebarPluginHeight: savedWindowLayout ? savedWindowLayout.sidebarPluginHeight : null,
      chatWidths: savedWindowLayout ? savedWindowLayout.chatWidths : {},
      clipPanels: savedWindowLayout ? savedWindowLayout.clipPanels : {},
      layoutStorageError: '',
      // The active dispatcher and its real session binding are explicit records.
      activeDispatcherZone: persisted.activeDispatcherZone,
      dispatchers: persisted.dispatchers,
      dispatcherError: '',
      hostStorageError: '',
      shortTaskSyncError: null,
      dialog: null,
    };
    if (persisted.iconMigrationNeeded) persistRecords();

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
      if (Object.keys(patch).some((key) => PERSISTED_KEYS.indexOf(key) !== -1)) {
        persistRecords();
      }
      notify();
    }
    function bumpRevision() {
      current = Object.assign({}, current, { revision: current.revision + 1 });
      notify();
    }
    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function hostConnection() {
      return runtime && runtime.connection ? runtime.connection : null;
    }

    async function hostRpc(endpoint, payload) {
      const connection = hostConnection();
      if (!connection || !connection.rpc || typeof connection.rpc.call !== 'function') {
        throw new Error('host connection RPC unavailable');
      }
      const result = await connection.rpc.call(HOST_STATE_CHANNEL, endpoint, payload);
      if (!result || typeof result !== 'object') {
        throw new Error('invalid host storage RPC result');
      }
      return result;
    }

    async function hostReadWithRetry() {
      let lastError = null;
      for (let attempt = 0; attempt < 6; attempt += 1) {
        try {
          const result = await hostRpc('state/read', {});
          if (result.ok) return result;
          lastError = result.error || new Error('host state read failed');
        } catch (error) {
          lastError = error;
        }
        if (attempt < 5) {
          await new Promise((resolve) => setTimeout(resolve, 200 * (attempt + 1)));
        }
      }
      throw new Error(lastError && lastError.message ? lastError.message : 'host state read failed');
    }

    function hasPersistedContent(data) {
      if (!data || typeof data !== 'object') return false;
      if (Array.isArray(data.longProjects) && data.longProjects.length > 0) return true;
      if (Array.isArray(data.shortTasks) && data.shortTasks.length > 0) return true;
      return Boolean(data.dispatchers && data.dispatchers.mac && data.dispatchers.mac.sessionId);
    }

    function mergePersistedRecords(hostList, localList) {
      const merged = new Map();
      for (const record of Array.isArray(hostList) ? hostList : []) {
        if (!record || typeof record.id !== 'string') continue;
        merged.set(record.id, record);
      }
      for (const record of Array.isArray(localList) ? localList : []) {
        if (!record || typeof record.id !== 'string') continue;
        const current = merged.get(record.id);
        if (!current) {
          merged.set(record.id, record);
          continue;
        }
        const currentTime = Number(current.updatedAt) || 0;
        const localTime = Number(record.updatedAt) || 0;
        // On ties keep the Host copy: it is the durable authority and may carry
        // a corrected icon/status written by another window.
        if (localTime > currentTime) merged.set(record.id, record);
      }
      return merged;
    }

    function mergePersistedRecordsInOrder(hostList, localList, mergedMap) {
      const result = [];
      const seen = new Set();
      for (const list of [hostList, localList]) {
        for (const record of Array.isArray(list) ? list : []) {
          if (!record || typeof record.id !== 'string' || seen.has(record.id)) continue;
          const merged = mergedMap.get(record.id);
          if (!merged) continue;
          result.push(merged);
          seen.add(record.id);
        }
      }
      return result;
    }

    function chooseMergedDispatcher(hostMac, localMac) {
      const hostOwner = hostMac && hostMac.bindingSource === 'owner';
      const localOwner = localMac && localMac.bindingSource === 'owner';
      // Host is the durable authority. In particular, a stale browser-local
      // owner record must never pull the binding back from the current Host
      // owner session to an older one.
      if (hostOwner) return hostMac;
      if (localOwner) return localMac;
      if (!hostMac) return localMac || null;
      if (!localMac) return hostMac;
      const hostTime = Number(hostMac.createdAt) || 0;
      const localTime = Number(localMac.createdAt) || 0;
      return localTime > hostTime ? localMac : hostMac;
    }

    function mergePersistedData(hostData, localData) {
      const hostProjects = Array.isArray(hostData.longProjects) ? hostData.longProjects : [];
      const localProjects = Array.isArray(localData.longProjects) ? localData.longProjects : [];
      const mergedProjects = mergePersistedRecords(hostProjects, localProjects);
      const hostTasks = Array.isArray(hostData.shortTasks) ? hostData.shortTasks : [];
      const localTasks = Array.isArray(localData.shortTasks) ? localData.shortTasks : [];
      const mergedTasks = mergePersistedRecords(hostTasks, localTasks);
      const order = [];
      const seenOrder = new Set();
      for (const id of [
        ...(Array.isArray(hostData.longOrder) ? hostData.longOrder : []),
        ...(Array.isArray(localData.longOrder) ? localData.longOrder : []),
        ...mergedProjects.keys(),
      ]) {
        if (typeof id !== 'string' || seenOrder.has(id)) continue;
        order.push(id);
        seenOrder.add(id);
      }
      const longProjects = [];
      for (const id of order) {
        const project = mergedProjects.get(id);
        if (project) longProjects.push(project);
      }
      return {
        version: 1,
        longOrder: order,
        longProjects,
        shortTasks: mergePersistedRecordsInOrder(hostTasks, localTasks, mergedTasks),
        dispatchers: {
          mac: chooseMergedDispatcher(
            hostData.dispatchers && hostData.dispatchers.mac,
            localData.dispatchers && localData.dispatchers.mac,
          ),
          windows: null,
          cloud: null,
        },
        activeDispatcherZone: 'mac',
      };
    }

    function normalizedToPersistedData(normalized) {
      return serializePersistedState({
        longProjects: normalized.longProjects,
        longOrder: normalized.longOrder,
        shortTasks: normalized.shortTasks,
        dispatchers: normalized.dispatchers,
        activeDispatcherZone: normalized.activeDispatcherZone,
      }, normalized.dispatcherCandidate);
    }

    function applyHostWrapper(wrapper) {
      const previousShortTasks = Array.isArray(current.shortTasks) ? current.shortTasks.slice() : [];
      const normalized = normalizePersistedData(wrapper && wrapper.data);
      hostStateRevision = Number.isInteger(wrapper && wrapper.revision)
        ? wrapper.revision
        : hostStateRevision;
      hostLocalStorageMigratedAt = wrapper && Number.isFinite(wrapper.localStorageMigratedAt)
        ? wrapper.localStorageMigratedAt
        : null;
      hostOwnerSeedVersion = Math.max(
        hostOwnerSeedVersion,
        wrapper && Number.isInteger(wrapper.ownerSeedVersion) ? wrapper.ownerSeedVersion : 0,
      );
      persistedDispatcherCandidate = normalized.dispatcherCandidate;
      hostDispatcherReady = true;
      hostStorageReady = true;
      persistenceSuspended = true;
      try {
        setState({
          longProjects: normalized.longProjects,
          longOrder: normalized.longOrder,
          shortTasks: normalized.shortTasks,
          // Preserve the validated active binding until ensureMacDispatcher
          // re-validates the Host candidate. Replacing it with null here made
          // every cross-window sync write the dispatcher back redundantly.
          dispatchers: current.dispatchers,
          activeDispatcherZone: normalized.activeDispatcherZone,
          dispatcherError: '',
          hostStorageError: '',
        });
      } finally {
        persistenceSuspended = false;
      }
      reconcileRemovedShortWorkers(previousShortTasks, normalized.shortTasks);
      const afterApply = getCurrent();
      const hasLongTarget = (id) => normalized.longProjects.some((item) => item && item.id === id);
      if (afterApply.chatPage !== 'control-room'
        && !hasLongTarget(afterApply.chatPage)
        && !normalized.shortTasks.some((task) => task && task.id === afterApply.chatPage)) {
        setState({ chatPage: afterApply.page });
      }
      if (afterApply.page !== 'control-room' && !hasLongTarget(afterApply.page)) {
        setState({ page: 'control-room', chatPage: 'control-room' });
      }
      return normalized;
    }

    async function bootstrapHostStorage() {
      if (!hostConnection()) {
        hostStorageReady = true;
        hostStorageError = 'Host connection unavailable; Workbench metadata is using the browser backup only.';
        setState({ hostStorageError });
        return;
      }
      const localData = serializePersistedState();
      let lastError = '';
      for (let attempt = 0; attempt < 4; attempt += 1) {
        let wrapper;
        try {
          const result = await hostReadWithRetry();
          if (!result.ok) throw new Error(result.error && result.error.message ? result.error.message : 'host state read failed');
          wrapper = result.value;
        } catch (error) {
          lastError = error instanceof Error ? error.message : String(error);
          break;
        }
        hostStateRevision = Number.isInteger(wrapper.revision) ? wrapper.revision : 0;
        hostLocalStorageMigratedAt = Number.isFinite(wrapper.localStorageMigratedAt)
          ? wrapper.localStorageMigratedAt
          : null;
        hostOwnerSeedVersion = Math.max(
          hostOwnerSeedVersion,
          Number.isInteger(wrapper.ownerSeedVersion) ? wrapper.ownerSeedVersion : 0,
        );
        const hostHasContent = hasPersistedContent(wrapper.data);
        const localHasContent = hasPersistedContent(localData);
        let targetData = wrapper.data;
        let migratedAt = hostLocalStorageMigratedAt;
        let needWrite = false;
        if (!hostHasContent && localHasContent) {
          targetData = localData;
          migratedAt = Date.now();
          needWrite = true;
        } else if (hostHasContent && localHasContent && wrapper.localStorageMigratedAt == null) {
          targetData = mergePersistedData(wrapper.data, localData);
          migratedAt = Date.now();
          needWrite = true;
        }
        const normalized = normalizePersistedData(targetData);
        const normalizedData = normalizedToPersistedData(normalized);
        if (normalized.iconMigrationNeeded) needWrite = true;
        if (hostOwnerSeedVersion > (wrapper.ownerSeedVersion || 0)) needWrite = true;
        if (needWrite) {
          try {
            const result = await hostRpc('state/write', {
              baseRevision: wrapper.revision,
              data: normalizedData,
              localStorageMigratedAt: migratedAt,
              ownerSeedVersion: hostOwnerSeedVersion,
            });
            if (result.ok) {
              applyHostWrapper(result.value);
              return;
            }
            if (result.error && result.error.code === 'workbench/conflict') {
              continue;
            }
            lastError = result.error && result.error.message
              ? result.error.message
              : 'host state write failed';
            break;
          } catch (error) {
            lastError = error instanceof Error ? error.message : String(error);
            break;
          }
        }
        applyHostWrapper(wrapper);
        return;
      }
      hostStorageReady = true;
      hostStorageError = lastError || 'Host storage unavailable; Workbench metadata is using the browser backup only.';
      setState({ hostStorageError });
    }

    async function drainHostWrites() {
      try {
        while (hostWritePending && !hostStorageError) {
          hostWritePending = false;
          const baseRevision = hostStateRevision;
          let result;
          try {
            result = await hostRpc('state/write', {
              baseRevision,
              data: serializePersistedState(),
              localStorageMigratedAt: hostLocalStorageMigratedAt,
              ownerSeedVersion: hostOwnerSeedVersion,
            });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            hostStorageError = message;
            setState({ hostStorageError: message });
            break;
          }
          if (result.ok) {
            hostStateRevision = result.value.revision;
            hostLocalStorageMigratedAt = Number.isFinite(result.value.localStorageMigratedAt)
              ? result.value.localStorageMigratedAt
              : null;
            hostOwnerSeedVersion = Math.max(
              hostOwnerSeedVersion,
              Number.isInteger(result.value.ownerSeedVersion) ? result.value.ownerSeedVersion : 0,
            );
            hostStorageError = '';
            continue;
          }
          if (result.error && result.error.code === 'workbench/conflict') {
            hostWritePending = false;
            const currentHost = result.error.details && result.error.details.current;
            if (currentHost) {
              applyHostWrapper(currentHost);
              hostStorageError = '';
              void ensureMacDispatcher();
            } else {
              try {
                const readResult = await hostReadWithRetry();
                if (readResult.ok) {
                  applyHostWrapper(readResult.value);
                  hostStorageError = '';
                  void ensureMacDispatcher();
                }
              } catch (error) {
                hostStorageError = error instanceof Error ? error.message : String(error);
                setState({ hostStorageError });
              }
            }
            break;
          }
          const message = result.error && result.error.message
            ? result.error.message
            : 'host state write failed';
          hostStorageError = message;
          setState({ hostStorageError: message });
          break;
        }
      } finally {
        hostWriteRunning = false;
        if (hostWritePending && !hostStorageError) scheduleHostWrite();
      }
    }

    function scheduleHostWrite() {
      if (persistenceSuspended || !hostStorageReady || hostStorageError) return;
      hostWritePending = true;
      if (hostWriteRunning) return;
      hostWriteRunning = true;
      void drainHostWrites();
    }

    async function syncHostState() {
      if (!hostConnection() || persistenceSuspended || hostStorageError) return null;
      if (hostBootstrapPromise) {
        try {
          await hostBootstrapPromise;
        } catch (error) {
          return null;
        }
      }
      if (hostStorageError || hostWritePending || hostWriteRunning) return null;
      if (hostSyncPromise) return hostSyncPromise;
      hostSyncPromise = (async () => {
        try {
          const result = await hostRpc('state/read', {});
          if (!result || !result.ok) return null;
          const wrapper = result.value;
          const revision = Number.isInteger(wrapper && wrapper.revision) ? wrapper.revision : 0;
          if (revision <= hostStateRevision) return null;
          if (hostStorageError || hostWritePending || hostWriteRunning || persistenceSuspended) {
            return null;
          }
          applyHostWrapper(wrapper);
          void ensureMacDispatcher();
          return wrapper;
        } catch (error) {
          console.warn('[dsh-workbench-shell] host state sync failed:', errorMessage(error));
          return null;
        }
      })().finally(() => {
        hostSyncPromise = null;
      });
      return hostSyncPromise;
    }

    function rememberSidebar(right) {
      if (!Number.isFinite(right)) return;
      const viewport = typeof window !== 'undefined' && window.innerWidth > 0
        ? window.innerWidth
        : right;
      const rounded = Math.max(0, Math.min(Math.round(right), viewport));
      if (rounded !== current.sidebarRight) setState({ sidebarRight: rounded });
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

    function useWorkspaceList() {
      return useObservable(runtime && runtime.workspaces ? runtime.workspaces.list : null, null);
    }

    function useMaintenanceState(open) {
      const [snapshot, setSnapshot] = React.useState({ phase: 'idle', value: null, error: '' });
      const [tick, setTick] = React.useState(0);
      React.useEffect(() => {
        if (!open) return undefined;
        let active = true;
        const load = async () => {
          if (!hostConnection()) {
            if (active) {
              setSnapshot((prev) => ({
                phase: 'error',
                value: prev.value,
                error: 'Host connection unavailable',
              }));
            }
            return;
          }
          setSnapshot((prev) => (prev.phase === 'ready' || prev.value
            ? prev
            : { phase: 'loading', value: prev.value, error: '' }));
          try {
            if (hostBootstrapPromise) await hostBootstrapPromise;
            const result = await hostRpc('maintenance/read', {});
            if (!active) return;
            if (!result || !result.ok) {
              throw new Error(result && result.error && result.error.message
                ? result.error.message
                : 'maintenance/read failed');
            }
            if (result.value == null) throw new Error('maintenance state unavailable');
            setSnapshot({ phase: 'ready', value: result.value, error: '' });
          } catch (error) {
            if (active) {
              setSnapshot((prev) => ({
                phase: 'error',
                value: prev.value,
                error: errorMessage(error),
              }));
            }
          }
        };
        void load();
        const timer = setInterval(() => {
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
          void load();
        }, 5000);
        const onFocus = () => { void load(); };
        if (typeof window !== 'undefined') window.addEventListener('focus', onFocus);
        return () => {
          active = false;
          clearInterval(timer);
          if (typeof window !== 'undefined') window.removeEventListener('focus', onFocus);
        };
      }, [open, tick]);
      const reload = () => setTick((value) => value + 1);
      return { ...snapshot, reload };
    }

    function useWorkerObservations(shortTasks) {
      const [observations, setObservations] = React.useState({});
      const sessionIds = React.useMemo(() => {
        const ids = [];
        const seen = new Set();
        for (const task of Array.isArray(shortTasks) ? shortTasks : []) {
          if (!task || !task.sessionId || seen.has(task.sessionId)) continue;
          seen.add(task.sessionId);
          ids.push(task.sessionId);
        }
        return ids;
      }, [shortTasks]);
      const idsKey = sessionIds.join('\n');
      React.useEffect(() => {
        if (!runtime || !runtime.sessions) return undefined;
        let active = true;
        const references = [];
        const cleanups = [];
        const update = (sessionId, patch) => {
          if (!active) return;
          setObservations((previous) => {
            const existing = previous[sessionId] || {};
            let changed = false;
            for (const key of Object.keys(patch)) {
              if (existing[key] !== patch[key]) {
                changed = true;
                break;
              }
            }
            return changed ? { ...previous, [sessionId]: { ...existing, ...patch } } : previous;
          });
        };
        for (const sessionId of sessionIds) {
          let reference;
          try {
            reference = runtime.sessions.retain(sessionId, { source: SESSION_SOURCE });
          } catch (error) {
            update(sessionId, { opening: false, error: errorMessage(error) });
            continue;
          }
          references.push(reference);
          update(sessionId, { opening: true, error: '' });
          reference.ready.then((binding) => {
            if (!active) return;
            const refresh = () => {
              if (!active) return;
              const eventWindow = binding.eventSource.getSnapshot();
              const rows = chatRowsFromEventWindow(eventWindow);
              let lastAssistant = '';
              for (let index = rows.length - 1; index >= 0; index -= 1) {
                if (rows[index].role === 'assistant' && !rows[index].live) {
                  lastAssistant = rows[index].text;
                  break;
                }
              }
              const snapshot = binding.session.getSnapshot();
              update(sessionId, {
                opening: false,
                error: '',
                sessionRunning: Boolean(snapshot && snapshot.running),
                lastAssistant,
                lastTurnReason: lastTurnEndKind(eventWindow),
              });
            };
            refresh();
            cleanups.push(binding.eventSource.subscribe(refresh));
            cleanups.push(binding.session.subscribe(refresh));
          }).catch((error) => {
            if (!active) return;
            update(sessionId, { opening: false, error: errorMessage(error) });
          });
        }
        return () => {
          active = false;
          for (const cleanup of cleanups) {
            try { cleanup(); } catch (error) { /* best effort */ }
          }
          for (const reference of references) {
            try { reference.release(); } catch (error) { /* best effort */ }
          }
        };
      }, [idsKey]);
      return observations;
    }

    function waitForSessionListReady(timeoutMs) {
      const sessions = runtime && runtime.sessions;
      const source = sessions && sessions.list;
      if (!source || typeof source.getSnapshot !== 'function') return Promise.resolve(null);
      const initial = source.getSnapshot();
      if (initial && initial.phase === 'ready') return Promise.resolve(initial);
      return new Promise((resolve) => {
        let settled = false;
        let off = null;
        let timer = null;
        const finish = (value) => {
          if (settled) return;
          settled = true;
          if (timer !== null) clearTimeout(timer);
          if (off) off();
          resolve(value);
        };
        if (typeof source.subscribe === 'function') {
          off = source.subscribe(() => {
            const snapshot = source.getSnapshot();
            if (snapshot && snapshot.phase === 'ready') finish(snapshot);
          });
        }
        timer = setTimeout(() => finish(source.getSnapshot()), timeoutMs || 15000);
        const now = source.getSnapshot();
        if (now && now.phase === 'ready') finish(now);
      });
    }

    function waitForWorkspaceListReady(timeoutMs) {
      const workspaces = runtime && runtime.workspaces;
      const source = workspaces && workspaces.list;
      if (!source || typeof source.getSnapshot !== 'function') return Promise.resolve(null);
      const initial = source.getSnapshot();
      if (initial && initial.phase === 'ready') return Promise.resolve(initial);
      return new Promise((resolve) => {
        let settled = false;
        let off = null;
        let timer = null;
        const finish = (value) => {
          if (settled) return;
          settled = true;
          if (timer !== null) clearTimeout(timer);
          if (off) off();
          resolve(value);
        };
        if (typeof source.subscribe === 'function') {
          off = source.subscribe(() => {
            const snapshot = source.getSnapshot();
            if (snapshot && snapshot.phase === 'ready') finish(snapshot);
          });
        }
        timer = setTimeout(() => finish(source.getSnapshot()), timeoutMs || 5000);
        const now = source.getSnapshot();
        if (now && now.phase === 'ready') finish(now);
      });
    }

    async function resolveHomeWorkspace() {
      const workspaces = runtime && runtime.workspaces;
      if (!workspaces) return null;
      try {
        if (typeof workspaces.initializeDefault === 'function') {
          const result = await workspaces.initializeDefault();
          if (result && result.ok && result.value && result.value.workspace
            && result.value.workspace.workspaceId) {
            return result.value.workspace.workspaceId;
          }
        }
      } catch (error) {
        persistError(error);
      }
      try {
        const source = workspaces.list;
        const snapshot = source && typeof source.getSnapshot === 'function'
          ? source.getSnapshot()
          : null;
        const items = snapshot && Array.isArray(snapshot.items) ? snapshot.items : [];
        if (items.length > 0) return items[0].workspaceId;
      } catch (error) {
        persistError(error);
      }
      return null;
    }

    async function renameSessionBestEffort(sessionId, title) {
      if (!sessionId || !title || !runtime || !runtime.sessions) return false;
      try {
        await runtime.sessions.using(sessionId, { source: SESSION_SOURCE, connection: false }, async (reference) => {
          const result = await reference.binding.session.rename(title);
          if (!result || !result.ok) {
            throw new Error(result && result.error ? result.error.message : 'rename failed');
          }
        });
        return true;
      } catch (error) {
        persistError(error);
        return false;
      }
    }

    let dispatcherEnsurePromise = null;
    async function ensureMacDispatcher() {
      if (dispatcherEnsurePromise) return dispatcherEnsurePromise;
      dispatcherEnsurePromise = (async () => {
        try {
          if (!runtime || !runtime.sessions) throw new Error('sessions service unavailable');
          if (hostBootstrapPromise) await hostBootstrapPromise;
          if (!hostDispatcherReady) {
            throw new Error('Host Mac dispatcher binding is unavailable');
          }
          setState({ dispatcherError: '' });
          const list = await waitForSessionListReady(15000);
          if (!list || list.phase !== 'ready' || !list.byId) {
            throw new Error('session list not ready');
          }
          const workspaceList = await waitForWorkspaceListReady(5000);
          if (!workspaceList || workspaceList.phase !== 'ready') {
            throw new Error('workspace archive list not ready');
          }
          const archived = new Set(
            workspaceList && Array.isArray(workspaceList.archivedSessionIds)
              ? workspaceList.archivedSessionIds
              : [],
          );
          const rowFor = (sessionId) => (sessionId && list.byId ? list.byId[sessionId] : null);
          const existsUnarchived = (sessionId) => {
            if (!sessionId) return false;
            if (!rowFor(sessionId)) return false;
            if (archived.has(sessionId)) return false;
            return true;
          };
          const isValidBinding = (binding) => {
            if (!binding || !binding.sessionId) return false;
            if (!existsUnarchived(binding.sessionId)) return false;
            if (binding.bindingSource === 'owner') return true;
            const row = rowFor(binding.sessionId);
            const projection = row && row.projectionValues ? row.projectionValues : {};
            return projection.agentPreset === DISPATCHER_PRESET;
          };
          const ownerBindingFrom = (sessionId, previous) => {
            const row = rowFor(sessionId);
            const projection = row && row.projectionValues ? row.projectionValues : {};
            return {
              sessionId,
              role: 'dispatcher',
              agentPreset: previous && typeof previous.agentPreset === 'string'
                ? previous.agentPreset
                : (typeof projection.agentPreset === 'string' ? projection.agentPreset : 'standard'),
              bindingSource: 'owner',
              candidateStatus: 'bound',
              createdAt: previous && previous.createdAt ? previous.createdAt : Date.now(),
            };
          };
          const currentBinding = getCurrent().dispatchers && getCurrent().dispatchers.mac;
          const hostCandidate = persistedDispatcherCandidate;
          let chosen = null;
          // The explicit Host binding is the only source of the Mac dispatcher.
          // Do not seed the old root, search by the shared title, or create a
          // replacement on every load. This keeps the persisted standard
          // session stable across refreshes and reloads.
          if (hostCandidate && isValidBinding(hostCandidate)) {
            chosen = hostCandidate.bindingSource === 'owner'
              ? ownerBindingFrom(hostCandidate.sessionId, hostCandidate)
              : {
                sessionId: hostCandidate.sessionId,
                role: 'dispatcher',
                agentPreset: DISPATCHER_PRESET,
                bindingSource: 'managed',
                candidateStatus: 'bound',
                createdAt: hostCandidate.createdAt || Date.now(),
              };
          }
          if (!chosen && hostCandidate && hostCandidate.sessionId) {
            persistedDispatcherCandidate = null;
          }
          if (!chosen) {
            if (currentBinding) {
              setState({
                dispatchers: Object.assign({}, getCurrent().dispatchers, { mac: null }),
              });
            }
            throw new Error('explicit Mac dispatcher binding is unavailable');
          }
          const chosenIsOwner = chosen.bindingSource === 'owner';
          persistedDispatcherCandidate = {
            sessionId: chosen.sessionId,
            agentPreset: chosen.agentPreset || (chosenIsOwner ? 'standard' : DISPATCHER_PRESET),
            bindingSource: chosen.bindingSource || 'managed',
            createdAt: chosen.createdAt || Date.now(),
          };
          const previousState = getCurrent();
          const previousMac = previousState.dispatchers && previousState.dispatchers.mac;
          const sameMac = previousMac && chosen
            && previousMac.sessionId === chosen.sessionId
            && previousMac.role === chosen.role
            && previousMac.agentPreset === chosen.agentPreset
            && previousMac.bindingSource === chosen.bindingSource
            && previousMac.candidateStatus === chosen.candidateStatus
            && previousMac.createdAt === chosen.createdAt;
          if (!sameMac || previousState.activeDispatcherZone !== 'mac') {
            setState({
              dispatchers: Object.assign({}, previousState.dispatchers, { mac: chosen }),
              activeDispatcherZone: 'mac',
              dispatcherError: '',
            });
          }
          return chosen;
        } catch (error) {
          setState({ dispatcherError: errorMessage(error) });
          return null;
        } finally {
          dispatcherEnsurePromise = null;
        }
      })();
      return dispatcherEnsurePromise;
    }

    async function retryMacDispatcher() {
      setState({
        dispatchers: Object.assign({}, getCurrent().dispatchers, { mac: null }),
        dispatcherError: '',
      });
      return ensureMacDispatcher();
    }

    async function archiveSessionQuietly(sessionId) {
      if (!sessionId || !runtime || !runtime.workspaces
        || typeof runtime.workspaces.archiveSession !== 'function') return;
      try {
        await runtime.workspaces.archiveSession(sessionId, { stopActivity: true });
      } catch (error) {
        persistError(error);
      }
    }

    function protectedShortWorkerIds(state) {
      const ids = new Set();
      for (const item of (state && Array.isArray(state.longProjects) ? state.longProjects : [])) {
        if (item && item.mainSessionId) ids.add(item.mainSessionId);
      }
      const dispatchers = state && state.dispatchers ? state.dispatchers : {};
      for (const zone of ['mac', 'windows', 'cloud']) {
        if (dispatchers[zone] && dispatchers[zone].sessionId) ids.add(dispatchers[zone].sessionId);
      }
      return ids;
    }

    async function archiveShortWorkerSession(sessionId) {
      if (!sessionId) return { ok: true, missing: true };
      if (!runtime || !runtime.workspaces
        || typeof runtime.workspaces.archiveSession !== 'function') {
        return { ok: false, error: 'workspace archive unavailable' };
      }
      const workspaceSnapshot = runtime.workspaces.list && typeof runtime.workspaces.list.getSnapshot === 'function'
        ? runtime.workspaces.list.getSnapshot()
        : null;
      if (workspaceSnapshot && Array.isArray(workspaceSnapshot.archivedSessionIds)
        && workspaceSnapshot.archivedSessionIds.includes(sessionId)) {
        return { ok: true, archived: true };
      }
      const sessionSnapshot = runtime.sessions && runtime.sessions.list
        && typeof runtime.sessions.list.getSnapshot === 'function'
        ? runtime.sessions.list.getSnapshot()
        : null;
      const row = sessionSnapshot && sessionSnapshot.byId ? sessionSnapshot.byId[sessionId] : null;
      if (sessionSnapshot && sessionSnapshot.phase === 'ready' && !row) {
        return { ok: true, missing: true };
      }
      try {
        await runtime.workspaces.archiveSession(sessionId, { stopActivity: true });
        return { ok: true };
      } catch (error) {
        const afterWorkspace = runtime.workspaces.list && typeof runtime.workspaces.list.getSnapshot === 'function'
          ? runtime.workspaces.list.getSnapshot()
          : null;
        if (afterWorkspace && Array.isArray(afterWorkspace.archivedSessionIds)
          && afterWorkspace.archivedSessionIds.includes(sessionId)) {
          return { ok: true, archived: true };
        }
        const afterSessions = runtime.sessions && runtime.sessions.list
          && typeof runtime.sessions.list.getSnapshot === 'function'
          ? runtime.sessions.list.getSnapshot()
          : null;
        if (afterSessions && afterSessions.phase === 'ready' && afterSessions.byId
          && !afterSessions.byId[sessionId]) {
          return { ok: true, missing: true };
        }
        return { ok: false, error: errorMessage(error) };
      }
    }

    function reconcileRemovedShortWorkers(previousTasks, nextTasks) {
      const previous = Array.isArray(previousTasks) ? previousTasks : [];
      const next = Array.isArray(nextTasks) ? nextTasks : [];
      const nextIds = new Set(next.map((task) => task && task.id));
      const nextSessions = new Set(next.map((task) => task && task.sessionId).filter(Boolean));
      const protectedIds = protectedShortWorkerIds(getCurrent());
      for (const task of previous) {
        if (!task || !task.sessionId || nextIds.has(task.id) || nextSessions.has(task.sessionId)) continue;
        if (protectedIds.has(task.sessionId)) continue;
        void archiveShortWorkerSession(task.sessionId).then((result) => {
          if (result.ok) {
            const currentError = getCurrent().shortTaskSyncError;
            if (currentError && currentError.sessionId === task.sessionId) {
              setState({ shortTaskSyncError: null });
            }
            return;
          }
          setState({
            shortTaskSyncError: {
              name: task.name || task.id,
              sessionId: task.sessionId,
              message: result.error || '',
            },
          });
        });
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

    function findSidebarColumn(start) {
      if (!start) return null;
      // The sidebar slot anchor is a layout-neutral `display: contents` wrapper;
      // its parent is the actual open/closed sidebar column that owns the width.
      const anchor = typeof start.closest === 'function'
        ? start.closest('[data-slot="sidebar"]')
        : null;
      const column = anchor && anchor.parentElement;
      if (column && typeof column.getBoundingClientRect === 'function') return column;
      // Fallback for shells that keep the slot anchor below an extra wrapper.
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
      .wb-chat-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .wb-chat-title{font-size:16px;font-weight:600;white-space:nowrap;flex:none}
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
      .wb-usage-icon{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;line-height:1;cursor:pointer}
      .wb-usage-icon:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
      .wb-usage-icon:disabled{cursor:not-allowed;opacity:.45}
      .wb-usage-link{display:inline-flex;align-items:center;padding:4px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;color:var(--dsw-alias-link);font-size:10px;line-height:1.4;text-decoration:none;white-space:nowrap}
      .wb-usage-link:hover{text-decoration:underline}
      .wb-usage-top{display:grid;grid-template-columns:minmax(170px,220px) minmax(0,1fr);gap:12px}
      .wb-usage-panel{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);padding:12px}
      .wb-usage-balance{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,var(--dsw-alias-bg-base))}
      .wb-usage-label{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-usage-balance-value{margin-top:6px;font-size:22px;font-weight:650;line-height:1.2;letter-spacing:-.01em;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
      .wb-usage-wallet-group{display:flex;flex-direction:column;gap:3px;margin-top:8px}
      .wb-usage-wallet-kind{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .wb-usage-wallet{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0}
      .wb-usage-wallet-label{flex:none;font-size:10px;color:var(--dsw-alias-label-tertiary)}
      .wb-usage-wallet-value{min-width:0;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;text-align:right}
      .wb-usage-status{margin-top:8px;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .wb-usage-hint{margin-top:8px;font-size:10px;line-height:1.45;color:var(--dsw-alias-label-tertiary)}
      .wb-usage-error{margin-top:8px;padding:6px 8px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 34%,var(--dsw-alias-border-l1));border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);font-size:10px;line-height:1.45;overflow-wrap:anywhere}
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
      .wb-side-row:focus-visible,.wb-side-open:focus-visible,.wb-side-add:focus-visible,.wb-card:focus-visible,.wb-zone-card:focus-visible,.wb-temp-card:focus-visible,.wb-short-row:focus-visible,.wb-short-remove:focus-visible,.wb-upgrade-candidate:focus-visible,.wb-picker-row:focus-visible,.wb-button:focus-visible,.wb-close:focus-visible,.wb-input:focus-visible,.wb-select:focus-visible,.wb-textarea:focus-visible,.wb-chat-send:focus-visible,.wb-chat-action:focus-visible,.wb-chat-older:focus-visible,.wb-usage-icon:focus-visible,.wb-usage-link:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
      .wb-modal:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      @media (prefers-reduced-motion: reduce){.wb-card,.wb-zone-card{transition:none}.wb-card:hover{transform:none}}
      @media (max-width: 1180px){.wb-overview{grid-template-columns:minmax(0,1fr)}}
      @media (max-width: 900px){.wb-card-grid{grid-template-columns:1fr}.wb-zone-board{grid-template-columns:1fr}.wb-usage-top{grid-template-columns:1fr}.wb-body{flex-direction:column}.wb-splitter-v{display:none}.wb-chat{width:100%;height:38%;border-top:1px solid var(--dsw-alias-border-l1)}.wb-main{padding:20px}.wb-top{height:auto;min-height:54px;padding:8px 14px;gap:8px;flex-wrap:wrap}.wb-zones{margin-left:0}.wb-page-head{flex-direction:column;gap:8px}.wb-page-head-actions{width:100%;justify-content:flex-start}.wb-modal-backdrop{padding:12px}}

      /* Clip workbench: dedicated Zone 3 UI and its internal splitters. */
      .cw-page{display:flex;flex-direction:column;height:100%;min-height:0;min-width:0}
      .cw-head{display:flex;flex-direction:column;gap:8px;margin-bottom:10px;min-width:0;flex:none}
      .cw-training-note{display:block;margin:0;padding:7px 10px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,var(--dsw-alias-border-l1));border-left:2px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-border-l1));border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 5%,var(--dsw-alias-bg-base));font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .cw-head-top{display:flex;align-items:center;justify-content:space-between;gap:14px;min-width:0}
      .cw-head-main{min-width:0}
      .cw-title{font-size:26px;line-height:1.2;font-weight:650;letter-spacing:-.02em;margin:0}
      .cw-subtitle,.cw-desc{display:none}
      .cw-path-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}
      .cw-path{display:inline-flex;align-items:center;gap:5px;max-width:100%;box-sizing:border-box;padding:3px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-head-side{display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex:none;min-width:0}
      .cw-badges,.cw-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}
      .cw-chip{display:inline-flex;align-items:center;gap:4px;box-sizing:border-box;padding:2px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.45;white-space:nowrap}
      .cw-chip-ok{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent)}
      .cw-chip-warn{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 35%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 9%,transparent)}
      .cw-chip-info{color:var(--dsw-alias-state-business-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 32%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent)}
      .cw-chat-pill{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 30%,transparent);color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 7%,transparent)}
      .cw-actions .wb-button{padding:6px 9px;border-radius:8px}
      .cw-refresh{padding:4px 9px;border-radius:8px;font-size:10px}
      .cw-action-note{display:flex;align-items:center;justify-content:flex-end;gap:5px;flex-wrap:wrap;min-height:16px}
      .cw-workbench{display:flex;align-items:stretch;flex:1;height:auto;min-height:480px;min-width:554px;overflow:hidden}
      .cw-workbench>*{min-width:0;min-height:0}
      .cw-left{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;overflow:hidden}
      .cw-top-row{display:flex;align-items:stretch;flex:none;min-width:0;min-height:0;overflow:hidden}
      .cw-card{box-sizing:border-box;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;overflow:hidden;min-width:0;min-height:0;box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
      .cw-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;flex-wrap:wrap;padding:10px 13px;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0}
      .cw-card-title-wrap{display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0}
      .cw-card-title{font-size:13px;font-weight:650;line-height:1.35;color:var(--dsw-alias-label-primary);margin:0;white-space:nowrap}
      .cw-card-sub{font-size:10px;line-height:1.4;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-card-body{min-width:0;min-height:0}
      .cw-preview-card{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}
      .cw-shot-card{display:flex;flex-direction:column;flex:none;min-width:0;min-height:0}
      .cw-shot-body{flex:1;min-height:0;overflow:auto;padding:13px}
      .cw-preview-stage{position:relative;flex:1;min-height:0;min-width:0;overflow:hidden;background:radial-gradient(ellipse at 52% 42%,#27364a 0%,#101d2c 35%,#07111c 72%,#050a10 100%)}
      .cw-preview-stage video{display:block;width:100%;height:100%;object-fit:contain;background:#000}
      .cw-preview-stage img.cw-image{display:block;width:100%;height:100%;object-fit:contain;background:#000}
      .cw-audio-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;box-sizing:border-box;padding:54px 24px 52px;text-align:center}
      .cw-audio-icon{display:flex;align-items:center;justify-content:center;width:64px;height:64px;border:1px solid rgba(255,255,255,.22);border-radius:20px;background:rgba(255,255,255,.07);color:#e8f0fb;font-size:28px;line-height:1}
      .cw-audio-name{max-width:min(520px,86%);font-size:13px;font-weight:600;line-height:1.45;color:#e8f0fb;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-audio-controls{width:min(460px,90%);height:40px}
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
      .cw-range{flex:1;min-width:64px;height:18px;padding:0;margin:0;accent-color:var(--dsw-alias-state-business-primary);cursor:pointer}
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
      .cw-materials{max-height:min(48vh,520px);overflow-y:auto;overscroll-behavior:contain;padding:0 13px 11px}
      .cw-material-row{display:flex;align-items:center;gap:9px;width:100%;min-width:0;box-sizing:border-box;padding:9px 0;border:0;border-bottom:1px dashed var(--dsw-alias-border-l1);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
      .cw-material-row:last-of-type{border-bottom:0}
      .cw-material-row:hover{background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent)}
      .cw-material-row.is-active{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent)}
      .cw-material-row.is-active .cw-material-thumb{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent);color:var(--dsw-alias-state-business-primary)}
      .cw-material-row.is-active .cw-material-status{color:var(--dsw-alias-state-business-primary)}
      .cw-material-thumb{display:flex;align-items:center;justify-content:center;flex:none;width:32px;height:38px;border-radius:8px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-tertiary);font-size:13px}
      .cw-material-meta{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
      .cw-material-name{font-size:11px;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-material-sub{font-size:9px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cw-material-status{flex:none;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cw-material-hint{margin:7px 0 0;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary)}
      .cw-workflow{padding:5px 13px 10px}
      .cw-workflow-step{display:flex;align-items:center;gap:8px;min-height:27px;padding:3px 0;font-size:10px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .cw-workflow-label{flex:0 1 auto;min-width:0}
      .cw-workflow-status{flex:0 1 58%;margin-left:auto;font-size:9px;line-height:1.35;color:var(--dsw-alias-label-tertiary);text-align:right;white-space:normal}
      .cw-step-dot{display:inline-flex;align-items:center;justify-content:center;flex:none;width:17px;height:17px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:50%;font-size:9px;line-height:1;color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-base)}
      .cw-workflow-step.is-pending{color:var(--dsw-alias-label-tertiary)}
      .cw-workflow-step.is-pending .cw-step-dot{opacity:.72}
      .cw-workflow-step.is-done .cw-step-dot{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent);color:var(--dsw-alias-state-success-primary)}
      .cw-render{padding:0 13px 12px}
      .cw-render-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-secondary);padding:5px 0}
      .cw-render-row strong{font-weight:600;color:var(--dsw-alias-label-primary)}
      .cw-render-value{max-width:62%;font-size:9px;line-height:1.45;color:var(--dsw-alias-label-secondary);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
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
      @media (max-width: 900px){.cw-workbench{min-width:554px}.cw-head-top{flex-direction:column}}
      @media (prefers-reduced-motion: reduce){.cw-play-btn,.cw-play-circle{transition:none}}

      /* Clip head/shot/timeline: container-measured compact head and real edit-plan tracks. */
      .cw-head .cw-chip,.cw-head .wb-button{height:28px;box-sizing:border-box}
      .cw-head .wb-button{display:inline-flex;align-items:center;justify-content:center}
      .cw-head .cw-project-select{height:28px;box-sizing:border-box;max-width:190px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:11px;padding:0 8px}
      .cw-head .cw-action-note .cw-card-sub{white-space:normal;line-height:1.45;overflow-wrap:anywhere}
      .cw-head.is-compact .cw-head-top{flex-direction:column;align-items:stretch;gap:8px}
      .cw-head.is-compact .cw-head-main{width:100%}
      .cw-head.is-compact .cw-head-side{align-items:flex-start;width:100%;gap:6px}
      .cw-head.is-compact .cw-badges,.cw-head.is-compact .cw-actions,.cw-head.is-compact .cw-action-note{justify-content:flex-start}
      .cw-head.is-compact .cw-head-top .cw-badges,.cw-head.is-compact .cw-head-top .cw-actions{width:100%}
      .cw-shot-focus{display:flex;align-items:center;gap:10px;margin-bottom:10px;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1)}
      .cw-shot-focus-index{flex:none;font-size:20px;font-weight:700;line-height:1;color:var(--dsw-alias-state-business-primary);font-variant-numeric:tabular-nums}
      .cw-shot-focus-main{display:flex;flex-direction:column;gap:2px;min-width:0}
      .cw-shot-focus-title{font-size:12px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
      .cw-shot-focus-sub{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .cw-shot-fields dd{white-space:normal;overflow-wrap:anywhere}
      .cw-timeline-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;min-width:0}
      .cw-timeline-plan-title{white-space:normal;overflow-wrap:anywhere}
      .cw-timeline-body{overflow-x:hidden}
      .cw-time-ruler,.cw-timeline-grid{min-width:0}
      .cw-timeline-grid{flex:0 0 auto;min-height:auto}
      .cw-tl-lane{min-height:30px}
      .cw-tl-block{position:absolute;top:3px;bottom:3px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;padding:0 4px;font:inherit;font-size:8px;line-height:22px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left;cursor:default}
      .cw-tl-shot{cursor:pointer;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 32%,var(--dsw-alias-border-l1))}
      .cw-tl-shot:hover{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 20%,var(--dsw-alias-bg-base))}
      .cw-tl-shot.is-current{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,var(--dsw-alias-bg-base));border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}
      .cw-tl-music{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,var(--dsw-alias-border-l1))}
      .cw-tl-subtitle{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 30%,var(--dsw-alias-border-l1))}
      .cw-tl-output{background:color-mix(in srgb,var(--dsw-alias-link) 8%,var(--dsw-alias-bg-base));border-color:color-mix(in srgb,var(--dsw-alias-link) 28%,var(--dsw-alias-border-l1))}
      .cw-tl-playhead{opacity:1;z-index:3}

      /* MV UI-first pipeline: new project/upload/prompt plan/video/confirm/export. */
      .cw-page{overflow-y:auto}
      .cw-advanced-button{white-space:nowrap}
      .wb-chat-collapse{margin-left:auto}
      .mv-panel-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;min-width:0}
      .mv-panel-actions .wb-button{height:28px}
      .mv-prompt-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
      .mv-prompt-title-row h4{margin:0;font-size:12px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary)}
      .mv-waiting{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary);padding:8px 10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);overflow-wrap:anywhere}
      .mv-prompt{display:flex;flex-direction:column;gap:8px;min-width:0}
      .mv-prompt-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;min-width:0}
      .mv-prompt-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;font-size:11px;line-height:1.45;color:var(--dsw-alias-label-secondary)}
      .mv-prompt-title,.mv-prompt-style{overflow-wrap:anywhere}
      .mv-prompt-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .mv-prompt-actions .wb-button,.mv-copy-one{height:26px;padding:3px 8px;font-size:11px}
      .mv-segments{display:flex;flex-direction:column;gap:7px;min-width:0}
      .mv-segment{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1);padding:8px 10px;min-width:0}
      .mv-segment-head{display:flex;align-items:center;gap:8px;min-width:0}
      .mv-segment-index{flex:none;font-size:12px;font-weight:700;color:var(--dsw-alias-state-business-primary);font-variant-numeric:tabular-nums}
      .mv-segment-time{flex:1;min-width:0;font-size:10px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
      .mv-segment-line{display:grid;grid-template-columns:74px minmax(0,1fr);gap:8px;margin-top:5px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .mv-segment-line.is-prompt{color:var(--dsw-alias-label-primary)}
      .mv-segment-label{color:var(--dsw-alias-label-tertiary);font-size:10px}
      .mv-video-area,.mv-export-area{display:flex;flex-direction:column;gap:8px;padding-top:9px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0}
      .mv-video-list{display:flex;flex-direction:column;gap:4px;min-width:0}
      .mv-video-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .mv-drop{display:flex;align-items:center;gap:8px;flex-wrap:wrap;box-sizing:border-box;padding:9px 10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1);min-width:0}
      .mv-drop.is-disabled{opacity:.6}
      .mv-drop-label{font-size:11px;font-weight:600;color:var(--dsw-alias-label-primary);margin-right:auto}
      .mv-drop-button{height:28px}
      .mv-drop-files{flex:1 0 100%;font-size:10px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .mv-file-input{display:none}
      .mv-progress{height:5px;border-radius:99px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
      .mv-progress-bar{height:100%;background:var(--dsw-alias-state-business-primary);transition:width .12s linear}
      .mv-auto-note{margin:0;font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
      .mv-field{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:11px;font-weight:600;color:var(--dsw-alias-label-secondary)}
      .mv-field .wb-input,.mv-field .wb-select{width:100%;box-sizing:border-box}
      .mv-trim-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .mv-upload-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .mv-aspect{font-size:10px;color:var(--dsw-alias-label-tertiary)}
      @media (max-width: 640px){.mv-upload-grid,.mv-trim-row{grid-template-columns:1fr}}

      /* Material side: inline audio/lyrics upload, prompt, stacked video assets. */
      .mv-material{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:hidden}
      .cw-side .mv-material{flex:1}
      .mv-material-body{display:flex;flex-direction:column;gap:10px;min-width:0;min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;padding:10px 12px 12px}
      .mv-material .cw-card-head{flex-wrap:wrap;gap:6px}
      .mv-material .cw-card-sub{white-space:normal;overflow-wrap:anywhere}
      .mv-inline{display:flex;flex-direction:column;gap:7px;min-width:0;padding-bottom:9px;border-bottom:1px solid var(--dsw-alias-border-l1)}
      .mv-inline-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;min-width:0}
      .mv-inline-title{font-size:12px;font-weight:650;line-height:1.35;color:var(--dsw-alias-label-primary)}
      .mv-auto-start{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);white-space:normal}
      .mv-inline .mv-auto-note{margin:0}
      .mv-inline-settings{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;min-width:0}
      .mv-inline-settings .mv-field{min-width:0}
      .mv-inline .mv-upload-grid{grid-template-columns:1fr 1fr;gap:6px}
      .mv-inline .mv-drop{flex-direction:column;align-items:stretch;gap:5px;padding:7px;min-width:0}
      .mv-inline .mv-drop-label{margin-right:0;font-size:10px}
      .mv-inline .mv-drop-button{width:100%;height:25px;box-sizing:border-box;padding:2px 5px;font-size:10px;white-space:normal;line-height:1.2}
      .mv-inline .mv-drop-files{flex:0 0 auto;font-size:9px;line-height:1.35;overflow-wrap:anywhere}
      .mv-inline .mv-aspect{font-size:9px}
      .mv-inline-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;min-height:0}
      .mv-inline-actions .wb-button{height:25px;padding:2px 8px;font-size:10px}
      .mv-inline-recent{font-size:10px;line-height:1.45;color:var(--dsw-alias-state-success-primary);overflow-wrap:anywhere}
      .mv-drop-status{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .mv-drop-progress{height:4px;border-radius:99px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
      .mv-drop-progress-bar{height:100%;background:var(--dsw-alias-state-business-primary);transition:width .12s linear}
      .mv-material-section{display:flex;flex-direction:column;gap:7px;min-width:0;padding-top:2px}
      .mv-material-subhead{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;min-width:0}
      .mv-material-subhead h4{margin:0;font-size:11px;font-weight:650;line-height:1.4;color:var(--dsw-alias-label-primary)}
      .mv-material .mv-prompt{gap:6px;max-height:min(330px,42vh);overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
      .mv-prompt-keywords{display:flex;flex-direction:column;gap:5px;min-width:0}
      .mv-prompt-label{font-size:9px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .mv-keyword-list{display:flex;flex-wrap:wrap;gap:4px;min-width:0}
      .mv-keyword{display:inline-flex;align-items:center;max-width:100%;padding:2px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);font-size:9px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .mv-prompt-short{display:flex;flex-direction:column;gap:4px;min-width:0;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1)}
      .mv-prompt-short-head{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}
      .mv-prompt-text{margin:0;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;white-space:pre-wrap}
      .mv-prompt-text.is-en{font-size:9px;color:var(--dsw-alias-label-tertiary)}
      .mv-material .mv-prompt-head{align-items:flex-start;gap:5px}
      .mv-material .mv-prompt-actions{justify-content:flex-start;gap:4px}
      .mv-material .mv-prompt-actions .wb-button,.mv-material .mv-copy-one{height:23px;padding:2px 6px;font-size:10px}
      .mv-material .mv-segments{gap:5px}
      .mv-material .mv-segment{padding:6px 7px}
      .mv-material .mv-segment-head{gap:5px}
      .mv-material .mv-segment-line{grid-template-columns:52px minmax(0,1fr);gap:5px;font-size:10px;line-height:1.45}
      .mv-material .mv-segment-label{font-size:9px}
      .mv-material .mv-segment-index{font-size:11px}
      .mv-material .mv-segment-time{font-size:9px}
      .mv-material .mv-video-upload{display:flex;flex-direction:column;gap:6px;padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0}
      .mv-video-stack{display:flex;flex-direction:column;gap:6px;max-height:222px;overflow-y:auto;overscroll-behavior:contain;padding-right:2px;min-width:0}
      .mv-video-card{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;min-height:64px;padding:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background-color .15s}
      .mv-video-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,var(--dsw-alias-border-l1))}
      .mv-video-card.is-active{border-color:var(--dsw-alias-state-business-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,var(--dsw-alias-bg-base))}
      .mv-video-thumb{position:relative;display:flex;align-items:center;justify-content:center;flex:none;width:78px;height:48px;overflow:hidden;border-radius:6px;background:linear-gradient(145deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1));border:1px solid var(--dsw-alias-border-l1)}
      .mv-video-thumb-icon{font-size:16px;color:var(--dsw-alias-label-tertiary)}
      .mv-video-thumb video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;background:transparent}
      .mv-video-meta{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
      .mv-video-name{font-size:10px;font-weight:600;line-height:1.35;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .mv-video-sub{font-size:9px;line-height:1.35;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .mv-video-state{font-size:9px;line-height:1.35;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .mv-material .mv-video-upload .mv-panel-actions{margin-top:1px}
      .mv-material .mv-video-upload .mv-panel-actions .wb-button{height:27px;padding:3px 8px;font-size:10px}
      .mv-material .mv-export-area{padding-top:7px}
      .mv-material .mv-export-area .mv-panel-actions .wb-button{height:27px;padding:3px 8px;font-size:10px}
      .mv-material .mv-waiting{padding:7px 8px;font-size:10px}
      .mv-material .wb-usage-error{font-size:10px;line-height:1.45;padding:7px 8px}
      .mv-material .mv-video-stack .mv-waiting{padding:7px 8px}
      .mv-material .mv-video-stack::-webkit-scrollbar{width:6px}
      .mv-material .mv-video-stack::-webkit-scrollbar-thumb{border-radius:99px;background:var(--dsw-alias-border-l2)}
      @media (max-width: 900px){.mv-material{min-height:360px}.mv-video-stack{max-height:222px}}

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
      .cm-log-list{display:flex;flex-direction:column;gap:8px}
      .cm-log{display:flex;flex-direction:column;gap:5px;box-sizing:border-box;min-width:0;padding:9px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);cursor:pointer}
      .cm-log:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,var(--dsw-alias-border-l1))}
      .cm-log-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
      .cm-log-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
      .cm-log-time{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
      .cm-log-top-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;min-width:0}
      .cm-log-session{border:0;background:transparent;padding:0;color:var(--dsw-alias-link);font:inherit;font-size:9px;line-height:1.4;cursor:pointer;text-align:right;word-break:break-word}
      .cm-log-session:hover{text-decoration:underline}
      .cm-log-toggle{display:inline-flex;align-items:center;gap:3px;flex:none;padding:2px 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:9px;line-height:1.4;cursor:pointer}
      .cm-log-toggle:hover{color:var(--dsw-alias-label-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,var(--dsw-alias-border-l1))}
      .cm-log-title-row{display:flex;align-items:baseline;gap:6px;min-width:0}
      .cm-log-label{flex:none;font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary)}
      .cm-log-title{flex:1;min-width:0;margin:0;font-size:12px;line-height:1.35;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cm-log-result-line{display:flex;align-items:baseline;gap:6px;min-width:0}
      .cm-log-result{flex:1;min-width:0;font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .cm-log-body{margin-top:3px;padding-top:7px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0;cursor:auto}
      .cm-log-fields{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 8px;margin:0;font-size:10px;line-height:1.5}
      .cm-log-fields dt{color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .cm-log-fields dd{margin:0;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;overflow-wrap:anywhere}
      .cm-empty,.cm-loading{display:flex;align-items:center;justify-content:center;min-height:120px;box-sizing:border-box;padding:18px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 42%,transparent);font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary);text-align:center}
      .cm-notes-bottom{padding-top:4px;border-top:1px solid var(--dsw-alias-border-l1)}
      .cm-card:focus-visible,.cm-log-session:focus-visible,.cm-log-toggle:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
      @media (max-width: 1000px){.cm-cards{grid-template-columns:1fr}}
      /* Workbench version repository: simple backup metadata panel. */
      .wb-backup-page{display:flex;flex-direction:column;gap:14px;min-width:0}
      .wb-backup-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;min-width:0}
      .wb-backup-card{display:flex;flex-direction:column;gap:10px;box-sizing:border-box;min-width:0;padding:13px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base);box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-label-primary) 5%,transparent)}
      .wb-backup-repos{grid-column:1/-1}
      .wb-backup-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;min-width:0}
      .wb-backup-card-head h2{margin:0;font-size:13px;line-height:1.4;font-weight:650;color:var(--dsw-alias-label-primary)}
      .wb-backup-note{margin:0;font-size:10px;line-height:1.55;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .wb-backup-repo-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-width:0}
      .wb-backup-repo{display:flex;flex-direction:column;gap:4px;min-width:0;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-1)}
      .wb-backup-repo-head{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}
      .wb-backup-repo-name{font-size:11px;font-weight:650;color:var(--dsw-alias-label-primary)}
      .wb-backup-link{display:block;font-size:10px;line-height:1.45;color:var(--dsw-alias-link);overflow-wrap:anywhere;text-decoration:none}
      .wb-backup-link:hover{text-decoration:underline}
      .wb-backup-open{display:inline-block;font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);text-decoration:none}
      .wb-backup-open:hover{color:var(--dsw-alias-label-primary)}
      .wb-backup-updated{margin-top:2px;font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .wb-backup-kv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 10px;margin:0;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-secondary)}
      .wb-backup-kv dt{margin:0;font-size:9px;color:var(--dsw-alias-label-tertiary)}
      .wb-backup-kv dd{margin:0;min-width:0;overflow-wrap:anywhere}
      .wb-backup-commit{font-size:9px;line-height:1.4;overflow-wrap:anywhere;word-break:break-all}
      .wb-backup-version-list{display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;overscroll-behavior:contain;min-width:0}
      .wb-backup-version{display:flex;flex-direction:column;gap:3px;min-width:0;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1)}
      .wb-backup-version-head{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}
      .wb-backup-version-tag{font-size:10px;font-weight:650;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
      .wb-backup-version-time{flex:none;font-size:9px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
      .wb-backup-version-meta{font-size:9px;line-height:1.4;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
      .wb-backup-version-note{font-size:9px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
      .wb-backup-restore{display:block;font-size:10px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;word-break:break-all}
      .wb-backup-empty{display:flex;flex-direction:column;gap:4px;align-items:flex-start;padding:12px;border:1px dashed var(--dsw-alias-border-l1);border-radius:9px;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-tertiary);min-width:0}
      .wb-backup-empty strong{font-size:11px;color:var(--dsw-alias-label-secondary)}
      .wb-backup-loading{padding:10px 12px;font-size:10px;color:var(--dsw-alias-label-tertiary)}
      .wb-backup-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0;padding:12px 13px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-base)}
      .wb-backup-actions .wb-button{height:30px}
      .wb-backup-actions .wb-backup-note{flex:1 1 240px;min-width:0}
      .wb-backup-main-note{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:10px;line-height:1.5;color:var(--dsw-alias-label-tertiary)}
      .wb-backup-main-note strong{font-weight:650;color:var(--dsw-alias-label-secondary)}
      .wb-backup-error{padding:8px 10px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,var(--dsw-alias-border-l1));border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,var(--dsw-alias-bg-base));font-size:10px;line-height:1.5;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}
      .wb-backup-success{padding:8px 10px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,var(--dsw-alias-border-l1));border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,var(--dsw-alias-bg-base));font-size:10px;line-height:1.5;color:var(--dsw-alias-state-success-primary)}
      @media (max-width: 900px){.wb-backup-grid,.wb-backup-repo-list{grid-template-columns:1fr}}
    `;

    function SidebarIcon({ item }) {
      return h('span', {
        className: 'wb-side-icon',
        style: { '--wb-item-color': item.color },
        'aria-hidden': true,
      }, longItemIcon(item));
    }

    function WorkbenchSidebar(props) {
      const snap = useWbState();
      const ref = React.useRef(null);
      const lowerDragRef = React.useRef(null);
      const [lowerMax, setLowerMax] = React.useState(null);
      const wide = props.wide !== false;
      const pages = [CONTROL_ROOM_SIDEBAR_ITEM].concat(snap.longProjects);
      const locked = snap.dialog != null;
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

      // The host native sidebar stacks the plugin entries and the workspace
      // region inside one scroll grid. While this sidebar is wide, turn that
      // grid into two measured regions plus the host's existing gap row as a
      // drag handle. The host DOM and navigation stay untouched.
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
        // The host's wheel hand-off scrolls the workspace scroller for events
        // over the whole viewport; keep plugin-list wheel input native.
        const stopPanelWheel = (event) => { event.stopPropagation(); };
        if (panelList) panelList.addEventListener('wheel', stopPanelWheel);
        let active = null;
        let frame = null;
        const dividerPoint = (event) => {
          if (event.target !== scrollArea || getCurrent().dialog) return false;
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
            // Best effort: the drag still works while the pointer stays over the sidebar.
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
          if (active && active.pointerId === event.pointerId) end(event);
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
        if (!node) return;
        const max = measureLowerMax(node);
        const base = node.getBoundingClientRect().height;
        const min = max == null ? SIDEBAR_LOWER_MIN : Math.min(SIDEBAR_LOWER_MIN, max);
        lowerDragRef.current = { base, min, max };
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
        return h('div', {
          className: 'wb-side wb-side-compact',
          ref,
          style: locked ? { pointerEvents: 'none' } : undefined,
        },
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
        style: Object.assign(
          { height: lowerHeight + 'px' },
          locked ? { pointerEvents: 'none' } : null,
        ),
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
            h('button', {
              type: 'button',
              className: 'wb-side-add',
              title: T('wb.addProject'),
              'aria-label': T('wb.addProject'),
              'aria-haspopup': 'dialog',
              onClick: () => openOverlay({
                dialog: { type: 'project', origin: 'sidebar' },
              }),
            }, '＋'),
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

    function ZoneBar({ activeZoneId, dispatchers }) {
      return h('div', {
        className: 'wb-zones',
        role: 'group',
        'aria-label': T('wb.threeEnds'),
      },
        ZONES.map((zone) => {
          const bound = Boolean(dispatchers && dispatchers[zone.id]);
          const active = bound && activeZoneId === zone.id;
          const statusKey = zone.id === 'mac'
            ? (active ? 'wb.currentDispatcher' : bound ? 'wb.standby' : 'wb.notBound')
            : 'wb.unlinked';
          return h('span', {
            key: zone.id,
            className: 'wb-zone' + (active ? ' is-active' : ''),
            style: { '--wb-zone-color': zone.color },
          },
            h('span', { className: 'wb-zone-dot' }),
            T(zone.nameKey), ' · ', T(statusKey),
          );
        }),
      );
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

    function displayItemName(item) {
      if (!item) return T('wb.genericLongEmpty');
      if (item.nameKey) return T(item.nameKey);
      return item.name || T('wb.genericLongEmpty');
    }

    function findLongItem(list, id) {
      return list.find((item) => item.id === id) || null;
    }

    function findShortTask(list, id) {
      return list.find((task) => task.id === id) || null;
    }

    const PEER_WORKSPACE_PREFIXES = [
      '/Users/your-user/dsh-peers/windows',
      '/Users/your-user/dsh-peers/cloud',
    ];

    function isPeerWorkspacePath(path) {
      const value = String(path || '');
      return PEER_WORKSPACE_PREFIXES.some((prefix) => value === prefix || value.startsWith(prefix + '/'));
    }

    function candidateStatusKey(row, status) {
      if (status && status.pendingInteraction) return 'waiting';
      if ((status && status.running) || (row && row.running)) return 'running';
      if (row && row.blank) return 'blank';
      return 'idle';
    }

    function upgradeCandidateSessions(snap, sessionList, workspaceList, sessionStatuses, sessionHeaders) {
      if (!sessionList || sessionList.phase !== 'ready' || !sessionList.byId) return [];
      const archived = new Set(
        workspaceList && Array.isArray(workspaceList.archivedSessionIds)
          ? workspaceList.archivedSessionIds.map((id) => String(id))
          : [],
      );
      const ownerIds = new Set();
      const dispatchers = snap && snap.dispatchers ? snap.dispatchers : {};
      for (const zone of ['mac', 'windows', 'cloud']) {
        if (dispatchers[zone] && dispatchers[zone].sessionId) ownerIds.add(dispatchers[zone].sessionId);
      }
      const boundSessionIds = new Set(
        (snap && Array.isArray(snap.longProjects) ? snap.longProjects : [])
          .map((item) => item && item.mainSessionId)
          .filter(Boolean),
      );
      const workspaces = workspaceList && Array.isArray(workspaceList.items)
        ? workspaceList.items
        : [];
      const ids = Array.isArray(sessionList.ids) ? sessionList.ids : Object.keys(sessionList.byId);
      const result = [];
      for (const id of ids) {
        const row = sessionList.byId[id];
        if (!row) continue;
        const sessionId = row.sessionId || row.id || id;
        if (archived.has(sessionId) || ownerIds.has(sessionId) || boundSessionIds.has(sessionId)) continue;
        if (row.origin === 'subagent' || row.origin === 'side') continue;
        const header = sessionHeaders && sessionHeaders[sessionId];
        if (!header) continue;
        if (header.agentPreset === 'workbench-dispatcher') continue;
        if (header.origin === 'subagent' || header.origin === 'side' || header.parentSessionId) continue;
        if (typeof row.cwd !== 'string' || !row.cwd) continue;
        const workspace = workspaces.find((item) => (
          item && Array.isArray(item.sessionIds) && item.sessionIds.includes(sessionId)
        ));
        if (!workspace || isPeerWorkspacePath(workspace.path)) continue;
        const shortTask = (snap && Array.isArray(snap.shortTasks) ? snap.shortTasks : [])
          .find((task) => task && task.sessionId === sessionId) || null;
        result.push({
          id: sessionId,
          title: row.title || (row.projectionValues && row.projectionValues.title) || row.displayTitle || sessionId,
          cwd: header.cwd || row.cwd,
          workspace,
          status: candidateStatusKey(row, sessionStatuses && typeof sessionStatuses.get === 'function'
            ? sessionStatuses.get(sessionId)
            : null),
          shortTask,
        });
      }
      return result;
    }

    function layoutModeById(id) {
      return LAYOUT_MODES.find((mode) => mode.id === id) || null;
    }

    function layoutModeLabel(id) {
      const mode = layoutModeById(id);
      return mode ? T(mode.nameKey) : T('wb.layoutCustom');
    }

    function zoneById(id) {
      return ZONES.find((zone) => zone.id === id) || null;
    }

    function zoneDisplayName(id) {
      const zone = zoneById(id);
      return zone ? T(zone.nameKey) : T('wb.shortTargetUnset');
    }

    function projectZoneId(item) {
      return item && item.zone && zoneById(item.zone) ? item.zone : 'mac';
    }

    function hasProjectConfig(item) {
      return Boolean(item && (item.kind === 'project' || item.layoutMode));
    }

    function isRealProject(item) {
      return Boolean(item && item.kind === 'project' && item.mainSessionId);
    }

    function zoneOptionsForRealDispatch() {
      return ZONES.map((zone) => h('option', {
        key: zone.id,
        value: zone.id,
        disabled: zone.id !== 'mac',
      }, T(zone.nameKey) + (zone.id === 'mac' ? '' : ' · ' + T('wb.unlinked'))));
    }

    function buildLongProject({
      layoutMode,
      layoutName,
      folder,
      zone,
      mainSessionId,
      creationSource = 'manual',
      uiId,
      uiStatus,
      uiDesign,
    }) {
      if (typeof mainSessionId !== 'string' || !mainSessionId) {
        throw new Error(T('wb.projectMainRequired'));
      }
      const source = creationSource === 'dispatcher' ? 'dispatcher' : 'manual';
      let nextUiId = null;
      let nextUiStatus = 'none';
      let nextUiDesign = null;
      if (source === 'dispatcher') {
        const design = uiDesign && typeof uiDesign === 'object' && uiDesign.confirmed === true
          ? {
              confirmed: true,
              confirmedAt: Number.isFinite(uiDesign.confirmedAt) ? uiDesign.confirmedAt : Date.now(),
              designRef: typeof uiDesign.designRef === 'string' ? uiDesign.designRef.trim() : '',
              summary: typeof uiDesign.summary === 'string' ? uiDesign.summary.trim() : '',
            }
          : null;
        if (!design || !design.designRef || !design.summary) {
          throw new Error(T('wb.projectUiDesignRequired'));
        }
        if (uiStatus === 'implemented') {
          if (!isRegisteredProjectUi(uiId)) throw new Error(T('wb.projectUiRequired'));
          nextUiId = uiId;
          nextUiStatus = 'implemented';
          nextUiDesign = design;
        } else if (uiStatus === 'pending') {
          nextUiId = null;
          nextUiStatus = 'pending';
          nextUiDesign = design;
        } else {
          throw new Error(T('wb.projectUiDesignRequired'));
        }
      }
      const mode = layoutModeById(layoutMode) || PRESET_LAYOUTS[0];
      const now = Date.now();
      const realCount = getCurrent().longProjects.filter((item) => item.kind === 'project').length;
      return {
        id: newId('project'),
        kind: 'project',
        name: layoutName,
        layoutMode: mode.id,
        folder,
        // This round only the Mac local runtime creates real sessions.
        zone: 'mac',
        icon: projectIconForName(layoutName),
        iconSource: 'name',
        color: PROJECT_COLORS[realCount % PROJECT_COLORS.length],
        dispatcherPicker: true,
        uiId: nextUiId,
        uiStatus: nextUiStatus,
        uiDesign: nextUiDesign,
        creationSource: source,
        previewUrl: null,
        mainSessionId,
        createdAt: now,
        updatedAt: now,
      };
    }

    function buildShortTask({ name, content, targetZone, sessionId }) {
      const now = Date.now();
      return {
        id: newId('short'),
        kind: 'short',
        name,
        content,
        // Only Mac workers can be created for real in this round.
        targetZone: 'mac',
        sessionId: sessionId || null,
        role: 'short-worker',
        status: 'dispatched',
        receipt: '',
        createdAt: now,
        updatedAt: now,
      };
    }

    async function createProjectSession({ name, folder }) {
      if (!runtime || !runtime.sessions) throw new Error('sessions service unavailable');
      const sessionId = await runtime.sessions.create({
        cwd: folder,
        agentPreset: STANDARD_PRESET,
      });
      await renameSessionBestEffort(sessionId, name);
      try {
        await ensureProjectWorkspace(sessionId, folder);
      } catch (error) {
        await archiveSessionQuietly(sessionId);
        throw error;
      }
      return sessionId;
    }

    async function ensureProjectWorkspace(sessionId, folder) {
      if (!sessionId || !folder) throw new Error(T('wb.projectWorkspaceRequired'));
      const result = await hostRpc('workspace/ensure', { path: folder, sessionId });
      if (!result || !result.ok) {
        throw new Error(T('wb.projectWorkspaceFailed', {
          message: result && result.error && result.error.message
            ? result.error.message
            : 'workspace ensure failed',
        }));
      }
      const info = result.value;
      if (!info || !info.workspaceId) {
        throw new Error(T('wb.projectWorkspaceFailed', { message: 'workspace not returned' }));
      }
      if (Array.isArray(info.sessionIds) && !info.sessionIds.includes(sessionId)) {
        throw new Error(T('wb.projectWorkspaceNotAttached'));
      }
      return info;
    }

    async function createWorkerSession({ name, content, targetZone }) {
      if (!runtime || !runtime.sessions) throw new Error('sessions service unavailable');
      const workspaceId = await resolveHomeWorkspace();
      const options = { agentPreset: STANDARD_PRESET };
      if (workspaceId) options.workspaceId = workspaceId;
      const sessionId = await runtime.sessions.create(options);
      await renameSessionBestEffort(sessionId, '短期任务 · ' + name);
      const promptText = [
        T('wb.shortPromptTaskLabel') + name,
        T('wb.shortPromptZoneLabel') + zoneDisplayName(targetZone),
        T('wb.shortPromptContentLabel'),
        content,
      ].join('\n');
      try {
        await runtime.sessions.using(sessionId, { source: SESSION_SOURCE }, async (reference) => {
          const result = await reference.binding.session.prompt(
            [{ type: 'text', text: promptText }],
            'queue',
          );
          if (!result || !result.ok) {
            throw new Error(result && result.error ? result.error.message : 'prompt failed');
          }
        });
      } catch (error) {
        await archiveSessionQuietly(sessionId);
        throw error;
      }
      return sessionId;
    }

    async function removeShortTask(taskId) {
      const state = getCurrent();
      const task = findShortTask(state.shortTasks, taskId);
      if (!task) throw new Error(T('wb.removeShortMissing'));
      if (task.sessionId && !protectedShortWorkerIds(state).has(task.sessionId)) {
        const result = await archiveShortWorkerSession(task.sessionId);
        if (!result.ok) {
          throw new Error(T('wb.removeShortFailed', { message: result.error || '' }));
        }
      }
      const latest = getCurrent();
      if (!findShortTask(latest.shortTasks, taskId)) return false;
      const next = latest.shortTasks.filter((item) => item.id !== taskId);
      const patch = { shortTasks: next };
      if (latest.chatPage === taskId) patch.chatPage = latest.page;
      setState(patch);
      return true;
    }

    async function upgradeWorkerSession({ sessionId, name }) {
      const trimmed = String(name == null ? '' : name).trim();
      if (!trimmed) throw new Error(T('wb.upgradeWorkerNeedSelect'));
      const result = await hostRpc('project/upgrade', {
        sessionId,
        name: trimmed,
        baseRevision: hostStateRevision,
      });
      if (!result || !result.ok) {
        if (result && result.error && result.error.code === 'workbench/conflict') {
          const current = result.error.details && result.error.details.current;
          if (current) applyHostWrapper(current);
          throw new Error(T('wb.upgradeWorkerConflict'));
        }
        throw new Error(T('wb.upgradeWorkerFailed', {
          message: result && result.error && result.error.message
            ? result.error.message
            : 'upgrade failed',
        }));
      }
      const value = result.value;
      if (!value || !value.wrapper || !value.project) {
        throw new Error(T('wb.upgradeWorkerFailed', { message: 'upgrade response incomplete' }));
      }
      applyHostWrapper(value.wrapper);
      return value.project;
    }

    function closeDialog() {
      setState({ dialog: null });
    }

    function closeOverlay() {
      setState({ open: false, dialog: null });
    }

    let overlayOpener = null;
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
          const current = activeRef.current;
          if (!current) return;
          current.frame = null;
          callbacksRef.current.onDrag(
            current.latestX - current.x,
            current.latestY - current.y,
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

    function Modal({ title, onClose, children }) {
      const ref = React.useRef(null);
      const closeRef = React.useRef(onClose);
      closeRef.current = onClose;
      React.useEffect(() => {
        const opener = document.activeElement;
        const node = ref.current;
        if (node) {
          const target = node.querySelector('[data-autofocus]')
            || node.querySelector('input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])')
            || node;
          if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
        }
        return () => {
          if (opener && opener.isConnected && typeof opener.focus === 'function') {
            opener.focus({ preventScroll: true });
          }
        };
      }, []);
      return h('div', {
        className: 'wb-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) closeRef.current();
        },
      },
        h('div', {
          className: 'wb-modal',
          ref,
          'data-wb-modal': 'true',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': title,
          tabIndex: -1,
        },
          h('div', { className: 'wb-modal-head' },
            h('h2', { className: 'wb-modal-title' }, title),
            h('button', {
              type: 'button',
              className: 'wb-close',
              title: T('wb.closeEsc'),
              'aria-label': T('wb.close'),
              'aria-keyshortcuts': 'Escape',
              onClick: () => closeRef.current(),
            }, '×'),
          ),
          children,
        ),
      );
    }

    function ProjectDialog({ origin, projectId, onClose }) {
      const editingItem = projectId ? findLongItem(getCurrent().longProjects, projectId) : null;
      const isEdit = Boolean(editingItem);
      const isDispatcherCreate = !isEdit && origin === 'dispatcher';
      const uiEntry = isEdit && editingItem ? registeredProjectUi(editingItem.uiId) : null;
      const editingDesign = isEdit && editingItem ? editingItem.uiDesign : null;
      const uiBindingText = !isEdit || !editingItem
        ? ''
        : (editingItem.uiStatus === 'pending'
            ? T('wb.projectUiPendingReadonly', { id: editingItem.uiId || '—' })
            : (uiEntry
                ? T(uiEntry.labelKey)
                : (editingItem.creationSource === 'upgraded'
                  ? T('wb.projectUiUpgraded')
                  : (editingItem.creationSource === 'manual'
                    || (!editingItem.creationSource && !editingItem.uiId)
                    ? T('wb.projectUiManualShell')
                    : (editingItem.uiId || T('wb.projectUiUnbound'))))));
      const [layoutMode, setLayoutMode] = React.useState(
        editingItem ? (editingItem.layoutMode || PRESET_LAYOUTS[0].id) : PRESET_LAYOUTS[0].id,
      );
      const [layoutName, setLayoutName] = React.useState(editingItem ? displayItemName(editingItem) : '');
      const [folder, setFolder] = React.useState(editingItem ? (editingItem.folder || '') : '');
      const [uiChoice, setUiChoice] = React.useState('');
      const [uiDesignRef, setUiDesignRef] = React.useState('');
      const [uiDesignSummary, setUiDesignSummary] = React.useState('');
      const [uiDesignConfirmed, setUiDesignConfirmed] = React.useState(false);
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const implementedUiId = uiChoice.indexOf('implemented:') === 0
        ? uiChoice.slice('implemented:'.length)
        : '';
      const implementedUi = registeredProjectUi(implementedUiId);
      const isPendingDesign = isDispatcherCreate && uiChoice === 'pending';
      const dispatcherUiReady = !isDispatcherCreate || (
        uiDesignConfirmed && (
          Boolean(implementedUi)
          || (isPendingDesign
            && uiDesignRef.trim().length > 0
            && uiDesignSummary.trim().length > 0)
        )
      );
      const submit = async (event) => {
        event.preventDefault();
        if (busy) return;
        const trimmed = layoutName.trim();
        if (!trimmed) {
          setError(T('wb.projectNameRequired'));
          return;
        }
        if (isDispatcherCreate && !dispatcherUiReady) {
          setError(T('wb.projectUiDesignRequired'));
          return;
        }
        if (isEdit) {
          if (!editingItem) {
            setError(T('wb.projectEditFailed', { message: 'missing project' }));
            return;
          }
          const mode = layoutModeById(layoutMode) || PRESET_LAYOUTS[0];
          const now = Date.now();
          const next = Object.assign({}, editingItem, {
            name: trimmed,
            layoutMode: mode.id,
            zone: 'mac',
            updatedAt: now,
          });
          setBusy(true);
          setError('');
          try {
            if (editingItem.mainSessionId && editingItem.name !== trimmed) {
              await renameSessionBestEffort(editingItem.mainSessionId, trimmed);
            }
            setState({
              longProjects: getCurrent().longProjects.map((item) => (item.id === editingItem.id ? next : item)),
              dialog: null,
            });
          } catch (err) {
            setError(T('wb.projectEditFailed', { message: errorMessage(err) }));
            setBusy(false);
          }
          return;
        }
        let folderValue;
        try {
          folderValue = normalizeProjectFolder(folder);
        } catch (err) {
          setError(err && err.message ? err.message : T('wb.projectFolderInvalid'));
          return;
        }
        let creationSource = 'manual';
        let uiIdForRecord = null;
        let uiStatusForRecord = 'none';
        let uiDesignForRecord = null;
        if (isDispatcherCreate) {
          creationSource = 'dispatcher';
          const now = Date.now();
          if (isPendingDesign) {
            uiIdForRecord = null;
            uiStatusForRecord = 'pending';
            uiDesignForRecord = {
              confirmed: true,
              confirmedAt: now,
              designRef: uiDesignRef.trim(),
              summary: uiDesignSummary.trim(),
            };
          } else if (implementedUi) {
            uiIdForRecord = implementedUi.id;
            uiStatusForRecord = 'implemented';
            uiDesignForRecord = {
              confirmed: true,
              confirmedAt: now,
              designRef: implementedUi.design,
              summary: T(implementedUi.labelKey) + ' · ' + T(implementedUi.descriptionKey),
            };
          } else {
            setError(T('wb.projectUiDesignRequired'));
            return;
          }
        }
        setBusy(true);
        setError('');
        let sessionId = null;
        try {
          sessionId = await createProjectSession({ name: trimmed, folder: folderValue });
          if (!sessionId) throw new Error(T('wb.projectMainRequired'));
          const project = buildLongProject({
            layoutMode,
            layoutName: trimmed,
            folder: folderValue,
            zone: 'mac',
            mainSessionId: sessionId,
            creationSource,
            uiId: uiIdForRecord,
            uiStatus: uiStatusForRecord,
            uiDesign: uiDesignForRecord,
          });
          const nextLong = getCurrent().longProjects.concat(project);
          const patch = {
            longProjects: nextLong,
            longOrder: nextLong.map((item) => item.id),
            dialog: null,
            page: project.id,
            chatPage: project.id,
          };
          setState(patch);
        } catch (err) {
          if (sessionId) await archiveSessionQuietly(sessionId);
          setError(T('wb.projectCreateFailed', { message: errorMessage(err) }));
          setBusy(false);
        }
      };
      const submitKey = isEdit
        ? 'wb.projectSave'
        : origin === 'sidebar' ? 'wb.projectEnter' : 'wb.projectCreate';
      const busyKey = isEdit ? 'wb.projectEditSaving' : 'wb.projectCreating';
      const dialogTitle = isEdit
        ? T('wb.editProjectTitle')
        : (isDispatcherCreate ? T('wb.dispatcherProjectDialogTitle') : T('wb.projectDialogTitle'));
      const dialogDesc = isEdit
        ? T('wb.editProjectDesc')
        : (isDispatcherCreate ? T('wb.dispatcherProjectDialogDesc') : T('wb.projectDialogDesc'));
      return h(Modal, { title: dialogTitle, onClose },
        h('p', { className: 'wb-modal-desc' }, dialogDesc),
        h('form', { className: 'wb-form', onSubmit: submit, noValidate: true },
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.layoutMode')),
            h('select', {
              className: 'wb-select',
              value: layoutMode,
              disabled: busy,
              onChange: (event) => setLayoutMode(event.target.value),
            }, LAYOUT_MODES.map((mode) => h('option', { key: mode.id, value: mode.id }, T(mode.nameKey)))),
            layoutMode === 'custom'
              ? h('span', { className: 'wb-field-hint' }, T('wb.layoutCustomHint'))
              : null,
          ),
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.layoutName')),
            h('input', {
              className: 'wb-input',
              type: 'text',
              value: layoutName,
              placeholder: T('wb.layoutNamePlaceholder'),
              'data-autofocus': 'true',
              'aria-invalid': error ? 'true' : undefined,
              disabled: busy,
              onChange: (event) => {
                setLayoutName(event.target.value);
                if (error) setError('');
              },
            }),
          ),
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.projectFolder')),
            h('input', {
              className: 'wb-input',
              type: 'text',
              value: folder,
              placeholder: T('wb.projectFolderPlaceholder'),
              readOnly: isEdit,
              disabled: busy,
              'aria-invalid': error ? 'true' : undefined,
              onChange: (event) => {
                setFolder(event.target.value);
                if (error) setError('');
              },
            }),
            h('span', { className: 'wb-field-hint' }, T(isEdit ? 'wb.projectFolderLocked' : 'wb.projectFolderHint')),
          ),
          isEdit ? h(React.Fragment, null,
            h('label', { className: 'wb-field' },
              h('span', { className: 'wb-field-label' }, T('wb.projectUi')),
              h('input', {
                className: 'wb-input',
                type: 'text',
                value: uiBindingText,
                readOnly: true,
                disabled: busy,
              }),
              h('span', { className: 'wb-field-hint' }, T('wb.projectUiLocked')),
              editingItem && editingItem.uiStatus === 'pending' && editingDesign
                ? h('span', { className: 'wb-field-hint' },
                    T('wb.projectUiDesignInfo') + '：' + editingDesign.summary + ' · ' + editingDesign.designRef)
                : null,
            ),
            h('div', { className: 'wb-field' },
              h('span', { className: 'wb-field-label' }, T('wb.projectMainSession')),
              h('span', { className: 'wb-field-hint' }, T('wb.projectMainSessionBound', {
                id: (editingItem && editingItem.mainSessionId) || '—',
              })),
            ),
          ) : isDispatcherCreate ? h(React.Fragment, null,
            h('label', { className: 'wb-field' },
              h('span', { className: 'wb-field-label' }, T('wb.projectUiDesign')),
              h('select', {
                className: 'wb-select',
                value: uiChoice,
                disabled: busy,
                'aria-invalid': error && !dispatcherUiReady ? 'true' : undefined,
                onChange: (event) => {
                  setUiChoice(event.target.value);
                  if (error) setError('');
                },
              },
                h('option', { value: '' }, T('wb.projectUiSelectPlaceholder')),
                PROJECT_UI_OPTIONS.map((entry) => h('option', {
                  key: entry.id,
                  value: 'implemented:' + entry.id,
                }, T(entry.labelKey) + ' · ' + T('wb.projectUiImplemented'))),
                h('option', { value: 'pending' }, T('wb.projectUiPendingOption')),
              ),
              implementedUi
                ? h('span', { className: 'wb-field-hint' },
                    T(implementedUi.descriptionKey) + ' · ' + implementedUi.design)
                : null,
              isPendingDesign
                ? h('span', { className: 'wb-field-hint' }, T('wb.projectUiPendingHint'))
                : null,
            ),
            isPendingDesign ? h(React.Fragment, null,
              h('label', { className: 'wb-field' },
                h('span', { className: 'wb-field-label' }, T('wb.projectUiDesignRef')),
                h('input', {
                  className: 'wb-input',
                  type: 'text',
                  value: uiDesignRef,
                  placeholder: T('wb.projectUiDesignRefPlaceholder'),
                  disabled: busy,
                  onChange: (event) => {
                    setUiDesignRef(event.target.value);
                    if (error) setError('');
                  },
                }),
              ),
              h('label', { className: 'wb-field' },
                h('span', { className: 'wb-field-label' }, T('wb.projectUiDesignSummary')),
                h('textarea', {
                  className: 'wb-textarea',
                  value: uiDesignSummary,
                  placeholder: T('wb.projectUiDesignSummaryPlaceholder'),
                  disabled: busy,
                  onChange: (event) => {
                    setUiDesignSummary(event.target.value);
                    if (error) setError('');
                  },
                }),
              ),
            ) : null,
            h('label', { className: 'wb-check' },
              h('input', {
                type: 'checkbox',
                checked: uiDesignConfirmed,
                disabled: busy,
                onChange: (event) => {
                  setUiDesignConfirmed(event.target.checked);
                  if (error) setError('');
                },
              }),
              h('span', null, T('wb.projectUiConfirmed')),
            ),
            h('div', { className: 'wb-field' },
              h('span', { className: 'wb-field-label' }, T('wb.projectMainSession')),
              h('span', { className: 'wb-field-hint' }, T('wb.projectMainSessionHint')),
            ),
          ) : null,
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.projectZone')),
            h('select', {
              className: 'wb-select',
              value: 'mac',
              disabled: busy,
              onChange: () => {},
            }, zoneOptionsForRealDispatch()),
          ),
          error ? h('div', { className: 'wb-form-error', role: 'alert' }, error) : null,
          h('div', { className: 'wb-modal-actions' },
            h('button', { type: 'button', className: 'wb-button', disabled: busy, onClick: onClose }, T('wb.cancel')),
            h('button', {
              type: 'submit',
              className: 'wb-button wb-button-primary',
              disabled: busy || (isDispatcherCreate && !dispatcherUiReady),
            }, T(busy ? busyKey : submitKey)),
          ),
        ),
      );
    }

    function LongProjectPickerDialog({ projects, onClose, onPick }) {
      const [query, setQuery] = React.useState('');
      const targets = projects.filter((item) => isRealProject(item) && item.dispatcherPicker !== false);
      const q = query.trim().toLowerCase();
      const filtered = q
        ? targets.filter((item) => {
            const haystack = [
              displayItemName(item),
              item.folder || '',
              zoneDisplayName(projectZoneId(item)),
              layoutModeLabel(item.layoutMode || PRESET_LAYOUTS[0].id),
            ].join(' ').toLowerCase();
            return haystack.indexOf(q) !== -1;
          })
        : targets;
      return h(Modal, { title: T('wb.editLongTaskPickTitle'), onClose },
        h('p', { className: 'wb-modal-desc' }, T('wb.editLongTaskPickDesc')),
        h('label', { className: 'wb-field' },
          h('span', { className: 'wb-field-label' }, T('wb.searchLongTask')),
          h('input', {
            className: 'wb-input',
            type: 'search',
            value: query,
            placeholder: T('wb.searchLongTaskPlaceholder'),
            'data-autofocus': 'true',
            onChange: (event) => setQuery(event.target.value),
          }),
        ),
        h('div', { className: 'wb-picker-list' },
          filtered.length === 0
            ? h('div', { className: 'wb-picker-empty' }, T('wb.noLongProjectMatch'))
            : filtered.map((item) => h('button', {
                key: item.id,
                type: 'button',
                className: 'wb-picker-row',
                onClick: () => onPick(item.id),
              },
                h('span', { className: 'wb-picker-name' }, displayItemName(item)),
                h('span', { className: 'wb-picker-meta' }, [
                  T('wb.projectZone') + ' · ' + zoneDisplayName(projectZoneId(item)),
                  layoutModeLabel(item.layoutMode || PRESET_LAYOUTS[0].id),
                  item.folder || T('wb.folderUnset'),
                ].join(' · ')),
              )),
        ),
        h('div', { className: 'wb-modal-actions' },
          h('button', { type: 'button', className: 'wb-button', onClick: onClose }, T('wb.cancel')),
        ),
      );
    }

    function ShortTaskDialog({ onClose }) {
      const [name, setName] = React.useState('');
      const [content, setContent] = React.useState('');
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const submit = async (event) => {
        event.preventDefault();
        if (busy) return;
        const trimmed = name.trim();
        if (!trimmed) {
          setError(T('wb.shortNameRequired'));
          return;
        }
        const trimmedContent = content.trim();
        if (!trimmedContent) {
          setError(T('wb.shortContentRequired'));
          return;
        }
        setBusy(true);
        setError('');
        try {
          const sessionId = await createWorkerSession({
            name: trimmed,
            content: trimmedContent,
            targetZone: 'mac',
          });
          const task = buildShortTask({
            name: trimmed,
            content: trimmedContent,
            targetZone: 'mac',
            sessionId,
          });
          setState({ shortTasks: getCurrent().shortTasks.concat(task), dialog: null });
        } catch (err) {
          setError(T('wb.shortCreateFailed', { message: errorMessage(err) }));
          setBusy(false);
        }
      };
      return h(Modal, { title: T('wb.shortDialogTitle'), onClose },
        h('p', { className: 'wb-modal-desc' }, T('wb.shortDialogDesc')),
        h('form', { className: 'wb-form', onSubmit: submit, noValidate: true },
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.shortName')),
            h('input', {
              className: 'wb-input',
              type: 'text',
              value: name,
              placeholder: T('wb.shortNamePlaceholder'),
              'data-autofocus': 'true',
              'aria-invalid': error ? 'true' : undefined,
              disabled: busy,
              onChange: (event) => {
                setName(event.target.value);
                if (error) setError('');
              },
            }),
          ),
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.shortContent')),
            h('textarea', {
              className: 'wb-textarea',
              value: content,
              rows: 3,
              placeholder: T('wb.shortContentPlaceholder'),
              'aria-invalid': error ? 'true' : undefined,
              disabled: busy,
              onChange: (event) => {
                setContent(event.target.value);
                if (error) setError('');
              },
            }),
          ),
          h('label', { className: 'wb-field' },
            h('span', { className: 'wb-field-label' }, T('wb.shortTargetZone')),
            h('select', {
              className: 'wb-select',
              value: 'mac',
              disabled: busy,
              onChange: () => {},
            }, zoneOptionsForRealDispatch()),
            h('span', { className: 'wb-field-hint' }, T('wb.shortTargetHint')),
          ),
          error ? h('div', { className: 'wb-form-error', role: 'alert' }, error) : null,
          h('div', { className: 'wb-modal-actions' },
            h('button', { type: 'button', className: 'wb-button', disabled: busy, onClick: onClose }, T('wb.cancel')),
            h('button', {
              type: 'submit',
              className: 'wb-button wb-button-primary',
              disabled: busy,
            }, T(busy ? 'wb.shortCreating' : 'wb.addShortTask')),
          ),
        ),
      );
    }

    function ShortTaskRemoveDialog({ taskId, onClose }) {
      const snap = useWbState();
      const task = findShortTask(snap.shortTasks, taskId);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');
      const submit = async () => {
        if (busy) return;
        setBusy(true);
        setError('');
        try {
          await removeShortTask(taskId);
          onClose();
        } catch (err) {
          setError(T('wb.removeShortFailed', { message: errorMessage(err) }));
          setBusy(false);
        }
      };
      if (!task) {
        return h(Modal, { title: T('wb.removeShortTitle'), onClose },
          h('p', { className: 'wb-modal-desc' }, T('wb.removeShortMissing')),
          h('div', { className: 'wb-modal-actions' },
            h('button', { type: 'button', className: 'wb-button', onClick: onClose }, T('wb.close')),
          ),
        );
      }
      return h(Modal, { title: T('wb.removeShortTitle'), onClose },
        h('p', { className: 'wb-modal-desc' }, T('wb.removeShortDesc', { name: task.name })),
        h('p', { className: 'wb-field-hint' }, T('wb.removeShortSession', {
          sessionId: task.sessionId || T('wb.removeShortNoSession'),
        })),
        error ? h('div', { className: 'wb-form-error', role: 'alert' }, error) : null,
        h('div', { className: 'wb-modal-actions' },
          h('button', { type: 'button', className: 'wb-button', disabled: busy, onClick: onClose }, T('wb.cancel')),
          h('button', {
            type: 'button',
            className: 'wb-button wb-button-primary',
            disabled: busy,
            onClick: submit,
          }, T(busy ? 'wb.removingShort' : 'wb.removeShortConfirm')),
        ),
      );
    }

    function UpgradeWorkerDialog({ onClose }) {
      const snap = useWbState();
      const sessionList = useSessionList();
      const workspaceList = useWorkspaceList();
      const sessionStatuses = useObservable(
        runtime && runtime.uiSessionStatus ? runtime.uiSessionStatus : null,
        null,
      );
      const [search, setSearch] = React.useState('');
      const [selectedId, setSelectedId] = React.useState('');
      const [name, setName] = React.useState('');
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const [headers, setHeaders] = React.useState(null);
      const candidates = React.useMemo(
        () => upgradeCandidateSessions(snap, sessionList, workspaceList, sessionStatuses, headers),
        [snap, sessionList, workspaceList, sessionStatuses, headers],
      );
      const query = search.trim().toLowerCase();
      const filtered = candidates.filter((candidate) => {
        if (!query) return true;
        return candidate.title.toLowerCase().includes(query)
          || candidate.cwd.toLowerCase().includes(query)
          || String(candidate.workspace && candidate.workspace.title ? candidate.workspace.title : '')
            .toLowerCase().includes(query);
      });
      const selected = candidates.find((candidate) => candidate.id === selectedId) || null;
      React.useEffect(() => {
        if (selectedId && !candidates.some((candidate) => candidate.id === selectedId)) {
          setSelectedId('');
          setName('');
        }
      }, [candidates, selectedId]);
      React.useEffect(() => {
        if (!sessionList || sessionList.phase !== 'ready' || !sessionList.byId) {
          setHeaders(null);
          return undefined;
        }
        const ids = Array.isArray(sessionList.ids) ? sessionList.ids : Object.keys(sessionList.byId);
        let active = true;
        hostRpc('sessions/headers', { sessionIds: ids }).then((result) => {
          if (!active) return;
          const map = result && result.ok && result.value && result.value.headers
            ? result.value.headers
            : {};
          setHeaders(map);
        }).catch(() => {
          if (active) setHeaders({});
        });
        return () => { active = false; };
      }, [sessionList]);
      const select = (candidate) => {
        setSelectedId(candidate.id);
        setName(candidate.title || '');
        if (error) setError('');
      };
      const submit = async () => {
        if (busy) return;
        if (!selected) {
          setError(T('wb.upgradeWorkerNeedSelect'));
          return;
        }
        if (!name.trim()) {
          setError(T('wb.upgradeWorkerNamePlaceholder'));
          return;
        }
        setBusy(true);
        setError('');
        try {
          const project = await upgradeWorkerSession({ sessionId: selected.id, name: name.trim() });
          setState({ dialog: null, page: project.id, chatPage: project.id });
        } catch (err) {
          setError(errorMessage(err));
          setBusy(false);
        }
      };
      const statusLabel = (status) => {
        if (status === 'waiting') return T('wb.upgradeWorkerStatusWaiting');
        if (status === 'running') return T('wb.upgradeWorkerStatusRunning');
        if (status === 'blank') return T('wb.upgradeWorkerStatusBlank');
        return T('wb.upgradeWorkerStatusIdle');
      };
      const loading = !sessionList || sessionList.phase !== 'ready'
        || !workspaceList || workspaceList.phase !== 'ready'
        || headers === null;
      return h(Modal, { title: T('wb.upgradeWorkerTitle'), onClose },
        h('p', { className: 'wb-modal-desc' }, T('wb.upgradeWorkerDesc')),
        h('label', { className: 'wb-field' },
          h('span', { className: 'wb-field-label' }, T('wb.upgradeWorkerSearch')),
          h('input', {
            className: 'wb-input',
            type: 'search',
            value: search,
            placeholder: T('wb.upgradeWorkerSearchPlaceholder'),
            'data-autofocus': 'true',
            disabled: busy,
            onChange: (event) => setSearch(event.target.value),
          }),
        ),
        loading
          ? h('div', { className: 'wb-upgrade-state' }, T('wb.upgradeWorkerLoading'))
          : (candidates.length === 0
              ? h('div', { className: 'wb-upgrade-state' },
                  h('strong', null, T('wb.upgradeWorkerEmpty')),
                  h('span', null, T('wb.upgradeWorkerEmptyHint')),
                )
              : (filtered.length === 0
                  ? h('div', { className: 'wb-upgrade-state' }, T('wb.upgradeWorkerEmpty'))
                  : h('div', { className: 'wb-upgrade-list', role: 'listbox', 'aria-label': T('wb.upgradeWorkerTitle') },
                      filtered.map((candidate) => h('button', {
                        key: candidate.id,
                        type: 'button',
                        className: 'wb-upgrade-candidate' + (selectedId === candidate.id ? ' is-selected' : ''),
                        role: 'option',
                        'aria-selected': selectedId === candidate.id ? 'true' : undefined,
                        disabled: busy,
                        onClick: () => select(candidate),
                      },
                        h('span', { className: 'wb-upgrade-candidate-title' }, candidate.title),
                        h('span', { className: 'wb-upgrade-candidate-meta' },
                          (candidate.workspace.title || candidate.workspace.workspaceId)
                          + ' · ' + candidate.cwd,
                        ),
                        h('span', { className: 'wb-upgrade-candidate-status' },
                          statusLabel(candidate.status)
                          + (candidate.shortTask ? ' · ' + T('wb.shortTasks') : ''),
                        ),
                      )),
                    ))),
        selected
          ? h(React.Fragment, null,
              h('label', { className: 'wb-field' },
                h('span', { className: 'wb-field-label' }, T('wb.upgradeWorkerName')),
                h('input', {
                  className: 'wb-input',
                  type: 'text',
                  value: name,
                  placeholder: T('wb.upgradeWorkerNamePlaceholder'),
                  disabled: busy,
                  onChange: (event) => {
                    setName(event.target.value);
                    if (error) setError('');
                  },
                }),
              ),
              h('div', { className: 'wb-field' },
                h('span', { className: 'wb-field-label' }, T('wb.upgradeWorkerFolder')),
                h('div', { className: 'wb-upgrade-folder' }, selected.cwd),
              ),
              selected.shortTask
                ? h('p', { className: 'wb-field-hint' }, T('wb.upgradeWorkerShortHint'))
                : null,
            )
          : null,
        error ? h('div', { className: 'wb-form-error', role: 'alert' }, error) : null,
        h('div', { className: 'wb-modal-actions' },
          h('button', { type: 'button', className: 'wb-button', disabled: busy, onClick: onClose }, T('wb.cancel')),
          h('button', {
            type: 'button',
            className: 'wb-button wb-button-primary',
            disabled: busy || !selected || !name.trim(),
            onClick: submit,
          }, T(busy ? 'wb.upgradingWorker' : 'wb.upgradeWorkerConfirm')),
        ),
      );
    }

    function BindDialog({ zoneId, onClose }) {
      const zone = zoneById(zoneId);
      if (!zone) return null;
      const zoneName = T(zone.nameKey);
      return h(Modal, { title: T('wb.bindCandidateTitle', { zone: zoneName }), onClose },
        h('p', { className: 'wb-modal-desc' }, T('wb.bindCandidateDesc', { zone: zoneName })),
        h('p', { className: 'wb-field-hint', style: { margin: 0 } }, T('wb.bindCandidateAfter')),
        h('div', { className: 'wb-modal-actions' },
          h('button', {
            type: 'button',
            className: 'wb-button wb-button-primary',
            'data-autofocus': 'true',
            onClick: onClose,
          }, T('wb.bindCandidateAction')),
        ),
      );
    }

    function ZoneBoard({ activeZoneId, dispatchers, dispatcherError, onSelect }) {
      return h('div', { className: 'wb-zone-board' },
        ZONES.map((zone) => {
          const isMac = zone.id === 'mac';
          const bound = Boolean(dispatchers && dispatchers[zone.id]);
          const active = bound && activeZoneId === zone.id;
          const badgeKey = isMac
            ? (active ? 'wb.currentDispatcher' : bound ? 'wb.standby' : 'wb.notBound')
            : 'wb.unlinked';
          const badgeClass = isMac
            ? (active ? ' is-current' : bound ? ' is-standby' : ' is-unbound')
            : ' is-unbound';
          let workState;
          if (isMac) {
            if (bound) workState = active ? T('wb.workOnDuty') : T('wb.workIdle');
            else if (dispatcherError) workState = T('wb.realSessionUnbound');
            else workState = T('wb.dispatcherPreparing');
          } else {
            workState = T('wb.pendingCandidate');
          }
          const bindingText = isMac
            ? (bound ? T('wb.candidateShell') : T('wb.realSessionUnbound'))
            : T('wb.notBound');
          const hint = !isMac
            ? T('wb.zoneUnboundHint')
            : (!bound && dispatcherError
              ? T('wb.dispatcherError', { message: dispatcherError })
              : null);
          return h('button', {
            key: zone.id,
            type: 'button',
            className: 'wb-zone-card' + (active ? ' is-active' : '') + (bound ? '' : ' is-unbound'),
            style: { '--wb-zone-color': zone.color },
            'aria-pressed': isMac && bound ? active : undefined,
            'aria-haspopup': isMac ? undefined : 'dialog',
            onClick: () => onSelect(zone.id),
          },
            h('span', { className: 'wb-zone-card-head' },
              h('span', { className: 'wb-zone-card-dot' }),
              h('span', { className: 'wb-zone-card-name' }, T(zone.nameKey)),
              h('span', { className: 'wb-zone-badge' + badgeClass }, T(badgeKey)),
            ),
            h('span', { className: 'wb-zone-card-desc' }, T(zone.descKey)),
            h('span', { className: 'wb-zone-card-status' },
              h('span', { className: 'wb-zone-candidate' }, bindingText),
              h('span', { className: 'wb-zone-work' }, T('wb.workState', { state: workState })),
              hint ? h('span', { className: 'wb-zone-work-hint' }, hint) : null,
            ),
          );
        }),
      );
    }

    function isLongItemBound(item, snap) {
      if (!item) return false;
      if (item.kind === 'dispatcher') {
        return Boolean(snap && snap.dispatchers && snap.dispatchers.mac);
      }
      return isRealProject(item);
    }

    function longCardKind(item, snap) {
      if (item.kind === 'dispatcher') {
        return isLongItemBound(item, snap)
          ? T('wb.dispatcherEmpty')
          : T('wb.dispatcher') + ' · ' + T('wb.realSessionUnbound');
      }
      if (hasProjectConfig(item)) {
        return T('wb.projectCardKind', { layout: layoutModeLabel(item.layoutMode || PRESET_LAYOUTS[0].id) });
      }
      return T('wb.longTaskEmpty');
    }

    function longCardStatus(item, snap) {
      return T(isLongItemBound(item, snap) ? 'wb.realSessionBound' : 'wb.realSessionUnbound');
    }

    function longCardFoot(item, threeEnds) {
      if (hasProjectConfig(item)) {
        return item.folder ? T('wb.folderPrefix', { folder: item.folder }) : T('wb.folderUnset');
      }
      return T('wb.source') + ' · ' + threeEnds;
    }

    function shortTaskSessionRow(task, sessionList) {
      if (!task || !task.sessionId || !sessionList || !sessionList.byId) return null;
      return sessionList.byId[task.sessionId] || null;
    }

    const SHORT_STATUS_LABEL_KEYS = {
      unbound: 'wb.realSessionUnbound',
      dispatched: 'wb.shortStatusDispatched',
      running: 'wb.shortStatusRunning',
      idle: 'wb.shortStatusIdle',
      unavailable: 'wb.shortStatusMissing',
      completed: 'wb.shortStatusCompleted',
      failed: 'wb.shortStatusFailed',
      waiting: 'wb.shortStatusWaiting',
      archived: 'wb.shortStatusArchived',
      aborted: 'wb.shortStatusAborted',
      blocked: 'wb.shortStatusBlocked',
    };

    function shortTaskStatusCode(task, sessionList, workerMeta) {
      if (!task || !task.sessionId) return 'unbound';
      const meta = workerMeta || {};
      if (meta.archivedSessionIds && typeof meta.archivedSessionIds.has === 'function'
        && meta.archivedSessionIds.has(task.sessionId)) {
        return 'archived';
      }
      const row = shortTaskSessionRow(task, sessionList);
      const ready = Boolean(sessionList && sessionList.phase === 'ready');
      if (!row) return ready ? 'unavailable' : null;
      const status = meta.statuses && typeof meta.statuses.get === 'function'
        ? meta.statuses.get(task.sessionId)
        : null;
      const observation = meta.observations ? meta.observations[task.sessionId] : null;
      if (status && status.pendingInteraction) return 'waiting';
      if ((status && status.running) || row.running
        || (observation && observation.sessionRunning)) {
        return 'running';
      }
      if ((status && status.completionFailed)
        || (observation && (observation.lastTurnReason === 'error'
          || observation.lastTurnReason === 'interrupted'))) {
        return 'failed';
      }
      if (observation && observation.lastTurnReason === 'aborted') return 'aborted';
      if (observation && observation.lastTurnReason === 'blocked') return 'blocked';
      if (status && status.completionUnread) return 'completed';
      if (row.blank) return 'dispatched';
      if (observation && (observation.lastTurnReason === 'completed'
        || observation.lastTurnReason === 'max-tokens'
        || observation.lastAssistant)) {
        return 'completed';
      }
      return 'idle';
    }

    function shortTaskStatusText(task, sessionList, workerMeta) {
      const code = shortTaskStatusCode(task, sessionList, workerMeta);
      if (code) return T(SHORT_STATUS_LABEL_KEYS[code] || 'wb.shortStatusIdle');
      const stored = task && task.status && SHORT_STATUS_LABEL_KEYS[task.status]
        ? task.status
        : 'dispatched';
      return T(SHORT_STATUS_LABEL_KEYS[stored] || 'wb.shortStatusDispatched');
    }

    function shortTaskDerivedReceipt(task, workerMeta) {
      const meta = workerMeta || {};
      const observation = task && task.sessionId && meta.observations
        ? meta.observations[task.sessionId]
        : null;
      if (observation && observation.lastAssistant) {
        return truncateText(observation.lastAssistant, 280);
      }
      return task && typeof task.receipt === 'string' ? task.receipt : '';
    }

    function shortTaskReceiptText(task, sessionList, workerMeta) {
      if (!task || !task.sessionId) {
        return task && task.receipt ? task.receipt : T('wb.shortReceiptNone');
      }
      const meta = workerMeta || {};
      if (meta.archivedSessionIds && typeof meta.archivedSessionIds.has === 'function'
        && meta.archivedSessionIds.has(task.sessionId)) {
        return T('wb.shortReceiptUnavailable');
      }
      const row = shortTaskSessionRow(task, sessionList);
      if (!row && sessionList && sessionList.phase === 'ready') {
        return T('wb.shortReceiptUnavailable');
      }
      const observation = meta.observations ? meta.observations[task.sessionId] : null;
      const text = observation && observation.lastAssistant
        ? observation.lastAssistant
        : (task.receipt || '');
      if (text) {
        return T('wb.shortReceiptAssistant', { text: truncateText(text, 120) });
      }
      if ((observation && observation.sessionRunning) || (row && row.running)) {
        return T('wb.shortReceiptWait');
      }
      return T('wb.shortReceiptReal');
    }

    function ShortTaskCard({ task, sessionList, workerMeta, active, onOpen }) {
      return h('button', {
        type: 'button',
        className: 'wb-temp-card' + (active ? ' is-active' : ''),
        'aria-current': active ? 'true' : undefined,
        title: T('wb.shortOpenHint'),
        onClick: onOpen,
      },
        h('span', { className: 'wb-temp-card-name' }, task.name),
        h('span', { className: 'wb-temp-card-meta' }, T('wb.shortColTarget') + ' · ' + zoneDisplayName(task.targetZone)),
        h('span', { className: 'wb-temp-card-meta' }, T('wb.shortColStatus') + ' · ' + shortTaskStatusText(task, sessionList, workerMeta)),
        h('span', { className: 'wb-temp-card-meta' }, T('wb.shortColReceipt') + ' · ' + shortTaskReceiptText(task, sessionList, workerMeta)),
      );
    }

    function LongCardContent({ item, snap, threeEnds }) {
      return h(React.Fragment, null,
        h('span', { className: 'wb-card-head' },
          h('span', {
            className: 'wb-card-icon',
            style: { '--wb-item-color': item.color },
            'aria-hidden': true,
          }, longItemIcon(item)),
          h('span', { className: 'wb-card-title-wrap' },
            h('span', { className: 'wb-card-name' }, displayItemName(item)),
            h('span', { className: 'wb-card-kind' }, longCardKind(item, snap)),
          ),
        ),
        h('span', { className: 'wb-card-foot' },
          h('span', { className: 'wb-status' + (isLongItemBound(item, snap) ? ' is-bound' : '') },
            h('span', { className: 'wb-status-dot' }),
            longCardStatus(item, snap),
          ),
          h('span', { className: 'wb-card-zone' }, longCardFoot(item, threeEnds)),
        ),
      );
    }

    function ControlRoom({ snap, workerMeta }) {
      const sessionList = useSessionList();
      const threeEnds = ZONES.map((zone) => T(zone.nameKey)).join(' / ');
      // New short tasks are appended, so display them newest first.
      const shortTasks = snap.shortTasks.slice().reverse();
      const gridRef = React.useRef(null);
      const [dragId, setDragId] = React.useState(null);
      const [previewOrder, setPreviewOrder] = React.useState(null);
      const previewOrderRef = React.useRef(null);
      const dragRef = React.useRef(null);
      const flipFromRef = React.useRef(null);
      const floatingRef = React.useRef(null);
      const autoScrollFrameRef = React.useRef(null);
      const suppressClickRef = React.useRef(false);
      const suppressTimerRef = React.useRef(null);
      const restoreFocusIdRef = React.useRef(null);

      function captureCardRects() {
        const grid = gridRef.current;
        if (!grid) return null;
        const rects = new Map();
        for (const node of grid.querySelectorAll('[data-wb-long-id]')) {
          const id = node.getAttribute('data-wb-long-id');
          if (id) rects.set(id, node.getBoundingClientRect());
        }
        return rects;
      }

      function layoutEntries(excludeId) {
        const grid = gridRef.current;
        if (!grid) return [];
        const gridRect = grid.getBoundingClientRect();
        const entries = [];
        for (const node of grid.querySelectorAll('[data-wb-long-id]')) {
          const id = node.getAttribute('data-wb-long-id');
          if (!id || id === excludeId) continue;
          entries.push({
            id,
            rect: {
              left: gridRect.left + node.offsetLeft,
              top: gridRect.top + node.offsetTop,
              width: node.offsetWidth,
              height: node.offsetHeight,
              bottom: gridRect.top + node.offsetTop + node.offsetHeight,
            },
          });
        }
        entries.sort((left, right) => {
          if (Math.abs(left.rect.top - right.rect.top) > 4) return left.rect.top - right.rect.top;
          return left.rect.left - right.rect.left;
        });
        return entries;
      }

      function computeNextOrder(pointerX, pointerY, draggedId) {
        const entries = layoutEntries(draggedId);
        if (entries.length === 0) return [draggedId];
        const rows = [];
        for (const entry of entries) {
          const last = rows[rows.length - 1];
          if (last && Math.abs(last.top - entry.rect.top) <= 4) {
            last.items.push(entry);
            last.top = Math.min(last.top, entry.rect.top);
            last.bottom = Math.max(last.bottom, entry.rect.bottom);
          } else {
            rows.push({ top: entry.rect.top, bottom: entry.rect.bottom, items: [entry] });
          }
        }
        const flat = [];
        for (const row of rows) {
          for (const entry of row.items) flat.push(entry);
        }
        let insertAt = flat.length;
        for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
          const row = rows[rowIndex];
          if (pointerY < row.top) {
            insertAt = flat.indexOf(row.items[0]);
            break;
          }
          if (pointerY <= row.bottom) {
            let found = false;
            for (const entry of row.items) {
              if (pointerX < entry.rect.left + entry.rect.width / 2) {
                insertAt = flat.indexOf(entry);
                found = true;
                break;
              }
            }
            if (!found) {
              const nextRow = rows[rowIndex + 1];
              insertAt = nextRow ? flat.indexOf(nextRow.items[0]) : flat.length;
            }
            break;
          }
        }
        const nextOrder = flat.map((entry) => entry.id);
        nextOrder.splice(insertAt, 0, draggedId);
        return nextOrder;
      }

      function updatePreviewFromPointer() {
        const pending = dragRef.current;
        if (!pending || !pending.dragging) return;
        const next = computeNextOrder(pending.lastX, pending.lastY, pending.id);
        if (!next) return;
        const currentLength = getCurrent().longProjects.length;
        if (next.length !== currentLength) return;
        const current = previewOrderRef.current;
        if (current && current.length === next.length
          && current.every((id, index) => id === next[index])) return;
        const rects = captureCardRects();
        if (rects) flipFromRef.current = rects;
        previewOrderRef.current = next;
        setPreviewOrder(next);
      }

      function updateFloatingPosition() {
        const pending = dragRef.current;
        const floating = floatingRef.current;
        if (!pending || !pending.dragging || !floating) return;
        floating.style.left = (pending.lastX - pending.offsetX) + 'px';
        floating.style.top = (pending.lastY - pending.offsetY) + 'px';
      }

      function stopAutoScroll() {
        if (autoScrollFrameRef.current !== null) {
          if (typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(autoScrollFrameRef.current);
          }
          autoScrollFrameRef.current = null;
        }
      }

      function startAutoScroll() {
        stopAutoScroll();
        if (typeof requestAnimationFrame !== 'function') return;
        const tick = () => {
          const pending = dragRef.current;
          if (!pending || !pending.dragging) {
            autoScrollFrameRef.current = null;
            return;
          }
          const grid = gridRef.current;
          const scroller = grid && typeof grid.closest === 'function' ? grid.closest('.wb-main') : null;
          if (scroller) {
            const rect = scroller.getBoundingClientRect();
            const edge = 64;
            let delta = 0;
            const withinX = pending.lastX >= rect.left && pending.lastX <= rect.right;
            if (withinX && pending.lastY >= rect.top && pending.lastY <= rect.bottom) {
              if (pending.lastY < rect.top + edge) {
                delta = -Math.ceil((rect.top + edge - pending.lastY) / edge * 16);
              } else if (pending.lastY > rect.bottom - edge) {
                delta = Math.ceil((pending.lastY - (rect.bottom - edge)) / edge * 16);
              }
            }
            if (delta !== 0) {
              const before = scroller.scrollTop;
              scroller.scrollTop += delta;
              if (scroller.scrollTop !== before) updatePreviewFromPointer();
            }
          }
          autoScrollFrameRef.current = requestAnimationFrame(tick);
        };
        autoScrollFrameRef.current = requestAnimationFrame(tick);
      }

      function beginDrag(pending) {
        if (!pending || pending.dragging) return;
        pending.dragging = true;
        if (pending.timer !== null) {
          window.clearTimeout(pending.timer);
          pending.timer = null;
        }
        const grid = gridRef.current;
        if (grid) {
          try {
            grid.setPointerCapture(pending.pointerId);
          } catch (error) {
            persistError(error);
          }
        }
        flipFromRef.current = null;
        previewOrderRef.current = pending.originalOrder;
        setPreviewOrder(pending.originalOrder);
        setDragId(pending.id);
        if (document && document.documentElement) {
          document.documentElement.setAttribute('data-wb-card-dragging', '');
        }
        startAutoScroll();
        updateFloatingPosition();
      }

      function commitPreviewOrder() {
        const preview = previewOrderRef.current;
        if (!preview) return;
        const currentItems = getCurrent().longProjects;
        if (preview.length !== currentItems.length) return;
        const byId = new Map(currentItems.map((item) => [item.id, item]));
        const ordered = [];
        for (const id of preview) {
          const item = byId.get(id);
          if (!item) return;
          ordered.push(item);
        }
        if (ordered.every((item, index) => item.id === currentItems[index].id)) return;
        setState({
          longProjects: ordered,
          longOrder: ordered.map((item) => item.id),
        });
      }

      function revertPreview(animate) {
        const preview = previewOrderRef.current;
        const currentOrder = getCurrent().longProjects.map((item) => item.id);
        if (animate && preview
          && preview.join('\u0000') !== currentOrder.join('\u0000')) {
          const rects = captureCardRects();
          if (rects) flipFromRef.current = rects;
        } else {
          flipFromRef.current = null;
        }
        previewOrderRef.current = null;
        setPreviewOrder(null);
      }

      function markClickAfterDrag() {
        suppressClickRef.current = true;
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
          suppressTimerRef.current = null;
        }
        suppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressTimerRef.current = null;
        }, 500);
      }

      function endDrag(options) {
        const pending = dragRef.current;
        if (!pending) return;
        if (pending.timer !== null) {
          window.clearTimeout(pending.timer);
          pending.timer = null;
        }
        const grid = gridRef.current;
        if (grid && typeof grid.hasPointerCapture === 'function') {
          try {
            if (grid.hasPointerCapture(pending.pointerId)) {
              grid.releasePointerCapture(pending.pointerId);
            }
          } catch (error) {
            persistError(error);
          }
        }
        if (document && document.documentElement) {
          document.documentElement.removeAttribute('data-wb-card-dragging');
        }
        stopAutoScroll();
        if (pending.dragging) {
          if (options.commit) {
            commitPreviewOrder();
            flipFromRef.current = null;
            previewOrderRef.current = null;
            setPreviewOrder(null);
          } else {
            revertPreview(!!options.animate);
          }
          setDragId(null);
          if (options.suppressClick) markClickAfterDrag();
          if (options.restoreFocus && pending.restoreFocus) {
            restoreFocusIdRef.current = pending.id;
          }
        }
        dragRef.current = null;
      }

      function handleGridPointerDown(event) {
        if (snap.dialog || dragRef.current) return;
        if (!event.isPrimary && event.isPrimary !== undefined) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        const target = event.target;
        const card = target && typeof target.closest === 'function'
          ? target.closest('[data-wb-long-id]')
          : null;
        if (!card) return;
        const id = card.getAttribute('data-wb-long-id');
        if (!id) return;
        const rect = card.getBoundingClientRect();
        const pending = {
          id,
          pointerId: event.pointerId,
          pointerType: event.pointerType || 'mouse',
          startX: event.clientX,
          startY: event.clientY,
          lastX: event.clientX,
          lastY: event.clientY,
          offsetX: event.clientX - rect.left,
          offsetY: event.clientY - rect.top,
          width: rect.width,
          height: rect.height,
          originalOrder: getCurrent().longProjects.map((item) => item.id),
          dragging: false,
          timer: null,
          restoreFocus: event.pointerType !== 'touch',
        };
        dragRef.current = pending;
        if (pending.pointerType !== 'mouse') {
          pending.timer = window.setTimeout(() => {
            if (dragRef.current === pending) beginDrag(pending);
          }, 350);
        }
      }

      function handleGridPointerMove(event) {
        const pending = dragRef.current;
        if (!pending || pending.pointerId !== event.pointerId) return;
        pending.lastX = event.clientX;
        pending.lastY = event.clientY;
        if (!pending.dragging) {
          const dx = event.clientX - pending.startX;
          const dy = event.clientY - pending.startY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const threshold = pending.pointerType === 'mouse' ? 6 : 10;
          if (distance < threshold) return;
          beginDrag(pending);
        }
        event.preventDefault();
        updateFloatingPosition();
        updatePreviewFromPointer();
      }

      function handleGridPointerUp(event) {
        const pending = dragRef.current;
        if (!pending || pending.pointerId !== event.pointerId) return;
        endDrag({
          commit: pending.dragging,
          animate: false,
          restoreFocus: pending.dragging,
          suppressClick: pending.dragging,
        });
      }

      function handleGridPointerCancel(event) {
        const pending = dragRef.current;
        if (!pending || pending.pointerId !== event.pointerId) return;
        endDrag({
          commit: false,
          animate: pending.dragging,
          restoreFocus: pending.dragging,
          suppressClick: pending.dragging,
        });
      }

      function handleGridPointerLeave() {
        const pending = dragRef.current;
        if (!pending || pending.dragging) return;
        if (pending.timer !== null) {
          window.clearTimeout(pending.timer);
          pending.timer = null;
        }
        dragRef.current = null;
      }

      function handleGridClickCapture(event) {
        if (!suppressClickRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClickRef.current = false;
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
          suppressTimerRef.current = null;
        }
      }

      function handleGridClick(event) {
        if (!suppressClickRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClickRef.current = false;
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
          suppressTimerRef.current = null;
        }
      }

      function handleGridContextMenu(event) {
        if (dragRef.current) event.preventDefault();
      }

      React.useLayoutEffect(() => {
        const from = flipFromRef.current;
        flipFromRef.current = null;
        const grid = gridRef.current;
        if (!from || !grid) return undefined;
        if (typeof window.matchMedia === 'function'
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return undefined;
        }
        const animated = [];
        for (const node of grid.querySelectorAll('[data-wb-long-id]')) {
          const id = node.getAttribute('data-wb-long-id');
          const oldRect = from.get(id);
          if (!oldRect) continue;
          const newRect = node.getBoundingClientRect();
          const dx = oldRect.left - newRect.left;
          const dy = oldRect.top - newRect.top;
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
          node.style.transition = 'none';
          node.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
          animated.push(node);
        }
        if (animated.length === 0) return undefined;
        void grid.offsetWidth;
        const frame = requestAnimationFrame(() => {
          for (const node of animated) {
            if (!node.isConnected) continue;
            node.style.transition = 'transform 180ms cubic-bezier(.2,.7,.2,1)';
            node.style.transform = '';
          }
        });
        const timer = window.setTimeout(() => {
          for (const node of animated) {
            if (!node.isConnected) continue;
            node.style.transition = '';
            node.style.transform = '';
          }
        }, 240);
        return () => {
          cancelAnimationFrame(frame);
          window.clearTimeout(timer);
          for (const node of animated) {
            if (!node.isConnected) continue;
            node.style.transition = '';
            node.style.transform = '';
          }
        };
      }, [previewOrder]);

      React.useEffect(() => {
        if (dragId !== null) return undefined;
        const id = restoreFocusIdRef.current;
        if (!id) return undefined;
        restoreFocusIdRef.current = null;
        const frame = requestAnimationFrame(() => {
          if (document && typeof document.querySelector === 'function'
            && document.querySelector('[data-wb-modal="true"]')) return;
          const grid = gridRef.current;
          if (!grid) return;
          const node = Array.from(grid.querySelectorAll('[data-wb-long-id]'))
            .find((candidate) => candidate.getAttribute('data-wb-long-id') === id);
          if (node && typeof node.focus === 'function') node.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
      }, [dragId]);

      React.useEffect(() => {
        if (snap.dialog && dragRef.current) {
          restoreFocusIdRef.current = null;
          endDrag({
            commit: false,
            animate: false,
            restoreFocus: false,
            suppressClick: false,
          });
        }
      }, [snap.dialog]);

      React.useEffect(() => () => {
        const pending = dragRef.current;
        if (pending && pending.timer !== null) window.clearTimeout(pending.timer);
        stopAutoScroll();
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
          suppressTimerRef.current = null;
        }
        if (document && document.documentElement) {
          document.documentElement.removeAttribute('data-wb-card-dragging');
        }
        const grid = gridRef.current;
        if (grid && pending && typeof grid.hasPointerCapture === 'function') {
          try {
            if (grid.hasPointerCapture(pending.pointerId)) {
              grid.releasePointerCapture(pending.pointerId);
            }
          } catch (error) {
            persistError(error);
          }
        }
        dragRef.current = null;
        previewOrderRef.current = null;
      }, []);

      const displayLong = React.useMemo(() => {
        if (!previewOrder) return snap.longProjects;
        const byId = new Map(snap.longProjects.map((item) => [item.id, item]));
        const ordered = [];
        for (const id of previewOrder) {
          const item = byId.get(id);
          if (item) ordered.push(item);
        }
        for (const item of snap.longProjects) {
          if (!previewOrder.includes(item.id)) ordered.push(item);
        }
        return ordered;
      }, [snap.longProjects, previewOrder]);

      const dragItem = dragId ? findLongItem(snap.longProjects, dragId) : null;
      const dragPending = dragRef.current;
      const floatStyle = dragItem && dragPending && dragPending.dragging
        ? {
          width: dragPending.width + 'px',
          height: dragPending.height + 'px',
          left: (dragPending.lastX - dragPending.offsetX) + 'px',
          top: (dragPending.lastY - dragPending.offsetY) + 'px',
        }
        : null;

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
              h('span', { className: 'wb-section-count' }, T('wb.countLong', { count: snap.longProjects.length })),
            ),
            h('div', {
              className: 'wb-card-grid' + (dragId ? ' is-sorting' : ''),
              ref: gridRef,
              onPointerDown: handleGridPointerDown,
              onPointerMove: handleGridPointerMove,
              onPointerUp: handleGridPointerUp,
              onPointerCancel: handleGridPointerCancel,
              onPointerLeave: handleGridPointerLeave,
              onClickCapture: handleGridClickCapture,
              onClick: handleGridClick,
              onContextMenu: handleGridContextMenu,
            },
              displayLong.map((item) => {
                if (item.id === dragId) {
                  return h('div', {
                    key: item.id,
                    className: 'wb-card wb-long-card wb-card-placeholder',
                    style: dragPending && dragPending.dragging
                      ? { height: dragPending.height + 'px' }
                      : undefined,
                    'aria-hidden': true,
                  });
                }
                return h('button', {
                  key: item.id,
                  type: 'button',
                  className: 'wb-card wb-long-card',
                  'data-wb-long-id': item.id,
                  draggable: false,
                  onDragStart: (event) => event.preventDefault(),
                  onClick: () => setState({ page: item.id, chatPage: item.id }),
                }, h(LongCardContent, { item, snap, threeEnds }));
              }),
            ),
          ),
          h('section', { className: 'wb-temp' },
            h('div', { className: 'wb-section-head' },
              h('h2', null, T('wb.shortTasks')),
              h('span', { className: 'wb-section-count' }, T('wb.countShort', { count: shortTasks.length })),
            ),
            snap.shortTaskSyncError
              ? h('div', { className: 'wb-short-sync-error', role: 'alert' },
                  T('wb.shortSyncArchiveFailed', {
                    name: snap.shortTaskSyncError.name,
                    message: snap.shortTaskSyncError.message || '',
                  }),
                )
              : null,
            shortTasks.length === 0
              ? [
                  h('div', { key: 'slot-a', className: 'wb-temp-slot' }, T('wb.emptySlot')),
                  h('div', { key: 'slot-b', className: 'wb-temp-slot' }, T('wb.emptySlot')),
                  h('div', { key: 'empty', className: 'wb-temp-empty' },
                    h('div', { className: 'wb-temp-empty-title' }, T('wb.noShort')),
                    h('div', { className: 'wb-temp-empty-hint' }, T('wb.noShortHint')),
                  ),
                ]
              : h('div', { className: 'wb-temp-list' },
                  shortTasks.map((task) => h(ShortTaskCard, {
                    key: task.id,
                    task,
                    sessionList,
                    workerMeta,
                    active: snap.chatPage === task.id,
                    onOpen: () => setState({ chatPage: task.id }),
                  })),
                ),
          ),
        ),
        dragItem && floatStyle
          ? h('div', {
              key: 'wb-drag-float',
              className: 'wb-card wb-long-card wb-drag-float',
              ref: floatingRef,
              style: floatStyle,
              'aria-hidden': true,
            }, h(LongCardContent, { item: dragItem, snap, threeEnds }))
          : null,
        h('div', { className: 'wb-footer-note' }, T('wb.shellNote')),
      );
    }

    function ShortTaskList({ tasks, sessionList, workerMeta, activeChatId, onRemove }) {
      return h('div', { className: 'wb-short-list' },
        h('div', { className: 'wb-short-row-wrap wb-short-head-wrap', 'aria-hidden': true },
          h('div', { className: 'wb-short-grid wb-short-head-row' },
            h('span', null, T('wb.shortColName')),
            h('span', null, T('wb.shortColTarget')),
            h('span', null, T('wb.shortColStatus')),
            h('span', null, T('wb.shortColReceipt')),
          ),
          h('span', { className: 'wb-short-remove-head' }),
        ),
        tasks.map((task) => h('div', { key: task.id, className: 'wb-short-row-wrap' },
          h('button', {
            type: 'button',
            className: 'wb-short-row wb-short-grid' + (activeChatId === task.id ? ' is-active' : ''),
            'aria-current': activeChatId === task.id ? 'true' : undefined,
            title: T('wb.shortOpenHint') + (task.content ? '\n' + task.content : ''),
            onClick: () => setState({ chatPage: task.id }),
          },
            h('span', { className: 'wb-short-cell wb-short-name' }, task.name),
            h('span', { className: 'wb-short-cell' }, zoneDisplayName(task.targetZone)),
            h('span', { className: 'wb-short-cell' }, shortTaskStatusText(task, sessionList, workerMeta)),
            h('span', { className: 'wb-short-cell' }, shortTaskReceiptText(task, sessionList, workerMeta)),
          ),
          h('button', {
            type: 'button',
            className: 'wb-short-remove',
            title: T('wb.removeShortAria', { name: task.name }),
            'aria-label': T('wb.removeShortAria', { name: task.name }),
            onClick: () => { if (typeof onRemove === 'function') onRemove(task.id); },
          }, T('wb.removeShort')),
        )),
      );
    }

    function formatUsageTokens(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return '—';
      return Math.max(0, number).toLocaleString('en-US');
    }

    function formatUsageRate(value) {
      if (value == null || !Number.isFinite(Number(value))) return '—';
      return (Number(value) * 100).toFixed(2) + '%';
    }

    function formatUsageTime(value) {
      const number = Number(value);
      if (!number || !Number.isFinite(number)) return '—';
      return new Intl.DateTimeFormat('zh-CN', {
        timeZone: 'Asia/Shanghai',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date(number));
    }

    function walletGroup(label, wallets, baseKey) {
      if (!Array.isArray(wallets) || wallets.length === 0) return null;
      return h('div', { className: 'wb-usage-wallet-group' },
        h('div', { className: 'wb-usage-wallet-kind' }, label),
        wallets.map((wallet, index) => h('div', {
          key: baseKey + '-' + index,
          className: 'wb-usage-wallet',
        },
          h('span', { className: 'wb-usage-wallet-label' }, wallet && wallet.currency ? wallet.currency : '—'),
          h('span', { className: 'wb-usage-wallet-value' }, wallet && wallet.balance != null ? String(wallet.balance) : '—'),
        )),
      );
    }

    function useBalanceUsage() {
      const [account, setAccount] = React.useState({ phase: 'loading', value: null, error: '' });
      const [usage, setUsage] = React.useState({ phase: 'loading', value: null, error: '' });
      const inFlightRef = React.useRef(false);
      const lastLoadRef = React.useRef(0);
      const lastBalanceRef = React.useRef(null);
      const load = React.useCallback(async (force) => {
        if (inFlightRef.current) return;
        const now = Date.now();
        if (!force && now - lastLoadRef.current < 1500) return;
        lastLoadRef.current = now;
        if (!hostConnection()) {
          setAccount((prev) => ({ phase: 'error', value: prev.value, error: T('wb.balanceHostUnavailable') }));
          setUsage((prev) => ({ phase: 'error', value: prev.value, error: T('wb.balanceHostUnavailable') }));
          return;
        }
        inFlightRef.current = true;
        setAccount((prev) => ({ phase: prev.value ? 'refreshing' : 'loading', value: prev.value, error: '' }));
        setUsage((prev) => ({ phase: prev.value ? 'refreshing' : 'loading', value: prev.value, error: '' }));
        const read = (endpoint) => hostRpc(endpoint, { force: Boolean(force) }).then((result) => {
          if (!result || !result.ok) {
            throw new Error(result && result.error && result.error.message
              ? result.error.message
              : endpoint + ' failed');
          }
          return result.value;
        });
        const accountRequest = read('account/read').then((value) => {
          if (value && value.balance && value.balance.status === 'ready') {
            lastBalanceRef.current = { balance: value.balance, checkedAt: value.checkedAt };
          }
          setAccount({ phase: 'ready', value, error: '' });
        }).catch((error) => {
          setAccount((prev) => ({ phase: 'error', value: prev.value, error: errorMessage(error) }));
        });
        const usageRequest = read('usage/summary').then((value) => {
          setUsage({ phase: 'ready', value, error: '' });
        }).catch((error) => {
          setUsage((prev) => ({ phase: 'error', value: prev.value, error: errorMessage(error) }));
        });
        await Promise.allSettled([accountRequest, usageRequest]);
        inFlightRef.current = false;
      }, []);
      React.useEffect(() => {
        void load(false);
        const onFocus = () => { void load(false); };
        const onVisibility = () => {
          if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
            void load(false);
          }
        };
        if (typeof window !== 'undefined') window.addEventListener('focus', onFocus);
        if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVisibility);
        return () => {
          if (typeof window !== 'undefined') window.removeEventListener('focus', onFocus);
          if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility);
        };
      }, [load]);
      const loading = account.phase === 'loading' || account.phase === 'refreshing'
        || usage.phase === 'loading' || usage.phase === 'refreshing';
      return {
        account,
        lastBalance: lastBalanceRef.current,
        usage,
        loading,
        refresh: () => { void load(true); },
      };
    }

    function BalanceUsageCard() {
      const { account, lastBalance, usage, loading, refresh } = useBalanceUsage();
      const accountValue = account.value;
      const usageValue = usage.value;
      const balance = accountValue && accountValue.balance ? accountValue.balance : null;
      const usageUrl = accountValue && accountValue.usageUrl ? accountValue.usageUrl : '';
      const signedOut = Boolean(accountValue && accountValue.accountStatus === 'signed-out');
      const accountTransportError = account.error || (accountValue && accountValue.error) || '';
      const accountError = accountTransportError
        || (balance && balance.status === 'failed' ? T('wb.balanceQueryFailed') : '');
      const usageError = usage.error;
      const usageZones = usageValue && Array.isArray(usageValue.zones) ? usageValue.zones : [];
      const total = usageValue && usageValue.total ? usageValue.total : null;
      const totalHasData = Boolean(total && total.usageEvents > 0);
      const accountStale = account.phase === 'error' && accountValue;
      const usageStale = usage.phase === 'error' && usageValue;
      const balanceReady = Boolean(balance && balance.status === 'ready');
      const lastReadyBalance = lastBalance && lastBalance.balance && lastBalance.balance.status === 'ready'
        ? lastBalance.balance
        : null;
      const displayBalance = !signedOut
        ? (balanceReady ? balance : lastReadyBalance)
        : null;
      const usingLastBalance = Boolean(displayBalance) && !balanceReady && !signedOut;
      const accountSuccessAt = signedOut
        ? 0
        : (balanceReady
            ? (accountValue && accountValue.checkedAt) || 0
            : (lastReadyBalance && lastBalance && lastBalance.checkedAt) || 0);
      let balanceContent;
      if (!accountValue && (account.phase === 'loading' || account.phase === 'idle')) {
        balanceContent = h('div', { className: 'wb-usage-status' }, T('wb.balanceLoading'));
      } else if (!accountValue && accountError) {
        balanceContent = h('div', { className: 'wb-usage-error', role: 'alert' }, accountError);
      } else if (signedOut) {
        balanceContent = h(React.Fragment, null,
          h('div', { className: 'wb-usage-balance-value' }, T('wb.balanceSignedOut')),
          h('div', { className: 'wb-usage-status' }, T('wb.balanceSignedOutHint')),
        );
      } else if (displayBalance) {
        const recharge = Array.isArray(displayBalance.value) ? displayBalance.value : [];
        const bonus = Array.isArray(displayBalance.bonusWallets) ? displayBalance.bonusWallets : [];
        balanceContent = h(React.Fragment, null,
          walletGroup(T('wb.balanceRecharge'), recharge, 'recharge'),
          walletGroup(T('wb.balanceBonus'), bonus, 'bonus'),
          recharge.length === 0 && bonus.length === 0
            ? h('div', { className: 'wb-usage-status' }, T('wb.balanceNoBalance'))
            : null,
        );
      } else if (balance && balance.status === 'failed') {
        balanceContent = h('div', { className: 'wb-usage-error', role: 'alert' }, T('wb.balanceQueryFailed'));
      } else if (accountValue) {
        balanceContent = h('div', { className: 'wb-usage-status' }, T('wb.balanceNoBalance'));
      } else {
        balanceContent = h('div', { className: 'wb-usage-status' }, T('wb.balanceLoading'));
      }
      if (accountValue && accountTransportError) {
        balanceContent = h(React.Fragment, null,
          balanceContent,
          h('div', { className: 'wb-usage-error', role: 'alert' }, accountTransportError),
        );
      }
      if (usingLastBalance && accountError && !accountTransportError) {
        balanceContent = h(React.Fragment, null,
          balanceContent,
          h('div', { className: 'wb-usage-error', role: 'alert' }, accountError),
        );
      }
      if (accountValue && account.phase === 'refreshing') {
        balanceContent = h(React.Fragment, null,
          balanceContent,
          h('div', { className: 'wb-usage-status' }, T('wb.balanceLoading')),
        );
      }
      if (accountStale) {
        balanceContent = h(React.Fragment, null,
          balanceContent,
          h('div', { className: 'wb-usage-hint' }, T('wb.balanceStale')),
        );
      }
      let totalContent;
      if (!usageValue && (usage.phase === 'loading' || usage.phase === 'idle')) {
        totalContent = h('div', { className: 'wb-usage-status' }, T('wb.balanceLoading'));
      } else if (!usageValue && usageError) {
        totalContent = h('div', { className: 'wb-usage-error', role: 'alert' }, usageError);
      } else if (total) {
        const metrics = [
          {
            key: 'today',
            label: T('wb.balanceToday'),
            value: totalHasData ? formatUsageTokens(total.today.totalTokens) : T('wb.balanceNoData'),
          },
          {
            key: 'month',
            label: T('wb.balanceMonth'),
            value: totalHasData ? formatUsageTokens(total.month.totalTokens) : T('wb.balanceNoData'),
          },
          {
            key: 'cache',
            label: T('wb.balanceCacheHit'),
            value: totalHasData ? formatUsageRate(total.cacheRate) : T('wb.balanceNoData'),
          },
        ];
        totalContent = h('div', { className: 'wb-usage-metrics' },
          metrics.map((metric) => h('div', { key: metric.key },
            h('div', { className: 'wb-usage-metric-label' }, metric.label),
            h('div', { className: 'wb-usage-metric-value' }, metric.value),
          )),
        );
      } else {
        totalContent = h('div', { className: 'wb-usage-status' }, T('wb.balanceUsageFailed'));
      }
      if (usageValue && usage.phase === 'refreshing') {
        totalContent = h(React.Fragment, null,
          totalContent,
          h('div', { className: 'wb-usage-status' }, T('wb.balanceLoading')),
        );
      }
      if (usageValue && usageError) {
        totalContent = h(React.Fragment, null,
          totalContent,
          h('div', { className: 'wb-usage-error', role: 'alert' }, usageError),
        );
      }
      if (usageStale) {
        totalContent = h(React.Fragment, null,
          totalContent,
          h('div', { className: 'wb-usage-hint' }, T('wb.balanceStale')),
        );
      }
      const rows = ZONES.map((zone) => {
        const result = usageZones.find((entry) => entry && entry.id === zone.id) || null;
        const hasData = Boolean(result && result.usageEvents > 0);
        const cacheTitle = result
          ? formatUsageTokens(result.month.cacheReadTokens) + ' / '
            + formatUsageTokens(result.month.inputTokens + result.month.cacheReadTokens + result.month.cacheWriteTokens)
          : '';
        let todayText = '—';
        let monthText = '—';
        let cacheText = '—';
        let lastText = '—';
        if (!usageValue) {
          if (usage.phase === 'loading' || usage.phase === 'idle') {
            todayText = T('wb.balanceLoading');
            monthText = T('wb.balanceLoading');
            cacheText = T('wb.balanceLoading');
          }
        } else if (hasData) {
          todayText = formatUsageTokens(result.today.totalTokens);
          monthText = formatUsageTokens(result.month.totalTokens);
          cacheText = formatUsageRate(result.cacheRate);
          lastText = formatUsageTime(result.lastAt);
        } else {
          todayText = T('wb.balanceNoData');
          monthText = T('wb.balanceNoData');
          cacheText = T('wb.balanceNoData');
        }
        const rowTitle = result
          ? T('wb.balanceUsageSessions', { count: result.sessionCount })
            + ' · ' + T('wb.balanceUsageEvents', { count: result.usageEvents })
          : '';
        return h('div', {
          key: zone.id,
          className: 'wb-usage-subject-row wb-usage-subject-grid',
          style: { '--wb-zone-color': zone.color },
        },
          h('span', { className: 'wb-usage-subject-name', title: rowTitle || undefined },
            h('span', { className: 'wb-usage-subject-dot', 'aria-hidden': true }),
            T(zone.nameKey),
          ),
          h('span', { className: 'wb-usage-subject-value' }, todayText),
          h('span', { className: 'wb-usage-subject-value' }, monthText),
          h('span', { className: 'wb-usage-subject-value', title: cacheTitle || undefined }, cacheText),
          h('span', { className: 'wb-usage-subject-value' }, lastText),
        );
      });
      return h('section', {
        className: 'wb-usage-card',
        'aria-label': T('wb.balanceUsage'),
        'aria-busy': loading,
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
              disabled: loading,
              title: T('wb.balanceRefresh'),
              'aria-label': T('wb.balanceRefresh'),
              onClick: () => refresh(),
            }, '↻'),
            usageUrl
              ? h('a', {
                  className: 'wb-usage-link',
                  href: usageUrl,
                  target: '_blank',
                  rel: 'noreferrer noopener',
                  title: T('wb.balanceOfficialUsageTitle'),
                }, T('wb.balanceOfficialUsage') + ' ↗')
              : null,
          ),
        ),
        h('div', { className: 'wb-usage-top' },
          h('div', { className: 'wb-usage-panel wb-usage-balance' },
            h('div', { className: 'wb-usage-label' }, T('wb.balanceShared')),
            balanceContent,
            accountSuccessAt
              ? h('div', { className: 'wb-usage-hint' },
                  T('wb.balanceLastSuccess') + ' ' + formatUsageTime(accountSuccessAt))
              : null,
          ),
          h('div', { className: 'wb-usage-panel' },
            h('div', { className: 'wb-usage-total-head' }, T('wb.balanceTotal')),
            totalContent,
            usageValue && usageValue.generatedAt
              ? h('div', { className: 'wb-usage-hint' },
                  T('wb.balanceLastSuccess') + ' ' + formatUsageTime(usageValue.generatedAt))
              : null,
            usageValue && usageValue.readErrors > 0
              ? h('div', { className: 'wb-usage-error', role: 'alert' },
                  T('wb.balanceUsagePartial', { count: usageValue.readErrors }))
              : null,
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
          rows,
        ),
        h('div', { className: 'wb-usage-note' }, T('wb.balanceUsageNote')),
      );
    }

    function DispatcherPage({ snap, workerMeta }) {
      const sessionList = useSessionList();
      const activeZone = zoneById(snap.activeDispatcherZone) || ZONES[0];
      const activeZoneName = T(activeZone.nameKey);
      const openProject = () => setState({ dialog: { type: 'project', origin: 'dispatcher' } });
      const openEditPicker = () => setState({ dialog: { type: 'long-picker' } });
      const openUpgrade = () => setState({ dialog: { type: 'upgrade-worker' } });
      const openShort = () => setState({ dialog: { type: 'short' } });
      const shortTasks = snap.shortTasks.slice().reverse();
      const selectZone = (zoneId) => {
        if (zoneId !== 'mac') {
          setState({ dialog: { type: 'bind', zone: zoneId } });
          return;
        }
        setState({ activeDispatcherZone: 'mac', chatPage: 'dispatcher' });
        if (!getCurrent().dispatchers.mac) {
          void ensureMacDispatcher();
        }
      };
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: T('wb.dispatcher'),
          desc: T('wb.dispatcherDesc'),
          tag: T('wb.slice3'),
          actions: h(React.Fragment, null,
            h('button', {
              type: 'button',
              className: 'wb-button',
              onClick: openEditPicker,
            }, T('wb.editLongTask')),
            h('button', {
              type: 'button',
              className: 'wb-button',
              onClick: openUpgrade,
            }, T('wb.upgradeWorker')),
            h('button', {
              type: 'button',
              className: 'wb-button wb-button-primary',
              onClick: openProject,
            }, '＋ ' + T('wb.addProject')),
          ),
        }),
        h('p', { className: 'wb-zone-note' }, T('wb.zoneBoardHint')),
        h('div', { className: 'wb-section-head' },
          h('h2', null, T('wb.zoneBoard')),
          h('button', {
            type: 'button',
            className: 'wb-button',
            onClick: () => setState({ page: 'control-room', chatPage: 'control-room' }),
          }, T('wb.back')),
        ),
        h(ZoneBoard, {
          activeZoneId: snap.activeDispatcherZone,
          dispatchers: snap.dispatchers,
          dispatcherError: snap.dispatcherError,
          onSelect: selectZone,
        }),
        snap.dispatcherError
          ? h('div', { className: 'wb-dispatcher-error', role: 'alert' },
              h('span', null, T('wb.dispatcherError', { message: snap.dispatcherError })),
              h('button', {
                type: 'button',
                className: 'wb-button',
                onClick: () => { void retryMacDispatcher(); },
              }, T('wb.dispatcherRetry')),
            )
          : null,
        h('p', { className: 'wb-zone-note' }, T('wb.zoneActiveHint', { zone: activeZoneName })),
        h(BalanceUsageCard),
        h('section', { className: 'wb-queue' },
          h('div', { className: 'wb-queue-head' },
            h('h2', null, T('wb.shortTaskList')),
            h('div', { className: 'wb-queue-head-actions' },
              h('span', { className: 'wb-chip' }, String(snap.shortTasks.length)),
              h('button', {
                type: 'button',
                className: 'wb-button wb-button-primary',
                onClick: openShort,
              }, '＋ ' + T('wb.addShortTask')),
            ),
          ),
          snap.shortTaskSyncError
            ? h('div', { className: 'wb-short-sync-error', role: 'alert' },
                T('wb.shortSyncArchiveFailed', {
                  name: snap.shortTaskSyncError.name,
                  message: snap.shortTaskSyncError.message || '',
                }),
              )
            : null,
          snap.shortTasks.length === 0
            ? h('div', { className: 'wb-queue-empty' },
                h('div', { className: 'wb-queue-empty-title' }, T('wb.noShort')),
                h('div', { className: 'wb-queue-empty-hint' }, T('wb.queueEmptyHint')),
              )
            : h(ShortTaskList, {
                tasks: shortTasks,
                sessionList,
                workerMeta,
                activeChatId: snap.chatPage,
                onRemove: (taskId) => setState({ dialog: { type: 'short-remove', taskId } }),
              }),
        ),
        h('div', { className: 'wb-footer-note' }, T('wb.dispatcherBody')),
      );
    }

    const CLIP_UI_ID = 'clip-workbench'
    const CONTROL_MAINTENANCE_UI_ID = 'control-maintenance'
    const WORKBENCH_BACKUP_UI_ID = 'workbench-backup'
    const MAINTENANCE_ZONE_IDS = ['mac', 'windows', 'cloud']
    const CLIP_PANEL_LIMITS = {
      side: 318,
      top: 452,
      shot: 306,
      minSide: 220,
      minLeft: 480,
      minShot: 200,
      minPreview: 260,
      minTop: 280,
      minTimeline: 180,
      splitterV: 7,
      splitterH: 8,
    }

    function clipPanelLimitsForWidth(width) {
      if (!Number.isFinite(width) || width <= 0 || width >= 707) return CLIP_PANEL_LIMITS;
      return {
        ...CLIP_PANEL_LIMITS,
        minSide: 190,
        minLeft: 357,
        minShot: 150,
        minPreview: 200,
      };
    }
    // Clip panel sizes are persisted through the Host ui_layouts table, keyed
    // by window and project id; browser localStorage is only a synchronous
    // backup. No process-only fallback is kept here.

    function clampClipSize(value, min, max) {
      if (!Number.isFinite(value)) return min;
      return Math.max(min, Math.min(max, value));
    }

    function clipPanelLayout(sizes, measured, limits = CLIP_PANEL_LIMITS) {
      const width = measured && measured.width > 0 ? measured.width : 0;
      const height = measured && measured.height > 0 ? measured.height : 0;
      const desiredSide = Number.isFinite(sizes.side) ? sizes.side : limits.side;
      const sideMax = width > 0
        ? Math.max(limits.minSide, width - limits.minLeft - limits.splitterV)
        : desiredSide;
      const side = clampClipSize(desiredSide, limits.minSide, sideMax);
      const left = width > 0 ? Math.max(0, width - side - limits.splitterV) : 0;
      const desiredShot = Number.isFinite(sizes.shot) ? sizes.shot : limits.shot;
      const shotMax = left > 0
        ? Math.max(limits.minShot, left - limits.minPreview - limits.splitterV)
        : desiredShot;
      const shot = clampClipSize(desiredShot, limits.minShot, shotMax);
      const desiredTop = Number.isFinite(sizes.top) ? sizes.top : limits.top;
      const topMax = height > 0
        ? Math.max(limits.minTop, height - limits.minTimeline - limits.splitterH)
        : desiredTop;
      const top = clampClipSize(desiredTop, limits.minTop, topMax);
      return { side, shot, top, left, sideMax, shotMax, topMax };
    }

    function useElementSize(ref) {
      const [size, setSize] = React.useState({ width: 0, height: 0 });
      React.useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const measure = () => {
          const rect = node.getBoundingClientRect();
          setSize((previous) => {
            const next = { width: Math.round(rect.width), height: Math.round(rect.height) };
            return previous.width === next.width && previous.height === next.height ? previous : next;
          });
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
      }, [ref]);
      return size;
    }

    function formatClipTime(seconds) {
      if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
      const total = Math.floor(seconds);
      return String(Math.floor(total / 60)).padStart(2, '0')
        + ':' + String(total % 60).padStart(2, '0');
    }

    function formatClipBytes(size) {
      const value = Number(size);
      if (!Number.isFinite(value) || value <= 0) return '0 B';
      if (value < 1024) return value + ' B';
      if (value < 1024 * 1024) return (value / 1024).toFixed(1) + ' KB';
      if (value < 1024 * 1024 * 1024) return (value / 1024 / 1024).toFixed(1) + ' MB';
      return (value / 1024 / 1024 / 1024).toFixed(2) + ' GB';
    }

    function formatPlanSeconds(value) {
      const number = Number(value);
      return Number.isFinite(number) ? number.toFixed(2) + 's' : '—';
    }

    function formatPlanNumber(value) {
      const number = Number(value);
      if (!Number.isFinite(number)) return '—';
      return Number.isInteger(number) ? String(number) : number.toFixed(2);
    }

    const CLIP_MV_UPLOAD_ROUTE = '/workbench-clip-upload';
    const CLIP_MV_AUDIO_EXTENSIONS = new Set(['.wav', '.mp3', '.m4a', '.flac', '.ogg', '.aac']);
    const CLIP_MV_LYRICS_EXTENSIONS = new Set(['.txt', '.md', '.lrc']);
    const CLIP_MV_VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.m4v', '.webm']);
    const CLIP_MV_MAX_BYTES = {
      audio: 512 * 1024 * 1024,
      lyrics: 5 * 1024 * 1024,
      video: 2 * 1024 * 1024 * 1024,
    };

    function mvFileExtension(name) {
      const value = String(name || '').toLowerCase();
      const index = value.lastIndexOf('.');
      return index >= 0 ? value.slice(index) : '';
    }

    function mvFileError(kind, file) {
      if (!file) return T('wb.mvNoAudio');
      const extensions = kind === 'audio'
        ? CLIP_MV_AUDIO_EXTENSIONS
        : (kind === 'lyrics' ? CLIP_MV_LYRICS_EXTENSIONS : CLIP_MV_VIDEO_EXTENSIONS);
      if (!extensions.has(mvFileExtension(file.name)) || file.size > CLIP_MV_MAX_BYTES[kind]) {
        return T('wb.mvFileError');
      }
      return '';
    }

    function mvUploadFile({ project, draftId, kind, name, file, onProgress }) {
      return new Promise((resolve, reject) => {
        if (typeof XMLHttpRequest === 'undefined') {
          reject(new Error('XMLHttpRequest unavailable'));
          return;
        }
        const url = new URL(CLIP_MV_UPLOAD_ROUTE, window.location.origin);
        url.searchParams.set('project', project);
        url.searchParams.set('draftId', draftId);
        url.searchParams.set('kind', kind);
        url.searchParams.set('name', name);
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url.pathname + url.search, true);
        xhr.setRequestHeader('content-type', file.type || 'application/octet-stream');
        xhr.upload.onprogress = (event) => {
          if (onProgress && event.lengthComputable && event.total > 0) {
            onProgress(Math.max(0, Math.min(1, event.loaded / event.total)));
          }
        };
        xhr.onload = () => {
          let data = null;
          try {
            data = JSON.parse(xhr.responseText || '{}');
          } catch (error) {
            data = null;
          }
          if (xhr.status >= 200 && xhr.status < 300 && data && data.ok) {
            resolve(data.value);
          } else {
            const message = data && data.error && data.error.message
              ? data.error.message
              : ('HTTP ' + xhr.status);
            reject(new Error(message));
          }
        };
        xhr.onerror = () => reject(new Error('upload network error'));
        xhr.onabort = () => reject(new Error('upload aborted'));
        xhr.send(file);
      });
    }

    function mvStageKey(stage) {
      if (stage === 'analyzing') return 'wb.mvAnalyzing';
      if (stage === 'waiting-videos') return 'wb.mvWaitingVideos';
      if (stage === 'waiting-confirm') return 'wb.mvWaitingConfirm';
      if (stage === 'editing') return 'wb.mvEditing';
      if (stage === 'preview-ready') return 'wb.mvPreviewReady';
      if (stage === 'exporting') return 'wb.mvExporting';
      if (stage === 'done') return 'wb.mvDone';
      if (stage === 'error') return 'wb.mvError';
      if (stage === 'existing') return 'wb.mvExisting';
      return 'wb.mvWaitingUpload';
    }

    function mvPromptSegments(plan) {
      if (!plan || !Array.isArray(plan.segments)) return [];
      return plan.segments.map((segment, index) => ({
        index: segment.index != null ? segment.index : index,
        outStart: segment.outStart != null ? segment.outStart : segment.start,
        outEnd: segment.outEnd != null ? segment.outEnd : segment.end,
        lyrics: segment.lyrics != null ? segment.lyrics : (segment.lyric != null ? segment.lyric : segment.text),
        visual: segment.visual != null ? segment.visual : segment.description,
        prompt: segment.prompt,
        negativePrompt: segment.negativePrompt,
      }));
    }

    function mvPromptText(plan, segments, single) {
      const lines = [];
      if (!single) {
        if (plan && plan.title) lines.push('标题: ' + plan.title);
        if (plan && plan.style) lines.push('风格: ' + plan.style);
        if (lines.length) lines.push('');
      }
      for (const segment of segments) {
        lines.push('[段落 ' + (Number(segment.index) + 1) + '] ' + formatPlanSeconds(segment.outStart) + '–' + formatPlanSeconds(segment.outEnd));
        if (segment.lyrics) lines.push('歌词: ' + String(segment.lyrics));
        if (segment.visual) lines.push('画面: ' + String(segment.visual));
        if (segment.prompt) lines.push('Prompt: ' + String(segment.prompt));
        if (segment.negativePrompt) lines.push('Negative prompt: ' + String(segment.negativePrompt));
        lines.push('');
      }
      return lines.join('\n').trim();
    }

    function mvPromptV2(plan) {
      const keywords = plan && Array.isArray(plan.keywords)
        ? plan.keywords.map((keyword) => String(keyword)).filter(Boolean)
        : [];
      const prompt = plan && typeof plan.prompt === 'string' ? plan.prompt.trim() : '';
      const promptEn = plan && typeof plan.promptEn === 'string' ? plan.promptEn.trim() : '';
      const title = plan && plan.title ? String(plan.title) : '';
      return { keywords, prompt, promptEn, title };
    }

    function mvPromptV2Text(plan) {
      const value = mvPromptV2(plan);
      const lines = [];
      if (value.title) lines.push(T('wb.mvPromptTitle') + ': ' + value.title);
      if (value.keywords.length) lines.push(T('wb.mvKeywords') + ': ' + value.keywords.join('、'));
      if (value.prompt) lines.push(T('wb.mvShortPrompt') + ': ' + value.prompt);
      if (value.promptEn) lines.push(T('wb.mvPromptEn') + ': ' + value.promptEn);
      return lines.join('\n').trim();
    }

    function mvCopyText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text);
      }
      return Promise.reject(new Error('clipboard unavailable'));
    }

    function mvDownloadText(filename, text) {
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function MvDrop({ label, accept, multiple, files, onFiles, disabled, progress, status }) {
      const inputRef = React.useRef(null);
      const handle = (list) => {
        if (disabled) return;
        if (typeof onFiles === 'function') onFiles(Array.from(list || []));
      };
      return h('div', {
        className: 'mv-drop' + (disabled ? ' is-disabled' : ''),
        onDragOver: (event) => { if (!disabled) event.preventDefault(); },
        onDrop: (event) => {
          if (disabled) return;
          event.preventDefault();
          handle(event.dataTransfer && event.dataTransfer.files);
        },
      },
        h('div', { className: 'mv-drop-label' }, label),
        h('button', {
          type: 'button',
          className: 'wb-button mv-drop-button',
          disabled: Boolean(disabled),
          onClick: () => { if (inputRef.current) inputRef.current.click(); },
        }, T('wb.mvDrop')),
        h('input', {
          ref: inputRef,
          type: 'file',
          accept,
          multiple: Boolean(multiple),
          className: 'mv-file-input',
          disabled: Boolean(disabled),
          onChange: (event) => {
            if (event.target) handle(event.target.files);
            if (event.target) event.target.value = '';
          },
        }),
        files && files.length > 0
          ? h('div', { className: 'mv-drop-files' }, files.map((file) => file.name).join(' · '))
          : null,
        status
          ? h('div', { className: 'mv-drop-status' }, status)
          : null,
        typeof progress === 'number'
          ? h('div', { className: 'mv-drop-progress' },
              h('div', {
                className: 'mv-drop-progress-bar',
                style: { width: Math.round(Math.max(0, Math.min(1, progress)) * 100) + '%' },
              }),
            )
          : null,
      );
    }

    function MvInlineCreate({ onCreated }) {
      const [title, setTitle] = React.useState('');
      const [targetMode, setTargetMode] = React.useState('full');
      const [startSec, setStartSec] = React.useState('0');
      const [endSec, setEndSec] = React.useState('');
      const [audioFile, setAudioFile] = React.useState(null);
      const [lyricsFile, setLyricsFile] = React.useState(null);
      const [audioProgress, setAudioProgress] = React.useState(0);
      const [lyricsProgress, setLyricsProgress] = React.useState(0);
      const [phase, setPhase] = React.useState('idle');
      const [error, setError] = React.useState('');
      const [created, setCreated] = React.useState(null);
      const [recentProject, setRecentProject] = React.useState('');
      const autoKeyRef = React.useRef('');
      const busy = phase === 'creating' || phase === 'uploading';
      const submit = async () => {
        if (busy) return;
        if (!audioFile) {
          setError(T('wb.mvNoAudio'));
          return;
        }
        if (!lyricsFile) {
          setError(T('wb.mvNoLyrics'));
          return;
        }
        const audioError = mvFileError('audio', audioFile);
        if (audioError) { setError(audioError); return; }
        const lyricsError = mvFileError('lyrics', lyricsFile);
        if (lyricsError) { setError(lyricsError); return; }
        let target;
        if (targetMode === 'full') target = { mode: 'full', startSec: 0, endSec: null };
        else if (targetMode === '60s') target = { mode: '60s', startSec: 0, endSec: null };
        else target = { mode: 'trim', startSec: Number(startSec), endSec: Number(endSec) };
        setError('');
        try {
          let draft = created;
          if (!draft) {
            setPhase('creating');
            const result = await hostRpc('clip/mv/create', {
              title: title.trim(),
              audioName: audioFile.name,
              lyricsName: lyricsFile.name,
              target,
            });
            if (!result || !result.ok) {
              throw new Error(result && result.error && result.error.message
                ? result.error.message
                : 'MV create failed');
            }
            draft = result.value;
            setCreated(draft);
            if (typeof onCreated === 'function') onCreated(draft.project);
          }
          setPhase('uploading');
          setAudioProgress(0);
          setLyricsProgress(0);
          const audioName = String(draft.request.audio || '').split('/').pop();
          await mvUploadFile({
            project: draft.project,
            draftId: draft.draftId,
            kind: 'audio',
            name: audioName,
            file: audioFile,
            onProgress: setAudioProgress,
          });
          const lyricsName = String(draft.request.lyrics || '').split('/').pop();
          await mvUploadFile({
            project: draft.project,
            draftId: draft.draftId,
            kind: 'lyrics',
            name: lyricsName,
            file: lyricsFile,
            onProgress: setLyricsProgress,
          });
          setRecentProject(draft.project);
          autoKeyRef.current = '';
          setAudioFile(null);
          setLyricsFile(null);
          setTitle('');
          setTargetMode('full');
          setStartSec('0');
          setEndSec('');
          setPhase('idle');
          setCreated(null);
          setError('');
          setAudioProgress(0);
          setLyricsProgress(0);
        } catch (caught) {
          setPhase('error');
          setError(errorMessage(caught));
        }
      };
      React.useEffect(() => {
        if (phase !== 'idle' || !audioFile || !lyricsFile) return;
        const key = [audioFile.name, audioFile.size, lyricsFile.name, lyricsFile.size].join('|');
        if (autoKeyRef.current === key) return;
        autoKeyRef.current = key;
        void submit();
      }, [audioFile, lyricsFile, phase]);
      const slotStatus = (file, otherFile, otherWaitKey) => {
        if (!file) return T('wb.mvSlotEmpty');
        if (phase === 'error') return T('wb.mvUploadFailed');
        if (phase === 'creating') return T('wb.mvCreating');
        if (phase === 'uploading') return T('wb.mvUploading');
        if (!otherFile) return T(otherWaitKey);
        return T('wb.mvReadyForPrompt');
      };
      const audioStatus = !audioFile
        ? (lyricsFile ? T('wb.mvWaitAudio') : T('wb.mvSlotEmpty'))
        : slotStatus(audioFile, lyricsFile, 'wb.mvWaitLyrics');
      const lyricsStatus = !lyricsFile
        ? (audioFile ? T('wb.mvWaitLyrics') : T('wb.mvSlotEmpty'))
        : slotStatus(lyricsFile, audioFile, 'wb.mvWaitAudio');
      const pickAudio = (files) => {
        const file = files && files[0] ? files[0] : null;
        if (!file) return;
        const problem = mvFileError('audio', file);
        if (problem) { setError(problem); return; }
        autoKeyRef.current = '';
        setCreated(null);
        setPhase('idle');
        setError('');
        setRecentProject('');
        setAudioProgress(0);
        setLyricsProgress(0);
        setAudioFile(file);
      };
      const pickLyrics = (files) => {
        const file = files && files[0] ? files[0] : null;
        if (!file) return;
        const problem = mvFileError('lyrics', file);
        if (problem) { setError(problem); return; }
        autoKeyRef.current = '';
        setCreated(null);
        setPhase('idle');
        setError('');
        setRecentProject('');
        setAudioProgress(0);
        setLyricsProgress(0);
        setLyricsFile(file);
      };
      return h('div', { className: 'mv-inline' },
        h('div', { className: 'mv-inline-head' },
          h('div', { className: 'mv-inline-title' }, T('wb.mvInlineTitle')),
          h('span', { className: 'mv-auto-start' }, T('wb.mvAutoStart')),
        ),
        h('p', { className: 'mv-auto-note' }, T('wb.mvInlineHint')),
        h('div', { className: 'mv-inline-settings' },
          h('label', { className: 'mv-field' },
            h('span', null, T('wb.mvSongTitle')),
            h('input', {
              className: 'wb-input',
              value: title,
              placeholder: T('wb.mvSongPlaceholder'),
              disabled: busy,
              onChange: (event) => setTitle(event.target.value),
            }),
          ),
          h('label', { className: 'mv-field' },
            h('span', null, T('wb.mvTarget')),
            h('select', {
              className: 'wb-select',
              value: targetMode,
              disabled: busy,
              onChange: (event) => setTargetMode(event.target.value),
            },
              h('option', { value: 'full' }, T('wb.mvFull')),
              h('option', { value: '60s' }, T('wb.mv60')),
              h('option', { value: 'trim' }, T('wb.mvTrim')),
            ),
          ),
        ),
        targetMode === 'trim'
          ? h('div', { className: 'mv-trim-row' },
              h('label', { className: 'mv-field' },
                h('span', null, T('wb.mvStart')),
                h('input', {
                  className: 'wb-input',
                  type: 'number',
                  min: 0,
                  value: startSec,
                  disabled: busy,
                  onChange: (event) => setStartSec(event.target.value),
                }),
              ),
              h('label', { className: 'mv-field' },
                h('span', null, T('wb.mvEnd')),
                h('input', {
                  className: 'wb-input',
                  type: 'number',
                  min: 0,
                  value: endSec,
                  disabled: busy,
                  onChange: (event) => setEndSec(event.target.value),
                }),
              ),
            )
          : null,
        h('div', { className: 'mv-upload-grid' },
          h(MvDrop, {
            label: T('wb.mvAudio'),
            accept: '.wav,.mp3,.m4a,.flac,.ogg,.aac,audio/*',
            files: audioFile ? [audioFile] : [],
            disabled: busy,
            status: audioStatus,
            progress: phase === 'uploading' ? audioProgress : undefined,
            onFiles: pickAudio,
          }),
          h(MvDrop, {
            label: T('wb.mvLyrics'),
            accept: '.txt,.md,.lrc,text/plain',
            files: lyricsFile ? [lyricsFile] : [],
            disabled: busy,
            status: lyricsStatus,
            progress: phase === 'uploading' ? lyricsProgress : undefined,
            onFiles: pickLyrics,
          }),
        ),
        h('div', { className: 'mv-aspect' }, '16:9 · 1920×1080 · 24fps'),
        error
          ? h('div', { className: 'wb-usage-error', role: 'alert' }, error)
          : null,
        h('div', { className: 'mv-inline-actions' },
          phase === 'error'
            ? h('button', {
                type: 'button',
                className: 'wb-button',
                disabled: busy,
                onClick: () => { void submit(); },
              }, T('wb.mvRetry'))
            : null,
        ),
        recentProject
          ? h('div', { className: 'mv-inline-recent' }, T('wb.mvRecentProject', { name: recentProject }))
          : null,
      );
    }

    function MvPromptPlan({ plan }) {
      const v2 = mvPromptV2(plan);
      const isV2 = Boolean(plan && (Array.isArray(plan.keywords) || typeof plan.prompt === 'string'));
      const segments = mvPromptSegments(plan);
      const [copied, setCopied] = React.useState('');
      const copy = (text, key) => {
        void mvCopyText(text).then(() => {
          setCopied(key);
          setTimeout(() => setCopied(''), 1500);
        }).catch(() => {});
      };
      const copyAllText = isV2 ? mvPromptV2Text(plan) : mvPromptText(plan, segments, false);
      return h('div', { className: 'mv-prompt' },
        h('div', { className: 'mv-prompt-head' },
          h('div', { className: 'mv-prompt-meta' },
            plan && plan.title ? h('span', { className: 'mv-prompt-title' }, T('wb.mvPromptTitle') + ': ' + plan.title) : null,
            !isV2 && plan && plan.style
              ? h('span', { className: 'mv-prompt-style' }, T('wb.mvPromptStyle') + ': ' + plan.style)
              : null,
          ),
          h('div', { className: 'mv-prompt-actions' },
            h('button', {
              type: 'button',
              className: 'wb-button mv-copy-all',
              onClick: () => copy(copyAllText, 'all'),
            }, copied === 'all' ? T('wb.mvCopied') : T('wb.mvCopyAll')),
            h('button', {
              type: 'button',
              className: 'wb-button',
              onClick: () => mvDownloadText('prompt-plan.txt', copyAllText),
            }, T('wb.mvExportPrompts')),
          ),
        ),
        isV2
          ? [
              v2.keywords.length > 0
                ? h('div', { className: 'mv-prompt-keywords' },
                    h('div', { className: 'mv-prompt-label' }, T('wb.mvKeywords')),
                    h('div', { className: 'mv-keyword-list' },
                      v2.keywords.map((keyword, index) => h('span', {
                        key: 'mv-kw-' + index,
                        className: 'mv-keyword',
                      }, keyword))),
                  )
                : null,
              v2.prompt
                ? h('div', { className: 'mv-prompt-short' },
                    h('div', { className: 'mv-prompt-short-head' },
                      h('div', { className: 'mv-prompt-label' }, T('wb.mvShortPrompt')),
                      h('button', {
                        type: 'button',
                        className: 'wb-button mv-copy-one',
                        onClick: () => copy(v2.prompt, 'prompt'),
                      }, copied === 'prompt' ? T('wb.mvCopied') : T('wb.mvCopy')),
                    ),
                    h('p', { className: 'mv-prompt-text' }, v2.prompt),
                  )
                : null,
              v2.promptEn
                ? h('div', { className: 'mv-prompt-short' },
                    h('div', { className: 'mv-prompt-short-head' },
                      h('div', { className: 'mv-prompt-label' }, T('wb.mvPromptEn')),
                      h('button', {
                        type: 'button',
                        className: 'wb-button mv-copy-one',
                        onClick: () => copy(v2.promptEn, 'promptEn'),
                      }, copied === 'promptEn' ? T('wb.mvCopied') : T('wb.mvCopy')),
                    ),
                    h('p', { className: 'mv-prompt-text is-en' }, v2.promptEn),
                  )
                : null,
            ]
          : h('div', { className: 'mv-segments' }, segments.map((segment) => h('div', {
              key: 'mv-seg-' + segment.index,
              className: 'mv-segment',
            },
              h('div', { className: 'mv-segment-head' },
                h('span', { className: 'mv-segment-index' }, String(Number(segment.index) + 1).padStart(2, '0')),
                h('span', { className: 'mv-segment-time' },
                  formatPlanSeconds(segment.outStart) + '–' + formatPlanSeconds(segment.outEnd)),
                h('button', {
                  type: 'button',
                  className: 'wb-button mv-copy-one',
                  onClick: () => copy(mvPromptText(plan, [segment], true), 'seg-' + segment.index),
                }, copied === 'seg-' + segment.index ? T('wb.mvCopied') : T('wb.mvCopy')),
              ),
              segment.lyrics ? h('div', { className: 'mv-segment-line' },
                h('span', { className: 'mv-segment-label' }, T('wb.mvLyricsField')),
                h('span', null, String(segment.lyrics)),
              ) : null,
              segment.visual ? h('div', { className: 'mv-segment-line' },
                h('span', { className: 'mv-segment-label' }, T('wb.mvVisual')),
                h('span', null, String(segment.visual)),
              ) : null,
              segment.prompt ? h('div', { className: 'mv-segment-line is-prompt' },
                h('span', { className: 'mv-segment-label' }, T('wb.mvPromptField')),
                h('span', null, String(segment.prompt)),
              ) : null,
              segment.negativePrompt ? h('div', { className: 'mv-segment-line' },
                h('span', { className: 'mv-segment-label' }, T('wb.mvNegativePrompt')),
                h('span', null, String(segment.negativePrompt)),
              ) : null,
            ))),
      );
    }

    function MvVideoStack({ files, selectedPath, onSelectFile }) {
      if (!files || files.length === 0) return h('div', { className: 'mv-waiting' }, T('wb.mvNoVideos'));
      return h('div', { className: 'mv-video-stack' },
        files.map((file) => h('button', {
          key: file.path,
          type: 'button',
          className: 'mv-video-card' + (file.path === selectedPath ? ' is-active' : ''),
          title: file.name,
          onClick: () => { if (typeof onSelectFile === 'function') onSelectFile(file); },
        },
          h('span', { className: 'mv-video-thumb' },
            h('span', { className: 'mv-video-thumb-icon', 'aria-hidden': true }, clipMediaIcon(file.kind)),
            h('video', {
              src: file.url,
              muted: true,
              playsInline: true,
              preload: 'metadata',
              tabIndex: -1,
              'aria-hidden': true,
              onLoadedMetadata: (event) => {
                try { event.currentTarget.currentTime = 0.1; } catch (error) { /* first frame is best-effort */ }
              },
            }),
          ),
          h('span', { className: 'mv-video-meta' },
            h('span', { className: 'mv-video-name' }, file.name),
            h('span', { className: 'mv-video-sub' }, T(clipMediaKindKey(file.kind)) + ' · ' + formatClipBytes(file.size)),
            h('span', { className: 'mv-video-state' }, file.path === selectedPath ? T('wb.clipMediaSelected') : T('wb.mvUploaded')),
          ),
        )),
      );
    }

    function MvMaterialPanel({ inventory, currentProject, files, selectedPath, onSelectFile, onProjectCreated }) {
      const mv = inventory && inventory.mv ? inventory.mv : null;
      const isMv = Boolean(mv && mv.kind === 'mv');
      const videos = (files || []).filter((file) => file && file.dir === 'inbox' && file.kind === 'video');
      const promptReady = isMv && mv.promptPlanStatus === 'ready';
      const stageKey = isMv ? mvStageKey(mv.stage) : 'wb.mvWaitingUpload';
      const [videoBusy, setVideoBusy] = React.useState(false);
      const [videoProgress, setVideoProgress] = React.useState(0);
      const [videoError, setVideoError] = React.useState('');
      const [videoRetry, setVideoRetry] = React.useState(null);
      const [confirming, setConfirming] = React.useState(false);
      const [confirmError, setConfirmError] = React.useState('');
      const [exporting, setExporting] = React.useState(false);
      const [exportError, setExportError] = React.useState('');
      const uploadVideos = async (picked) => {
        if (videoBusy || !isMv || !currentProject || !mv.draftId) return;
        const valid = (picked || []).filter((file) => !mvFileError('video', file));
        if (valid.length === 0) {
          if (picked && picked.length > 0) setVideoError(T('wb.mvFileError'));
          return;
        }
        setVideoBusy(true);
        setVideoError('');
        setVideoRetry(null);
        try {
          for (const file of valid) {
            setVideoProgress(0);
            await mvUploadFile({
              project: currentProject.relativePath,
              draftId: mv.draftId,
              kind: 'video',
              name: file.name,
              file,
              onProgress: setVideoProgress,
            });
          }
        } catch (caught) {
          setVideoError(errorMessage(caught));
          setVideoRetry(valid);
        } finally {
          setVideoBusy(false);
          setVideoProgress(0);
        }
      };
      const confirm = async () => {
        if (confirming || !isMv || !currentProject || !mv.canConfirm) return;
        setConfirming(true);
        setConfirmError('');
        try {
          const result = await hostRpc('clip/mv/confirm', {
            project: currentProject.relativePath,
            draftId: mv.draftId,
          });
          if (!result || !result.ok) {
            throw new Error(result && result.error && result.error.message
              ? result.error.message
              : 'MV confirm failed');
          }
        } catch (caught) {
          setConfirmError(errorMessage(caught));
        } finally {
          setConfirming(false);
        }
      };
      const doExport = async () => {
        if (exporting || !isMv || !currentProject || !mv.canExport) return;
        setExporting(true);
        setExportError('');
        try {
          const result = await hostRpc('clip/mv/export', {
            project: currentProject.relativePath,
            draftId: mv.draftId,
          });
          if (!result || !result.ok) {
            throw new Error(result && result.error && result.error.message
              ? result.error.message
              : 'MV export failed');
          }
        } catch (caught) {
          setExportError(errorMessage(caught));
        } finally {
          setExporting(false);
        }
      };
      const triggerError = isMv && mv.pipeline
        ? (mv.pipeline.promptTriggerError || mv.pipeline.editTriggerError || mv.pipeline.exportTriggerError || '')
        : '';
      const promptStatus = isMv ? mv.promptPlanStatus : 'missing';
      const promptWaitText = isMv && mv.stage === 'analyzing'
        ? T('wb.mvAnalyzing')
        : (promptStatus === 'error'
          ? T('wb.mvPromptError') + (mv.promptPlanError ? ': ' + mv.promptPlanError : '')
          : T('wb.mvPromptWait'));
      return h('section', { className: 'cw-card mv-material' },
        h('div', { className: 'cw-card-head' },
          h('div', { className: 'cw-card-title-wrap' },
            h('h3', { className: 'cw-card-title' }, T('wb.clipMaterials')),
            isMv ? h('span', { className: 'cw-chip' }, T(stageKey)) : null,
          ),
          h('span', { className: 'cw-card-sub' }, currentProject ? currentProject.name || '' : ''),
        ),
        h('div', { className: 'mv-material-body' },
          h(MvInlineCreate, { onCreated: onProjectCreated }),
          h('section', { className: 'mv-material-section' },
            h('div', { className: 'mv-material-subhead' },
              h('h4', null, T('wb.mvPromptPlan')),
            ),
            isMv
              ? (promptReady
                  ? h(MvPromptPlan, { plan: mv.promptPlan })
                  : h('div', { className: 'mv-waiting' }, promptWaitText))
              : h('div', { className: 'mv-waiting' }, T('wb.mvExistingOnly')),
          ),
          h('section', { className: 'mv-material-section' },
            h('div', { className: 'mv-material-subhead' },
              h('h4', null, T('wb.mvVideos')),
              h('span', { className: 'cw-card-sub' }, T('wb.mvVideoClickHint')),
            ),
            isMv && mv.error
              ? h('div', { className: 'wb-usage-error', role: 'alert' },
                  T('wb.mvError') + ': ' + (mv.error.message || mv.error.error || JSON.stringify(mv.error)))
              : null,
            triggerError
              ? h('div', { className: 'wb-usage-error', role: 'alert' },
                  T('wb.mvTriggerError') + ': ' + triggerError)
              : null,
            h(MvVideoStack, { files: videos, selectedPath, onSelectFile }),
            isMv && promptReady
              ? h('div', { className: 'mv-video-upload' },
                  h(MvDrop, {
                    label: T('wb.mvUploadVideos'),
                    accept: '.mp4,.mov,.m4v,.webm,video/*',
                    multiple: true,
                    disabled: videoBusy,
                    progress: videoBusy ? videoProgress : undefined,
                    status: videoBusy ? T('wb.mvUploading') : '',
                    onFiles: (picked) => { void uploadVideos(picked); },
                  }),
                  videoError
                    ? h('div', { className: 'wb-usage-error', role: 'alert' }, videoError)
                    : null,
                  videoError && videoRetry
                    ? h('div', { className: 'mv-inline-actions' },
                        h('button', {
                          type: 'button',
                          className: 'wb-button',
                          disabled: videoBusy,
                          onClick: () => { void uploadVideos(videoRetry); },
                        }, T('wb.mvVideoRetry')),
                      )
                    : null,
                  h('div', { className: 'mv-panel-actions' },
                    mv.canConfirm
                      ? null
                      : h('span', { className: 'cw-card-sub' },
                          ['editing', 'preview-ready', 'exporting', 'done'].includes(mv.stage)
                            ? T(stageKey)
                            : T('wb.mvConfirmDisabled')),
                    h('button', {
                      type: 'button',
                      className: 'wb-button wb-button-primary',
                      disabled: !mv.canConfirm || confirming,
                      onClick: () => { void confirm(); },
                    }, confirming ? T('wb.mvConfirming') : T('wb.mvConfirm')),
                  ),
                  confirmError
                    ? h('div', { className: 'wb-usage-error', role: 'alert' }, confirmError)
                    : null,
                )
              : null,
            isMv && mv.preview
              ? h('div', { className: 'mv-export-area' },
                  h('div', { className: 'mv-material-subhead' },
                    h('h4', null, T('wb.mvPreviewReady')),
                    h('span', { className: 'cw-card-sub' }, mv.preview.path || mv.preview.name || ''),
                  ),
                  h('div', { className: 'mv-panel-actions' },
                    mv.canExport
                      ? null
                      : h('span', { className: 'cw-card-sub' },
                          ['exporting', 'done'].includes(mv.stage)
                            ? T(stageKey)
                            : T('wb.mvExportDisabled')),
                    h('button', {
                      type: 'button',
                      className: 'wb-button wb-button-primary',
                      disabled: !mv.canExport || exporting,
                      onClick: () => { void doExport(); },
                    }, exporting ? T('wb.mvExportingAction') : T('wb.mvExportAction')),
                  ),
                  exportError
                    ? h('div', { className: 'wb-usage-error', role: 'alert' }, exportError)
                    : null,
                )
              : null,
          ),
        ),
      );
    }

    function clipMediaKindKey(kind) {
      if (kind === 'video') return 'wb.clipKindVideo';
      if (kind === 'audio') return 'wb.clipKindAudio';
      if (kind === 'image') return 'wb.clipKindImage';
      return 'wb.clipKindFile';
    }

    function clipMediaSourceKey(file) {
      if (!file) return 'wb.clipSourceFile';
      if (file.dir === 'previews') return 'wb.clipSourcePreview';
      if (file.dir === 'output') return 'wb.clipSourceOutput';
      if (file.dir === 'inbox') return 'wb.clipSourceInbox';
      if (file.dir === 'clips') return 'wb.clipSourceClips';
      if (file.dir === 'analysis') return 'wb.clipSourceAnalysis';
      return 'wb.clipSourceFile';
    }

    function clipMediaIcon(kind) {
      if (kind === 'video') return '▣';
      if (kind === 'audio') return '♫';
      if (kind === 'image') return '◈';
      return '▤';
    }

    function clipMainStatusChip(status, phase) {
      if (status) {
        if (status.phase === 'running') return { key: 'wb.clipMainStatusRunning', className: 'cw-chip cw-chip-warn' };
        if (status.phase === 'idle') return { key: 'wb.clipMainStatusIdle', className: 'cw-chip cw-chip-ok' };
        if (status.phase === 'archived') return { key: 'wb.clipMainStatusArchived', className: 'cw-chip' };
        return { key: 'wb.clipMainStatusUnavailable', className: 'cw-chip' };
      }
      if (phase === 'loading') return { key: 'wb.clipMainStatusLoading', className: 'cw-chip' };
      return { key: 'wb.clipMainStatusUnavailable', className: 'cw-chip' };
    }

    function useClipInventory(projectOverride) {
      const [state, setState] = React.useState({ phase: 'loading', value: null, error: '' });
      const [tick, setTick] = React.useState(0);
      React.useEffect(() => {
        let cancelled = false;
        const load = async () => {
          if (!hostConnection()) {
            if (!cancelled) {
              setState((previous) => ({
                phase: 'error',
                value: previous.value,
                error: 'host connection unavailable',
              }));
            }
            return;
          }
          if (document.visibilityState === 'hidden') return;
          if (!cancelled) {
            setState((previous) => (previous.value
              ? previous
              : { phase: 'loading', value: previous.value, error: '' }));
          }
          try {
            const result = await hostRpc('clip/inventory', projectOverride ? { project: projectOverride } : {});
            if (!result || !result.ok) {
              const message = result && result.error && result.error.message
                ? result.error.message
                : 'clip inventory failed';
              throw new Error(message);
            }
            if (!cancelled) {
              setState({ phase: 'ready', value: result.value, error: '' });
            }
          } catch (error) {
            if (!cancelled) {
              setState((previous) => ({
                phase: previous.value ? 'ready' : 'error',
                value: previous.value,
                error: errorMessage(error),
              }));
            }
          }
        };
        void load();
        const timer = window.setInterval(() => {
          if (document.visibilityState !== 'hidden') void load();
        }, 5000);
        const onFocus = () => { void load(); };
        const onVisibility = () => {
          if (document.visibilityState === 'visible') void load();
        };
        window.addEventListener('focus', onFocus);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
          cancelled = true;
          window.clearInterval(timer);
          window.removeEventListener('focus', onFocus);
          document.removeEventListener('visibilitychange', onVisibility);
        };
      }, [tick, projectOverride]);
      const reload = React.useCallback(() => setTick((value) => value + 1), []);
      return { ...state, reload };
    }

    function ClipPreviewPlayer({ media, bpm, onMetadata, onTime, seekRequest }) {
      const videoRef = React.useRef(null);
      const [playing, setPlaying] = React.useState(false);
      const [currentTime, setCurrentTime] = React.useState(0);
      const [duration, setDuration] = React.useState(0);
      const [failed, setFailed] = React.useState(false);
      const mediaUrl = media && typeof media.url === 'string' ? media.url : '';
      const kind = media && media.kind ? media.kind : '';
      React.useEffect(() => {
        setPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setFailed(false);
        if (onTime) onTime(0);
      }, [mediaUrl, kind]);
      React.useEffect(() => {
        if (!seekRequest || !Number.isFinite(Number(seekRequest.time))) return undefined;
        const video = videoRef.current;
        if (!video) return undefined;
        const time = Math.max(0, Number(seekRequest.time));
        const apply = () => {
          try {
            video.currentTime = time;
            setCurrentTime(time);
            if (onTime) onTime(time);
          } catch (error) {
            // The browser may reject a seek before metadata is available.
          }
        };
        if (video.readyState >= 1) {
          apply();
          return undefined;
        }
        const onLoaded = () => {
          apply();
          video.removeEventListener('loadedmetadata', onLoaded);
        };
        video.addEventListener('loadedmetadata', onLoaded);
        return () => video.removeEventListener('loadedmetadata', onLoaded);
      }, [seekRequest && seekRequest.id, mediaUrl]);
      const hasVideo = kind === 'video' && Boolean(mediaUrl) && !failed;
      const hasAudio = kind === 'audio' && Boolean(mediaUrl) && !failed;
      const hasImage = kind === 'image' && Boolean(mediaUrl) && !failed;
      const toggle = () => {
        const video = videoRef.current;
        if (!video || !hasVideo) return;
        if (video.paused) {
          const attempt = video.play();
          if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setFailed(true));
        } else {
          video.pause();
        }
      };
      const seek = (event) => {
        const video = videoRef.current;
        if (!video || !hasVideo) return;
        const next = Number(event.target.value);
        if (Number.isFinite(next)) {
          video.currentTime = next;
          setCurrentTime(next);
          if (onTime) onTime(next);
        }
      };
      const reportVideo = (video) => {
        const nextDuration = Number.isFinite(video.duration) ? video.duration : 0;
        setDuration(nextDuration);
        if (onMetadata) {
          onMetadata({
            kind: 'video',
            duration: nextDuration,
            width: video.videoWidth || 0,
            height: video.videoHeight || 0,
          });
        }
      };
      const reportAudio = (audio) => {
        const nextDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
        setDuration(nextDuration);
        if (onMetadata) {
          onMetadata({ kind: 'audio', duration: nextDuration, width: 0, height: 0 });
        }
      };
      const reportImage = (image) => {
        if (onMetadata) {
          onMetadata({
            kind: 'image',
            duration: 0,
            width: image.naturalWidth || 0,
            height: image.naturalHeight || 0,
          });
        }
      };
      const bpmLabel = Number.isFinite(bpm) && bpm > 0 ? String(bpm) + ' BPM' : T('wb.clipBpmPlaceholder');
      const sourceLabel = media ? T(clipMediaSourceKey(media)) : T('wb.clipPreviewEmpty');
      const kindLabel = media ? T(clipMediaKindKey(media.kind)) : T('wb.clipPreview');
      const showEmpty = !hasVideo && !hasAudio && !hasImage;
      const emptyTitle = failed
        ? T('wb.clipPreviewFailed')
        : (media ? T('wb.clipNoPreview') : T('wb.clipPreviewEmpty'));
      const emptyText = failed ? T('wb.clipPreviewFailedText') : T('wb.clipPreviewEmptyText');
      const videoNode = hasVideo ? h('video', {
        ref: videoRef,
        src: mediaUrl,
        playsInline: true,
        preload: 'metadata',
        'aria-label': T('wb.clipPlayer'),
        onClick: toggle,
        onPlay: () => setPlaying(true),
        onPause: () => setPlaying(false),
        onEnded: () => setPlaying(false),
        onTimeUpdate: (event) => {
          const time = event.currentTarget.currentTime || 0;
          setCurrentTime(time);
          if (onTime) onTime(time);
        },
        onLoadedMetadata: (event) => reportVideo(event.currentTarget),
        onError: () => setFailed(true),
      }) : null;
      const audioNode = hasAudio ? h('div', { className: 'cw-audio-stage' },
        h('div', { className: 'cw-audio-icon', 'aria-hidden': true }, '♫'),
        h('div', { className: 'cw-audio-name' }, media.name),
        h('audio', {
          className: 'cw-audio-controls',
          src: mediaUrl,
          controls: true,
          preload: 'metadata',
          'aria-label': T('wb.clipPlayer'),
          onLoadedMetadata: (event) => reportAudio(event.currentTarget),
          onError: () => setFailed(true),
        }),
      ) : null;
      const imageNode = hasImage ? h('img', {
        className: 'cw-image',
        src: mediaUrl,
        alt: media.name,
        onLoad: (event) => reportImage(event.currentTarget),
        onError: () => setFailed(true),
      }) : null;
      const controlsNode = kind === 'video' ? h('div', { className: 'cw-preview-controls' },
        h('button', {
          type: 'button',
          className: 'cw-play-btn',
          disabled: !hasVideo,
          'aria-label': T(playing ? 'wb.clipPause' : 'wb.clipPlay'),
          title: hasVideo ? T(playing ? 'wb.clipPause' : 'wb.clipPlay') : T('wb.clipPreviewHint'),
          onClick: toggle,
        }, playing ? '❚❚' : '▶'),
        h('span', { className: 'cw-time' },
          formatClipTime(currentTime) + ' / ' + formatClipTime(duration)),
        h('input', {
          type: 'range',
          className: 'cw-range',
          min: 0,
          max: duration > 0 ? duration : 0,
          step: 0.01,
          value: Math.min(currentTime, duration || 0),
          disabled: !hasVideo || duration <= 0,
          'aria-label': T('wb.clipPreview'),
          onChange: seek,
        }),
      ) : null;
      const rulerNode = kind === 'video' || kind === 'audio' ? h('div', { className: 'cw-preview-ruler' },
        h('div', { className: 'cw-ruler-track', 'aria-hidden': true },
          Array.from({ length: 25 }, (_, index) => h('span', {
            key: index,
            className: 'cw-ruler-tick' + (index % 4 === 0 ? ' is-major' : ''),
            style: { left: (index / 24 * 100) + '%' },
          })),
        ),
        h('span', { className: 'cw-ruler-label' }, bpmLabel),
      ) : null;
      return h(React.Fragment, null,
        h('div', { className: 'cw-preview-stage' },
          videoNode,
          audioNode,
          imageNode,
          h('div', { className: 'cw-stage-shadow', 'aria-hidden': true }),
          h('div', { className: 'cw-stage-top' },
            h('span', { className: 'cw-stage-chip' }, kindLabel),
            h('span', { className: 'cw-stage-chip' }, sourceLabel),
          ),
          showEmpty ? h('div', { className: 'cw-stage-empty' },
            h('button', {
              type: 'button',
              className: 'cw-play-circle',
              disabled: true,
              'aria-label': T('wb.clipPlay'),
              title: T('wb.clipPreviewHint'),
            }, '▶'),
            h('div', { className: 'cw-stage-empty-title' }, emptyTitle),
            h('div', { className: 'cw-stage-empty-text' }, emptyText),
          ) : null,
          h('div', { className: 'cw-stage-bottom' },
            h('div', { className: 'cw-stage-caption' },
              media ? media.name : T('wb.clipPreviewEmpty'),
              h('small', null, media ? media.path : T('wb.clipPreviewEmptyText')),
            ),
            h('span', { className: 'cw-stage-time' }, kind === 'image' ? '—' : formatClipTime(duration)),
          ),
        ),
        controlsNode,
        rulerNode,
      );
    }

    function ClipWorkbenchPage({ item, modalOpen, clipLayout, sessionList, archivedSessionIds, onOpenChat }) {
      const workbenchRef = React.useRef(null);
      const measured = useElementSize(workbenchRef);
      const headCompact = measured.width > 0 && measured.width < 1000;
      const [projectView, setProjectView] = React.useState('');
      const handleProjectCreated = React.useCallback(() => {
        setProjectView('');
      }, []);
      const [sizes, setSizes] = React.useState(() => {
        const stored = clipLayout
          || (getCurrent().clipPanels && getCurrent().clipPanels[item.id])
          || {};
        return {
          side: Number.isFinite(stored.side) ? stored.side : CLIP_PANEL_LIMITS.side,
          top: Number.isFinite(stored.top) ? stored.top : CLIP_PANEL_LIMITS.top,
          shot: Number.isFinite(stored.shot) ? stored.shot : CLIP_PANEL_LIMITS.shot,
        };
      });
      const sizesRef = React.useRef(sizes);
      sizesRef.current = sizes;
      const measuredRef = React.useRef(measured);
      measuredRef.current = measured;
      const dragRef = React.useRef(null);
      React.useEffect(() => {
        if (!clipLayout || dragRef.current) return;
        if (!Number.isFinite(clipLayout.side) || !Number.isFinite(clipLayout.top)
          || !Number.isFinite(clipLayout.shot)) return;
        setSizes({ side: clipLayout.side, top: clipLayout.top, shot: clipLayout.shot });
      }, [
        clipLayout && clipLayout.side,
        clipLayout && clipLayout.top,
        clipLayout && clipLayout.shot,
      ]);
      const limits = clipPanelLimitsForWidth(measured.width);
      const layout = clipPanelLayout(sizes, measured, limits);
      const updateSizes = (next) => {
        sizesRef.current = next;
        setSizes(next);
      };
      const startPanelDrag = (kind) => () => {
        dragRef.current = { kind, side: layout.side, shot: layout.shot, top: layout.top };
      };
      const dragPanel = (kind) => (dx, dy) => {
        const drag = dragRef.current;
        if (!drag || drag.kind !== kind) return;
        const width = measuredRef.current.width;
        const height = measuredRef.current.height;
        if (kind === 'side') {
          const max = width > 0
            ? Math.max(limits.minSide, width - limits.minLeft - limits.splitterV)
            : drag.side;
          updateSizes({
            ...sizesRef.current,
            side: clampClipSize(drag.side - dx, limits.minSide, max),
          });
        } else if (kind === 'shot') {
          const side = sizesRef.current.side;
          const leftWidth = width > 0 ? Math.max(0, width - side - limits.splitterV) : 0;
          const max = leftWidth > 0
            ? Math.max(limits.minShot, leftWidth - limits.minPreview - limits.splitterV)
            : drag.shot;
          updateSizes({
            ...sizesRef.current,
            shot: clampClipSize(drag.shot - dx, limits.minShot, max),
          });
        } else if (kind === 'top') {
          const max = height > 0
            ? Math.max(limits.minTop, height - limits.minTimeline - limits.splitterH)
            : drag.top;
          updateSizes({
            ...sizesRef.current,
            top: clampClipSize(drag.top + dy, limits.minTop, max),
          });
        }
      };
      const endPanelDrag = React.useCallback(() => {
        dragRef.current = null;
        if (!item || !item.id) return;
        const currentPanels = getCurrent().clipPanels || {};
        setState({
          clipPanels: Object.assign({}, currentPanels, {
            [item.id]: { ...sizesRef.current },
          }),
        });
        saveLayoutNow();
      }, [item]);
      const projectName = displayItemName(item) || item.name || '';
      const folder = typeof item.folder === 'string' ? item.folder : '';
      const uiId = typeof item.uiId === 'string' && item.uiId ? item.uiId : CLIP_UI_ID;
      const trackKeys = {
        music: 'wb.clipTrackMusic',
        video: 'wb.clipTrackVideo',
        text: 'wb.clipTrackText',
        render: 'wb.clipTrackRender',
      };
      const clipInventory = useClipInventory(projectView);
      const inventory = clipInventory.value;
      const files = inventory && Array.isArray(inventory.files) ? inventory.files : [];
      const previewCandidate = inventory && inventory.preview ? inventory.preview : null;
      const currentProject = inventory && inventory.currentProject ? inventory.currentProject : null;
      const projectOptions = inventory && Array.isArray(inventory.projects) ? inventory.projects : [];
      const editPlanContainer = inventory && inventory.editPlan ? inventory.editPlan : null;
      const editPlanPlan = editPlanContainer && editPlanContainer.plan
        && typeof editPlanContainer.plan === 'object'
        ? editPlanContainer.plan
        : null;
      const editPlanStatus = editPlanContainer && editPlanContainer.status
        ? editPlanContainer.status
        : (inventory ? 'missing' : 'loading');
      const planShots = editPlanPlan && Array.isArray(editPlanPlan.shots)
        ? editPlanPlan.shots
          .filter((shot) => shot && Number.isFinite(Number(shot.outStart)) && Number.isFinite(Number(shot.outEnd)))
          .slice()
          .sort((left, right) => Number(left.outStart) - Number(right.outStart))
        : [];
      const planClips = editPlanPlan && Array.isArray(editPlanPlan.clips) ? editPlanPlan.clips : [];
      const planClipByIndex = new Map(planClips.map((clip) => [clip && clip.index, clip]));
      const planSubtitles = editPlanPlan && Array.isArray(editPlanPlan.subtitle_cues)
        ? editPlanPlan.subtitle_cues.filter((cue) => cue
          && Number.isFinite(Number(cue.start))
          && Number.isFinite(Number(cue.end)))
        : [];
      const planAudio = editPlanPlan && editPlanPlan.audio_excerpt ? editPlanPlan.audio_excerpt : null;
      const planOutput = editPlanPlan && editPlanPlan.output ? editPlanPlan.output : null;
      let planDuration = Number(planOutput && planOutput.duration) || Number(planAudio && planAudio.duration) || 0;
      if (!(planDuration > 0)) {
        for (const shot of planShots) planDuration = Math.max(planDuration, Number(shot.outEnd) || 0);
        for (const cue of planSubtitles) planDuration = Math.max(planDuration, Number(cue.end) || 0);
      }
      if (!(planDuration > 0)) planDuration = 60;
      const planAvailable = Boolean(editPlanPlan);
      const planLoading = !inventory || (clipInventory.phase === 'loading' && !inventory);
      const planError = editPlanContainer && editPlanContainer.error
        ? String(editPlanContainer.error)
        : '';
      const planStale = editPlanStatus === 'stale';
      const planMissing = editPlanStatus === 'missing';
      const planUnreadable = editPlanStatus === 'error';
      const planUsedClips = new Set(planShots.map((shot) => shot.clip));
      const primaryPreviewPath = previewCandidate && previewCandidate.path
        ? previewCandidate.path
        : (planOutput && typeof planOutput.file === 'string' ? planOutput.file : null);
      const hostStatus = inventory && inventory.status ? inventory.status : null;
      const mainSessionId = item && item.mainSessionId ? item.mainSessionId : null;
      const fallbackRow = mainSessionId && sessionList && sessionList.byId
        ? sessionList.byId[mainSessionId]
        : null;
      const fallbackArchived = Boolean(mainSessionId && archivedSessionIds
        && typeof archivedSessionIds.has === 'function'
        && archivedSessionIds.has(mainSessionId));
      const fallbackStatus = mainSessionId
        ? (fallbackArchived
            ? { phase: 'archived', archived: true }
            : (fallbackRow
                ? {
                    phase: fallbackRow.running ? 'running' : 'idle',
                    running: Boolean(fallbackRow.running),
                    title: fallbackRow.title || null,
                  }
                : null))
        : null;
      const clipStatus = hostStatus || fallbackStatus;
      const statusChip = clipMainStatusChip(clipStatus, clipInventory.phase);
      const statusTitle = clipInventory.error
        || (clipStatus && clipStatus.error)
        || '';
      const [selectedPath, setSelectedPath] = React.useState(null);
      const [manualSelection, setManualSelection] = React.useState(false);
      const [selectedShotIndex, setSelectedShotIndex] = React.useState(null);
      const [previewTime, setPreviewTime] = React.useState(0);
      const [seekRequest, setSeekRequest] = React.useState(null);
      const lastProjectRef = React.useRef(null);
      const currentProjectKey = currentProject ? String(currentProject.relativePath || '') : null;
      React.useEffect(() => {
        if (currentProjectKey === null) return;
        const list = inventory && Array.isArray(inventory.files) ? inventory.files : [];
        const autoPath = previewCandidate && typeof previewCandidate.path === 'string'
          ? previewCandidate.path
          : null;
        if (lastProjectRef.current !== currentProjectKey) {
          lastProjectRef.current = currentProjectKey;
          setManualSelection(false);
          setSelectedPath(autoPath);
          setSelectedShotIndex(null);
          setPreviewTime(0);
          setSeekRequest(null);
          return;
        }
        if (manualSelection) {
          if (selectedPath && list.some((file) => file.path === selectedPath)) return;
          setManualSelection(false);
          setSelectedPath(autoPath);
          return;
        }
        if (selectedPath !== autoPath) setSelectedPath(autoPath);
      }, [inventory, previewCandidate, manualSelection, selectedPath, currentProjectKey]);
      const selectedMedia = selectedPath
        ? (files.find((file) => file.path === selectedPath) || null)
        : null;
      const isPrimaryPreview = Boolean(selectedPath && primaryPreviewPath && selectedPath === primaryPreviewPath);
      const shotAtTime = (time) => {
        if (planShots.length === 0) return null;
        const value = Number(time) || 0;
        const found = planShots.find((shot) => value >= Number(shot.outStart) && value < Number(shot.outEnd));
        if (found) return found;
        if (value >= Number(planShots[planShots.length - 1].outEnd)) return planShots[planShots.length - 1];
        return planShots[0];
      };
      const currentShot = planShots.length > 0
        ? (isPrimaryPreview
            ? (shotAtTime(previewTime) || planShots[0])
            : (planShots.find((shot) => shot.index === selectedShotIndex) || planShots[0]))
        : null;
      const currentShotClip = currentShot ? (planClipByIndex.get(currentShot.clip) || null) : null;
      const handlePreviewTime = React.useCallback((time) => {
        const value = Number(time);
        if (Number.isFinite(value)) setPreviewTime(Math.max(0, value));
      }, []);
      const selectTimelineShot = React.useCallback((shot) => {
        if (!shot) return;
        const start = Number(shot.outStart) || 0;
        setSelectedShotIndex(shot.index);
        if (primaryPreviewPath && selectedPath !== primaryPreviewPath) {
          setSelectedPath(primaryPreviewPath);
          setManualSelection(true);
        }
        setPreviewTime(start);
        setSeekRequest({ time: start, id: Date.now() + Math.random() });
      }, [primaryPreviewPath, selectedPath]);
      React.useEffect(() => {
        if (!isPrimaryPreview || !currentShot) return;
        if (selectedShotIndex !== currentShot.index) setSelectedShotIndex(currentShot.index);
      }, [isPrimaryPreview, currentShot && currentShot.index, selectedShotIndex]);
      const [previewMeta, setPreviewMeta] = React.useState(null);
      React.useEffect(() => {
        setPreviewMeta(null);
      }, [selectedPath]);
      const handlePreviewMetadata = React.useCallback((metadata) => {
        setPreviewMeta(metadata);
      }, []);
      const previewDuration = previewMeta && Number.isFinite(previewMeta.duration)
        ? previewMeta.duration
        : null;
      const previewResolution = previewMeta && previewMeta.width > 0 && previewMeta.height > 0
        ? previewMeta.width + '×' + previewMeta.height
        : '—';
      let previewMetaText = T('wb.clipDurationPlaceholder');
      if (selectedMedia) {
        if (selectedMedia.kind === 'video') {
          previewMetaText = T('wb.clipPreviewMeta', {
            duration: previewDuration != null ? formatClipTime(previewDuration) : T('wb.clipDurationPlaceholder'),
            resolution: previewResolution,
          });
        } else if (selectedMedia.kind === 'audio') {
          previewMetaText = previewDuration != null
            ? formatClipTime(previewDuration)
            : T('wb.clipDurationPlaceholder');
        } else if (selectedMedia.kind === 'image') {
          previewMetaText = previewResolution;
        }
      }
      const previewCard = h('section', { className: 'cw-card cw-preview-card' },
        h('div', { className: 'cw-card-head' },
          h('div', { className: 'cw-card-title-wrap' },
            h('h3', { className: 'cw-card-title' }, T('wb.clipPreview')),
            h('span', { className: 'cw-chip' },
              selectedMedia ? T(clipMediaSourceKey(selectedMedia)) : T('wb.clipPreviewEmpty')),
          ),
          h('span', { className: 'cw-card-sub' }, previewMetaText),
        ),
        h(ClipPreviewPlayer, {
          media: selectedMedia,
          bpm: item.bpm,
          onMetadata: handlePreviewMetadata,
          onTime: handlePreviewTime,
          seekRequest,
        }),
      );
      const shotFieldRows = currentShot ? [
        [T('wb.clipShotSource'), currentShotClip && currentShotClip.sourceFilename
          ? currentShotClip.sourceFilename
          : T('wb.clipNotProvided')],
        [T('wb.clipShotClipDescription'), currentShotClip && currentShotClip.description
          ? currentShotClip.description
          : T('wb.clipNotProvided')],
        [T('wb.clipShotNote'), currentShot.note ? String(currentShot.note) : T('wb.clipNotProvided')],
        [T('wb.clipShotOutStart'), formatPlanSeconds(currentShot.outStart)],
        [T('wb.clipShotOutEnd'), formatPlanSeconds(currentShot.outEnd)],
        [T('wb.clipShotSrcIn'), formatPlanSeconds(currentShot.srcIn)],
        [T('wb.clipShotSrcOut'), formatPlanSeconds(currentShot.srcOut)],
        [T('wb.clipShotDuration'), formatPlanSeconds(Number(currentShot.outEnd) - Number(currentShot.outStart))],
        [T('wb.clipShotFrames'), currentShot.frames != null ? String(currentShot.frames) : T('wb.clipNotProvided')],
        [T('wb.clipShotCrop'), currentShotClip && currentShotClip.crop
          ? 'x ' + formatPlanNumber(currentShotClip.crop.x)
            + ' · y ' + formatPlanNumber(currentShotClip.crop.y)
            + ' · ' + formatPlanNumber(currentShotClip.crop.w) + '×' + formatPlanNumber(currentShotClip.crop.h)
          : T('wb.clipNotProvided')],
        [T('wb.clipShotSourceSize'), currentShotClip && currentShotClip.width && currentShotClip.height
          ? currentShotClip.width + '×' + currentShotClip.height
          : T('wb.clipNotProvided')],
        [T('wb.clipShotFit'), T('wb.clipNotProvided')],
        [T('wb.clipShotBeat'), T('wb.clipNotProvided')],
        [T('wb.clipShotTransition'), T('wb.clipNotProvided')],
        [T('wb.clipShotWatermark'), currentShotClip && currentShotClip.watermark
          ? String(currentShotClip.watermark)
          : T('wb.clipNotProvided')],
        [T('wb.clipShotClipIndex'), currentShotClip && currentShotClip.index != null
          ? String(currentShotClip.index)
          : T('wb.clipNotProvided')],
      ] : [];
      const shotStatusChip = currentShot
        ? T('wb.clipShotCount', {
            index: String(currentShot.index + 1).padStart(2, '0'),
            total: String(planShots.length).padStart(2, '0'),
          })
        : (planLoading
            ? T('wb.clipLoading')
            : (planMissing ? T('wb.clipShotMissing') : T('wb.clipTimelineError')));
      const shotCard = h('section', {
        className: 'cw-card cw-shot-card',
        style: { width: layout.shot + 'px' },
      },
        h('div', { className: 'cw-card-head' },
          h('h3', { className: 'cw-card-title' }, T('wb.clipCurrentShot')),
          h('span', { className: 'cw-chip' }, shotStatusChip),
        ),
        h('div', { className: 'cw-shot-body' },
          currentShot
            ? h(React.Fragment, null,
                h('div', { className: 'cw-shot-focus' },
                  h('span', { className: 'cw-shot-focus-index' },
                    String(currentShot.index + 1).padStart(2, '0')),
                  h('div', { className: 'cw-shot-focus-main' },
                    h('div', { className: 'cw-shot-focus-title' },
                      currentShot.note ? String(currentShot.note) : T('wb.clipNotProvided')),
                    h('div', { className: 'cw-shot-focus-sub' },
                      currentShotClip && currentShotClip.sourceFilename
                        ? currentShotClip.sourceFilename
                        : T('wb.clipNotProvided')),
                  ),
                ),
                h('dl', { className: 'cw-shot-fields' },
                  shotFieldRows.map((row, index) => h(React.Fragment, { key: index },
                    h('dt', null, row[0]),
                    h('dd', null, row[1]),
                  )),
                ),
                h('p', { className: 'cw-shot-hint' }, T('wb.clipShotClickHint')),
                planStale
                  ? h('div', { className: 'wb-usage-error', role: 'alert' }, T('wb.clipPlanStale'))
                  : null,
              )
            : h('div', { className: 'cw-empty-card is-center' },
                h('div', { className: 'cw-empty-title' },
                  planLoading
                    ? T('wb.clipLoading')
                    : (planMissing ? T('wb.clipShotMissing') : T('wb.clipTimelineError'))),
                h('div', { className: 'cw-empty-text' },
                  planLoading
                    ? T('wb.clipPlanSource')
                    : (planMissing
                        ? T('wb.clipShotMissingHint')
                        : (planError || T('wb.clipShotErrorHint')))),
              ),
        ),
      );
      const planPercent = (value) => {
        const total = planDuration > 0 ? planDuration : 60;
        return Math.max(0, Math.min(100, (Number(value) || 0) / total * 100));
      };
      const timelineTime = isPrimaryPreview
        ? Math.max(0, Math.min(planDuration, Number(previewTime) || 0))
        : Math.max(0, Math.min(planDuration, currentShot ? Number(currentShot.outStart) || 0 : 0));
      const timelinePlayhead = planPercent(timelineTime);
      const planAudioSource = editPlanPlan && editPlanPlan.source
        ? (editPlanPlan.source.audio_trim || editPlanPlan.source.audio || '')
        : '';
      const planOutputIsPreview = Boolean(planOutput && typeof planOutput.file === 'string'
        && planOutput.file.startsWith('previews/'));
      const planOutputLabel = planOutputIsPreview ? T('wb.clipSourcePreview') : T('wb.clipSourceOutput');
      const timelineChip = planAvailable
        ? T('wb.clipTimelineRealChip')
        : (planLoading
            ? T('wb.clipLoading')
            : (planMissing ? T('wb.clipTimelineMissing') : T('wb.clipTimelineError')));
      const timelineHint = planAvailable
        ? T('wb.clipTimelineRealHint')
        : (planLoading
            ? T('wb.clipPlanSource')
            : (planMissing
                ? T('wb.clipTimelineMissingHint')
                : (planError || T('wb.clipTimelineErrorHint'))));
      const timelineRuler = h('div', { className: 'cw-time-ruler' },
        h('span', { className: 'cw-time-ruler-label' }, T('wb.clipTime')),
        h('div', { className: 'cw-time-ruler-track', 'aria-hidden': true },
          Array.from({ length: 5 }, (_, index) => h('span', {
            key: index,
            className: 'cw-time-ruler-tick is-major',
            style: { left: (index / 4 * 100) + '%' },
          })),
          [0, 0.25, 0.5, 0.75, 1].map((ratio) => h('span', {
            key: 'label-' + ratio,
            className: 'cw-time-ruler-text',
            style: {
              left: (ratio * 100) + '%',
              transform: ratio === 0 ? 'translateX(0)' : (ratio === 1 ? 'translateX(-100%)' : 'translateX(-50%)'),
            },
          }, formatClipTime(planDuration * ratio))),
        ),
      );
      const timelineLane = (kind) => {
        const laneClass = 'cw-track-lane cw-tl-lane' + (kind === 'music' ? ' is-wave' : '');
        let children = []
        if (kind === 'music' && planAudio) {
          children = [
            h('div', {
              className: 'cw-tl-block cw-tl-music',
              style: { left: '0%', width: '100%' },
              title: planAudioSource
                ? planAudioSource + ' · 源 ' + formatPlanSeconds(planAudio.source_start)
                  + '–' + formatPlanSeconds(planAudio.source_end)
                  + ' · ' + formatPlanSeconds(planAudio.duration)
                : T('wb.clipMaterialMusic'),
            }, (planAudioSource || T('wb.clipMaterialMusic')).split('/').pop()),
          ]
        } else if (kind === 'video') {
          children = planShots.map((shot) => {
            const left = planPercent(shot.outStart)
            const width = Math.max(0.25, planPercent(shot.outEnd) - left)
            const clip = planClipByIndex.get(shot.clip) || null
            const current = Boolean(currentShot && currentShot.index === shot.index)
            return h('button', {
              type: 'button',
              key: 'shot-' + shot.index,
              className: 'cw-tl-block cw-tl-shot' + (current ? ' is-current' : ''),
              style: { left: left + '%', width: width + '%' },
              title: '#' + String(shot.index + 1).padStart(2, '0')
                + (shot.note ? ' ' + shot.note : '')
                + ' · ' + formatPlanSeconds(shot.outStart) + '–' + formatPlanSeconds(shot.outEnd)
                + (clip && clip.sourceFilename ? ' · ' + clip.sourceFilename : ''),
              'aria-label': T('wb.clipShotCount', {
                index: String(shot.index + 1).padStart(2, '0'),
                total: String(planShots.length).padStart(2, '0'),
              }) + ' ' + (shot.note || ''),
              onClick: () => selectTimelineShot(shot),
            }, String(shot.index + 1).padStart(2, '0'))
          })
        } else if (kind === 'text') {
          children = planSubtitles.map((cue, index) => {
            const left = planPercent(cue.start)
            const width = Math.max(0.25, planPercent(cue.end) - left)
            return h('div', {
              key: 'subtitle-' + index,
              className: 'cw-tl-block cw-tl-subtitle',
              style: { left: left + '%', width: width + '%' },
              title: formatPlanSeconds(cue.start) + '–' + formatPlanSeconds(cue.end) + ' · ' + String(cue.text || ''),
            }, String(cue.text || '').replace(/\n/g, ' / '))
          })
        } else if (kind === 'render' && planOutput) {
          children = [
            h('div', {
              className: 'cw-tl-block cw-tl-output',
              style: { left: '0%', width: '100%' },
              title: planOutputLabel + ' · ' + String(planOutput.file || ''),
            }, planOutputLabel + (planOutput.file ? ' · ' + String(planOutput.file).split('/').pop() : '')),
          ]
        }
        if (children.length === 0) {
          children = [h('span', { className: 'cw-track-empty' }, T('wb.clipTrackEmpty'))]
        }
        return h(React.Fragment, { key: kind },
          h('span', { className: 'cw-track-label' }, T(trackKeys[kind])),
          h('div', { className: laneClass },
            children,
            planAvailable && (kind === 'video' || kind === 'text' || kind === 'music' || kind === 'render')
              ? h('div', {
                  className: 'cw-playhead cw-tl-playhead',
                  'aria-hidden': true,
                  style: { left: timelinePlayhead + '%' },
                })
              : null,
          ),
        )
      }
      const timelineCard = h('section', { className: 'cw-card cw-timeline-card' },
        h('div', { className: 'cw-card-head' },
          h('div', { className: 'cw-card-title-wrap' },
            h('h3', { className: 'cw-card-title' }, T('wb.clipTimeline')),
            h('span', { className: 'cw-chip' }, timelineChip),
          ),
          h('span', { className: 'cw-card-sub' }, timelineHint),
        ),
        h('div', { className: 'cw-timeline-body' },
          planAvailable
            ? h(React.Fragment, null,
                h('div', { className: 'cw-timeline-meta' },
                  h('span', { className: 'cw-chip' }, T('wb.clipTimelineShotCount', { count: planShots.length })),
                  h('span', { className: 'cw-chip' }, T('wb.clipTimelineSubtitleCount', { count: planSubtitles.length })),
                  h('span', { className: 'cw-chip' }, T('wb.clipTimelineUsedClips', { count: planUsedClips.size })),
                  h('span', { className: 'cw-chip' }, T('wb.clipTimelineDuration', { duration: formatPlanSeconds(planDuration) })),
                  editPlanPlan.title || editPlanPlan.version
                    ? h('span', { className: 'cw-card-sub cw-timeline-plan-title' },
                        [editPlanPlan.title, editPlanPlan.version].filter(Boolean).join(' · '))
                    : null,
                ),
                planStale
                  ? h('div', { className: 'wb-usage-error', role: 'alert' }, T('wb.clipTimelineStale'))
                  : null,
                timelineRuler,
                h('div', { className: 'cw-timeline-grid' },
                  ['music', 'video', 'text', 'render'].map((kind) => timelineLane(kind)),
                ),
                h('div', { className: 'cw-timeline-note' },
                  h('span', null, T('wb.clipTimelineBpmMissing')),
                  h('span', null, T('wb.clipShotTransition') + ': ' + T('wb.clipNotProvided')),
                  h('span', null, T('wb.clipShotClickHint')),
                ),
              )
            : h('div', { className: 'cw-empty-card is-center' },
                h('div', { className: 'cw-empty-title' },
                  planLoading
                    ? T('wb.clipLoading')
                    : (planMissing ? T('wb.clipTimelineMissing') : T('wb.clipTimelineError'))),
                h('div', { className: 'cw-empty-text' },
                  planLoading
                    ? T('wb.clipPlanSource')
                    : (planMissing
                        ? T('wb.clipTimelineMissingHint')
                        : (planError || T('wb.clipTimelineErrorHint')))),
              ),
        ),
      );
      return h('div', {
        className: 'cw-page',
        'data-wb-clip-ui': CLIP_UI_ID,
        'data-wb-clip-project': item.id,
      },
        h('header', { className: 'cw-head' + (headCompact ? ' is-compact' : '') },
          h('div', { className: 'cw-head-top' },
            h('div', { className: 'cw-head-main' },
              h('h1', { className: 'cw-title' }, projectName),
              h('div', { className: 'cw-path-row' },
                currentProject
                  ? h('span', {
                      className: 'cw-chip cw-chip-info cw-current-project',
                      title: currentProject.relativePath || currentProject.folder || '',
                    }, T('wb.clipCurrentProjectValue', { name: currentProject.name || T('wb.clipRootProject') }))
                  : null,
                projectOptions.length > 1
                  ? h('select', {
                      className: 'cw-project-select',
                      value: projectView,
                      'aria-label': T('wb.clipCurrentProject'),
                      title: T('wb.clipProjectAuto'),
                      onChange: (event) => setProjectView(event.target.value || ''),
                    },
                      h('option', { value: '' }, T('wb.clipProjectAuto')),
                      projectOptions.filter((project) => project && !project.root).map((project) => h('option', {
                        key: project.relativePath,
                        value: project.relativePath,
                      }, project.name)),
                    )
                  : null,
                currentProject
                  ? h('span', { className: 'cw-chip cw-project-auto' }, T('wb.clipProjectAuto'))
                  : null,
                h('span', { className: 'cw-path', title: folder }, folder || T('wb.folderUnset')),
              ),
            ),
            h('div', { className: 'cw-head-side' },
              h('div', { className: 'cw-badges' },
                h('span', {
                  className: statusChip.className,
                  title: statusTitle || undefined,
                }, T(statusChip.key)),
              ),
              h('div', { className: 'cw-actions' },
                h('button', {
                  type: 'button',
                  className: 'wb-button cw-advanced-button',
                  title: T('wb.clipChatCta', { name: projectName }),
                  onClick: onOpenChat,
                }, T('wb.mvAdvanced')),
                h('button', {
                  type: 'button',
                  className: 'wb-button cw-refresh',
                  title: T('wb.clipRefreshTitle'),
                  disabled: clipInventory.phase === 'loading',
                  onClick: clipInventory.reload,
                }, T('wb.clipRefresh')),
              ),
              h('div', { className: 'cw-action-note' },
                h('span', { className: 'cw-chip cw-chip-info' }, T('wb.clipReadOnly')),
                clipInventory.error
                  ? h('span', {
                      className: 'cw-card-sub',
                      title: clipInventory.error,
                    }, T('wb.clipInventoryError'))
                  : null,
              ),
            ),
          ),
          h('p', { className: 'cw-training-note', role: 'note' }, T('wb.clipTrainingNote')),
        ),
        h('div', { className: 'cw-workbench', ref: workbenchRef },
          h('div', { className: 'cw-left' },
            h('div', { className: 'cw-top-row', style: { height: layout.top + 'px' } },
              previewCard,
              h(SplitHandle, {
                orientation: 'vertical',
                label: T('wb.clipSplitShot'),
                value: layout.shot,
                min: limits.minShot,
                max: layout.shotMax,
                disabled: Boolean(modalOpen),
                onStart: startPanelDrag('shot'),
                onDrag: dragPanel('shot'),
                onEnd: endPanelDrag,
              }),
              shotCard,
            ),
            h(SplitHandle, {
              orientation: 'horizontal',
              label: T('wb.clipSplitTimeline'),
              value: layout.top,
              min: limits.minTop,
              max: layout.topMax,
              disabled: Boolean(modalOpen),
              onStart: startPanelDrag('top'),
              onDrag: dragPanel('top'),
              onEnd: endPanelDrag,
            }),
            timelineCard,
          ),
          h(SplitHandle, {
            orientation: 'vertical',
            label: T('wb.clipSplitSide'),
            value: layout.side,
            min: limits.minSide,
            max: layout.sideMax,
            disabled: Boolean(modalOpen),
            onStart: startPanelDrag('side'),
            onDrag: dragPanel('side'),
            onEnd: endPanelDrag,
          }),
          h('aside', { className: 'cw-side', style: { width: layout.side + 'px' } },
            h(MvMaterialPanel, {
              inventory,
              currentProject,
              files,
              selectedPath,
              onSelectFile: (file) => {
                setSelectedPath(file.path);
                setManualSelection(true);
              },
              onProjectCreated: handleProjectCreated,
            }),
          ),
        ),
        h('div', { className: 'cw-note' }, T('wb.clipReadOnlyNote')),
      );
    }
    function maintenanceSessionTitle(sessionList, sessionId) {
      if (!sessionId) return '';
      const row = sessionList && sessionList.byId ? sessionList.byId[sessionId] : null;
      const title = row
        ? (row.title
          || (row.projectionValues && row.projectionValues.title)
          || row.displayTitle
          || '')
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

    function ControlMaintenancePage({
      item,
      maintenance,
      sessionList,
      archivedSessionIds,
      onOpenSession,
    }) {
      const snapshot = maintenance || { phase: 'idle', value: null, error: '', reload: () => {} };
      const state = snapshot.value;
      const currentZone = state && MAINTENANCE_ZONE_IDS.includes(state.currentZone)
        ? state.currentZone
        : null;
      const bindings = state && state.bindings ? state.bindings : {};
      const logs = state && Array.isArray(state.logs) ? state.logs : [];
      const archived = archivedSessionIds instanceof Set ? archivedSessionIds : new Set();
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
      const zoneName = (zone) => zoneDisplayName(zone);
      const bindingFor = (zone) => (bindings[zone] && bindings[zone].sessionId
        ? bindings[zone]
        : null);
      const statusFor = (zone) => {
        const binding = bindingFor(zone);
        if (!binding) return T('wb.cmNotConnected');
        const row = sessionList && sessionList.byId ? sessionList.byId[binding.sessionId] : null;
        if (!row || archived.has(binding.sessionId)) return T('wb.cmSessionUnavailable');
        return T('wb.cmConnected');
      };
      const logsForZone = (zone) => logs.filter((log) => log && log.zone === zone);
      const latestForZone = (zone) => {
        let latest = 0;
        for (const log of logsForZone(zone)) latest = Math.max(latest, maintenanceLogMs(log));
        return latest;
      };
      const zoneCards = MAINTENANCE_ZONE_IDS.map((zone) => {
        const binding = bindingFor(zone);
        const title = binding ? maintenanceSessionTitle(sessionList, binding.sessionId) : '';
        const selected = zoneFilter === zone;
        return h('button', {
          key: zone,
          type: 'button',
          className: 'cm-card' + (selected ? ' is-selected' : '') + (zone === currentZone ? ' is-current' : ''),
          'aria-pressed': selected,
          onClick: () => setZoneFilter((value) => (value === zone ? 'all' : zone)),
        },
          h('span', { className: 'cm-card-head' },
            h('span', { className: 'cm-card-title' }, zoneName(zone)),
            zone === currentZone
              ? h('span', { className: 'wb-chip cm-current-chip' }, T('wb.cmCurrentTerminalChip'))
              : null,
          ),
          h('span', { className: 'cm-card-session' },
            h('span', { className: 'cm-card-label' }, T('wb.cmMaintainerSession')),
            h('span', { className: 'cm-card-session-title' }, title || T('wb.cmNoBinding')),
            binding
              ? h('span', { className: 'cm-card-session-id' }, shortSessionId(binding.sessionId))
              : null,
          ),
          h('span', { className: 'cm-card-grid' },
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmAccess')),
              h('span', { className: 'cm-card-value' }, statusFor(zone)),
            ),
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmLastMaintenance')),
              h('span', { className: 'cm-card-value' }, maintenanceTimeLabel(latestForZone(zone))),
            ),
            h('span', { className: 'cm-card-kv' },
              h('span', { className: 'cm-card-label' }, T('wb.cmLogCount')),
              h('span', { className: 'cm-card-value' }, T('wb.cmCountValue', { count: logsForZone(zone).length })),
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
      const content = state
        ? h(React.Fragment, null,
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
                  MAINTENANCE_ZONE_IDS.map((zone) => h('option', {
                    key: zone,
                    value: zone,
                  }, zoneName(zone))),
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
              h('span', { className: 'wb-section-count' }, T('wb.cmLogsCountTitle', { count: filteredLogs.length })),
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
                          h('span', { className: 'wb-chip' }, zoneName(log.zone)),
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
                        ? h('div', {
                            className: 'cm-log-body',
                            id: bodyId,
                          },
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
          )
        : (snapshot.phase === 'error'
            ? null
            : h('div', { className: 'cm-loading' }, T('wb.cmLoading')));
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
            ? h('span', { className: 'cm-note cm-current' }, T('wb.cmCurrentTerminal', { zone: zoneName(currentZone) }))
            : null,
        ),
        snapshot.error
          ? h('div', { className: 'wb-dispatcher-error' }, T('wb.cmLoadError', { message: snapshot.error }))
          : null,
        content,
      );
    }

    function backupStatusKey(status) {
      if (status === 'ready') return 'wb.backupStatusReady';
      if (status === 'pending') return 'wb.backupStatusPending';
      if (status === 'syncing') return 'wb.backupStatusSyncing';
      if (status === 'error') return 'wb.backupStatusError';
      if (status === 'never') return 'wb.backupStatusNever';
      return 'wb.backupStatusNever';
    }

    function backupTimeLabel(value) {
      if (!value) return T('wb.backupNotAvailable');
      const ms = Date.parse(String(value));
      if (!Number.isFinite(ms)) return String(value);
      return maintenanceTimeLabel(ms);
    }

    function WorkbenchBackupPage({ item }) {
      const [snapshot, setSnapshot] = React.useState({ phase: 'loading', value: null, error: '' });
      const [triggering, setTriggering] = React.useState(false);
      const [triggerNote, setTriggerNote] = React.useState('');
      const [triggerError, setTriggerError] = React.useState('');
      React.useEffect(() => {
        let cancelled = false;
        const load = async () => {
          try {
            const result = await hostRpc('backup/state', {});
            if (!result || !result.ok) {
              throw new Error(result && result.error && result.error.message
                ? result.error.message
                : 'backup state failed');
            }
            if (!cancelled) setSnapshot({ phase: 'ready', value: result.value, error: '' });
          } catch (caught) {
            if (!cancelled) {
              setSnapshot((previous) => ({
                phase: 'error',
                value: previous.value,
                error: errorMessage(caught),
              }));
            }
          }
        };
        void load();
        const timer = window.setInterval(() => { void load(); }, 5000);
        const onFocus = () => { void load(); };
        window.addEventListener('focus', onFocus);
        return () => {
          cancelled = true;
          window.clearInterval(timer);
          window.removeEventListener('focus', onFocus);
        };
      }, []);
      const value = snapshot.value || {};
      const state = typeof value.state === 'string' ? value.state : 'never';
      const publicStatus = value.public && value.public.status ? value.public.status : 'never';
      const privateStatus = value.private && value.private.status ? value.private.status : 'never';
      const lastSnapshot = value.lastSnapshot && typeof value.lastSnapshot === 'object'
        ? value.lastSnapshot
        : null;
      const versions = Array.isArray(value.versions) ? value.versions : [];
      const restoreDoc = typeof value.restoreDoc === 'string' ? value.restoreDoc : '';
      const restoreIsUrl = /^https?:\/\//i.test(restoreDoc);
      const error = snapshot.error || (typeof value.error === 'string' ? value.error : '');
      const hasMain = Boolean(item && item.mainSessionId);
      const trigger = async () => {
        if (!hasMain || triggering) return;
        setTriggering(true);
        setTriggerNote('');
        setTriggerError('');
        try {
          const result = await hostRpc('backup/trigger', {});
          if (!result || !result.ok) {
            throw new Error(result && result.error && result.error.message
              ? result.error.message
              : 'backup trigger failed');
          }
          setTriggerNote(T('wb.backupTriggered'));
        } catch (caught) {
          setTriggerError(T('wb.backupTriggerError', { message: errorMessage(caught) }));
        } finally {
          setTriggering(false);
        }
      };
      const statusChip = (status) => h('span', {
        className: 'wb-chip' + (status === 'error' ? ' wb-chip-warn' : ''),
      }, T(backupStatusKey(status)));
      const repoRow = (labelKey, url, status) => h('div', { className: 'wb-backup-repo' },
        h('div', { className: 'wb-backup-repo-head' },
          h('span', { className: 'wb-backup-repo-name' }, T(labelKey)),
          statusChip(status),
        ),
        h('a', {
          className: 'wb-backup-link',
          href: url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, url),
        h('a', {
          className: 'wb-backup-open',
          href: url,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, T('wb.backupOpenRepo')),
      );
      return h('div', { className: 'wb-page wb-backup-page' },
        h(PageHeading, {
          name: displayItemName(item),
          desc: T('wb.backupPageDesc'),
          tag: T('wb.slice3'),
        }),
        snapshot.phase === 'loading' && !snapshot.value
          ? h('div', { className: 'wb-backup-loading' }, T('wb.backupLoading'))
          : null,
        error
          ? h('div', { className: 'wb-backup-error', role: 'alert' },
              T('wb.backupError', { message: error }))
          : null,
        h('div', { className: 'wb-backup-grid' },
          h('section', { className: 'wb-backup-card wb-backup-repos' },
            h('div', { className: 'wb-backup-card-head' },
              h('h2', null, T('wb.backupRepos')),
              statusChip(state),
            ),
            h('p', { className: 'wb-backup-note' }, T('wb.backupPageNote')),
            h('div', { className: 'wb-backup-repo-list' },
              repoRow('wb.backupPublic', 'https://github.com/138b/dsh-workbench', publicStatus),
              repoRow('wb.backupPrivate', 'https://github.com/138b/dsh-workbench-private', privateStatus),
            ),
            h('div', { className: 'wb-backup-updated' },
              T('wb.backupUpdatedAt') + ': ' + backupTimeLabel(value.updatedAt),
            ),
          ),
          h('section', { className: 'wb-backup-card' },
            h('div', { className: 'wb-backup-card-head' },
              h('h2', null, T('wb.backupLastSnapshot')),
            ),
            lastSnapshot
              ? h('dl', { className: 'wb-backup-kv' },
                  h('dt', null, T('wb.backupTag')),
                  h('dd', null, h('code', null, String(lastSnapshot.tag || '—'))),
                  h('dt', null, T('wb.backupCommit')),
                  h('dd', null, h('code', { className: 'wb-backup-commit' }, String(lastSnapshot.commit || '—'))),
                  h('dt', null, T('wb.backupTime')),
                  h('dd', null, backupTimeLabel(lastSnapshot.time)),
                )
              : h('div', { className: 'wb-backup-empty' },
                  h('strong', null, T('wb.backupNoSnapshot')),
                  h('span', null, T('wb.backupNoSnapshotHint')),
                ),
          ),
          h('section', { className: 'wb-backup-card' },
            h('div', { className: 'wb-backup-card-head' },
              h('h2', null, T('wb.backupVersions')),
              h('span', { className: 'wb-section-count' }, T('wb.backupVersionCount', { count: versions.length })),
            ),
            versions.length > 0
              ? h('div', { className: 'wb-backup-version-list' },
                  versions.map((version, index) => h('div', {
                    key: 'wb-backup-version-' + index,
                    className: 'wb-backup-version',
                  },
                    h('div', { className: 'wb-backup-version-head' },
                      h('code', { className: 'wb-backup-version-tag' }, String(version.tag || '—')),
                      h('span', { className: 'wb-backup-version-time' }, backupTimeLabel(version.time)),
                    ),
                    h('div', { className: 'wb-backup-version-meta' },
                      h('span', null, T('wb.backupCommit') + ': '),
                      h('code', { className: 'wb-backup-commit' }, String(version.commit || '—')),
                    ),
                    version.note ? h('div', { className: 'wb-backup-version-note' }, String(version.note)) : null,
                  )))
                : h('div', { className: 'wb-backup-empty' }, T('wb.backupNoVersions')),
          ),
          h('section', { className: 'wb-backup-card' },
            h('div', { className: 'wb-backup-card-head' },
              h('h2', null, T('wb.backupRestore')),
            ),
            restoreDoc
              ? (restoreIsUrl
                ? h('a', {
                    className: 'wb-backup-link',
                    href: restoreDoc,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }, restoreDoc)
                : h('code', { className: 'wb-backup-restore' }, restoreDoc))
              : h('div', { className: 'wb-backup-empty' }, T('wb.backupRestoreEmpty')),
            h('div', { className: 'wb-backup-note wb-backup-state-note' }, T('wb.backupStateFile')),
          ),
        ),
        h('div', { className: 'wb-backup-actions' },
          h('button', {
            type: 'button',
            className: 'wb-button wb-button-primary',
            disabled: !hasMain || triggering,
            onClick: () => { void trigger(); },
          }, triggering ? T('wb.backupTriggering') : T('wb.backupTrigger')),
          h('span', { className: 'wb-backup-note' }, T('wb.backupTriggerHint')),
        ),
        !hasMain
          ? h('div', { className: 'wb-backup-error', role: 'alert' }, T('wb.backupNoMain'))
          : null,
        h('div', { className: 'wb-backup-main-note' },
          h('strong', null, T('wb.backupMain')),
          h('span', null, T('wb.backupMainHint')),
        ),
        triggerNote
          ? h('div', { className: 'wb-backup-success', role: 'status' }, triggerNote)
          : null,
        triggerError
          ? h('div', { className: 'wb-backup-error', role: 'alert' }, triggerError)
          : null,
      );
    }

    // Registered, user-confirmed Zone 3 UI implementations. New real projects
    // may only bind an entry from this registry; adding an unregistered uiId
    // is not enough to create a project.
    const PROJECT_UI_REGISTRY = {
      [CLIP_UI_ID]: {
        id: CLIP_UI_ID,
        labelKey: 'wb.clipUiName',
        descriptionKey: 'wb.clipUiDesc',
        design: 'clip-workbench-ui.png',
        confirmed: true,
        component: ClipWorkbenchPage,
      },
      [CONTROL_MAINTENANCE_UI_ID]: {
        id: CONTROL_MAINTENANCE_UI_ID,
        labelKey: 'wb.cmUiName',
        descriptionKey: 'wb.cmUiDesc',
        confirmed: true,
        // This UI belongs to the existing control-maintenance project. It is
        // intentionally not offered by the new-project creation picker.
        creatable: false,
        component: ControlMaintenancePage,
      },
      [WORKBENCH_BACKUP_UI_ID]: {
        id: WORKBENCH_BACKUP_UI_ID,
        labelKey: 'wb.backupUiName',
        descriptionKey: 'wb.backupUiDesc',
        confirmed: true,
        // This UI belongs to the existing backup project. It is intentionally
        // not offered by the new-project creation picker.
        creatable: false,
        component: WorkbenchBackupPage,
      },
    };
    const PROJECT_UI_OPTIONS = Object.values(PROJECT_UI_REGISTRY)
      .filter((entry) => entry && entry.confirmed && entry.creatable !== false);

    function registeredProjectUi(uiId) {
      if (typeof uiId !== 'string' || !uiId) return null;
      const entry = PROJECT_UI_REGISTRY[uiId];
      return entry && entry.confirmed === true ? entry : null;
    }

    function isRegisteredProjectUi(uiId) {
      return Boolean(registeredProjectUi(uiId));
    }

    function PendingUiPage({ item }) {
      const design = item && item.uiDesign ? item.uiDesign : null;
      const designRef = design && design.designRef ? design.designRef : '';
      const summary = design && design.summary ? design.summary : '';
      const confirmedAt = design && Number.isFinite(design.confirmedAt)
        ? new Date(design.confirmedAt).toLocaleString()
        : '';
      const showImage = /^https?:\/\//i.test(designRef) || /^data:image\//i.test(designRef);
      const desc = T('wb.projectPageDesc', {
        layout: layoutModeLabel(item && item.layoutMode ? item.layoutMode : PRESET_LAYOUTS[0].id),
        zone: zoneDisplayName(projectZoneId(item)),
        folder: (item && item.folder) || T('wb.folderUnset'),
      });
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: displayItemName(item),
          desc,
          tag: T('wb.projectUiStatusPending'),
        }),
        h('section', { className: 'wb-pending-ui' },
          h('div', { className: 'wb-pending-ui-head' },
            h('div', { className: 'wb-pending-ui-title-wrap' },
              h('span', { className: 'wb-chip wb-chip-accent' }, T('wb.projectUiDesignConfirmed')),
              h('span', { className: 'wb-chip' }, T('wb.projectUiStatusPending')),
            ),
            h('h2', { className: 'wb-pending-ui-title' }, T('wb.projectUiPendingPageTitle')),
          ),
          h('p', { className: 'wb-pending-ui-intro' }, T('wb.projectUiPendingPageDesc')),
          h('div', { className: 'wb-pending-ui-grid' },
            h('div', { className: 'wb-pending-ui-design' },
              showImage
                ? h('img', {
                    className: 'wb-pending-ui-image',
                    src: designRef,
                    alt: T('wb.projectUiDesignImage'),
                  })
                : h('div', { className: 'wb-pending-ui-placeholder' },
                    h('span', { className: 'wb-pending-ui-placeholder-icon', 'aria-hidden': true }, '▧'),
                    h('span', { className: 'wb-pending-ui-placeholder-label' }, T('wb.projectUiDesignRef')),
                    h('code', { className: 'wb-pending-ui-ref' }, designRef || '—'),
                    h('span', { className: 'wb-pending-ui-placeholder-hint' }, T('wb.projectUiDesignImageUnavailable')),
                  ),
            ),
            h('div', { className: 'wb-pending-ui-meta' },
              h('dl', { className: 'wb-pending-ui-kv' },
                h('dt', null, T('wb.projectUiImplementedId')),
                h('dd', null, (item && item.uiId) || T('wb.projectUiPendingNotBound')),
                h('dt', null, T('wb.projectUiStatus')),
                h('dd', null, T('wb.projectUiStatusPending')),
                h('dt', null, T('wb.projectUiConfirmedAt')),
                h('dd', null, confirmedAt || '—'),
                h('dt', null, T('wb.projectUiDesignRef')),
                h('dd', null, designRef || '—'),
              ),
              h('div', { className: 'wb-pending-ui-summary' },
                h('div', { className: 'wb-pending-ui-label' }, T('wb.projectUiDesignSummary')),
                h('p', null, summary || T('wb.projectUiDesignSummaryMissing')),
              ),
            ),
          ),
          h('p', { className: 'wb-pending-ui-note' }, T('wb.projectUiPendingSwitch')),
          h('div', { className: 'wb-pending-ui-actions' },
            h('button', {
              type: 'button',
              className: 'wb-button',
              onClick: () => setState({ page: 'control-room', chatPage: 'control-room' }),
            }, T('wb.back')),
          ),
        ),
        h('div', { className: 'wb-footer-note' }, T('wb.shellNote')),
      );
    }

    function EmptyTaskPage({ item }) {
      const isProject = hasProjectConfig(item);
      const realSession = isRealProject(item);
      const manualShell = realSession && item
        && (item.creationSource === 'manual'
          || item.creationSource === 'upgraded'
          || !item.creationSource)
        && !registeredProjectUi(item.uiId);
      const missingUi = realSession && item && !manualShell && !registeredProjectUi(item.uiId);
      const icon = longItemIcon(item);
      const color = item ? item.color : 'var(--dsw-alias-state-business-primary)';
      const desc = isProject
        ? T('wb.projectPageDesc', {
            layout: layoutModeLabel(item.layoutMode || PRESET_LAYOUTS[0].id),
            zone: zoneDisplayName(projectZoneId(item)),
            folder: item.folder || T('wb.folderUnset'),
          })
        : T('wb.emptyTaskDesc');
      return h('div', { className: 'wb-page' },
        h(PageHeading, {
          name: displayItemName(item),
          desc,
          tag: T(missingUi ? 'wb.clipUiNotBoundTag' : 'wb.slice3'),
        }),
        h('div', { className: 'wb-empty-stage' },
          h('span', {
            className: 'wb-empty-stage-icon',
            style: { '--wb-item-color': color },
            'aria-hidden': true,
          }, icon),
          h('h2', { className: 'wb-empty-stage-title' }, T(missingUi
            ? 'wb.clipUiNotBoundTitle'
            : realSession ? 'wb.realSessionBound' : 'wb.realSessionUnbound')),
          h('p', { className: 'wb-empty-stage-text' }, T(missingUi
            ? 'wb.clipUiNotBoundBody'
            : realSession ? 'wb.projectBoundBody' : 'wb.emptyLongTail')),
          h('button', {
            type: 'button',
            className: 'wb-button wb-button-primary',
            onClick: () => setState({ page: 'control-room', chatPage: 'control-room' }),
          }, T('wb.back')),
        ),
        h('div', { className: 'wb-footer-note' }, T('wb.shellNote')),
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

    function lastTurnEndKind(eventWindow) {
      if (!eventWindow || !Array.isArray(eventWindow.entries)) return null;
      for (let index = eventWindow.entries.length - 1; index >= 0; index -= 1) {
        const entry = eventWindow.entries[index];
        if (!entry || entry.type !== 'event') continue;
        const event = entry.event;
        if (!event || event.type !== 'turn/end') continue;
        const reason = event.data && event.data.reason;
        return reason && typeof reason.kind === 'string' ? reason.kind : null;
      }
      return null;
    }

    function shortSessionId(id) {
      const text = String(id == null ? '' : id);
      if (text.length <= 30) return text;
      return text.slice(0, 18) + '…' + text.slice(-8);
    }

    function RealSessionChat({ sessionId }) {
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
              persistError(error);
            }
          }
        };
      }, [sessionId]);

      const sessionSnapshot = useObservable(binding ? binding.session : null, null);
      const eventWindow = useObservable(binding ? binding.eventSource : null, null);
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

    function ChatPanel({ pageId, title, hint, panelRef, width, sessionId, sessionError, onRetry, onOpenOfficial, onCollapse }) {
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
            sessionId ? h('span', { className: 'wb-chip wb-chip-real' }, T('wb.realSession')) : null,
            sessionId ? h('span', { className: 'wb-chip' }, T('wb.simplifiedView')) : null,
            onOpenOfficial
              ? h('button', {
                  type: 'button',
                  className: 'wb-button wb-chat-official',
                  title: T('wb.openOfficialViewTitle'),
                  onClick: onOpenOfficial,
                }, T('wb.openOfficialView'))
              : null,
            onCollapse
              ? h('button', {
                  type: 'button',
                  className: 'wb-button wb-chat-collapse',
                  title: T('wb.mvChatCollapse'),
                  onClick: onCollapse,
                }, T('wb.mvChatCollapse'))
              : null,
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
          ? h(RealSessionChat, { key: sessionId, sessionId })
          : h(React.Fragment, null,
              h('div', { className: 'wb-chat-body' },
                h('div', { className: 'wb-chat-empty-icon', 'aria-hidden': true }, sessionError ? '!' : '◇'),
                h('div', { className: 'wb-chat-empty-title' }, T('wb.chatEmptyTitle')),
                h('div', { className: 'wb-chat-empty-text', id: 'wb-chat-empty-' + pageId }, sessionError || hint),
                onRetry
                  ? h('button', {
                      type: 'button',
                      className: 'wb-button',
                      onClick: onRetry,
                    }, T('wb.chatRetry'))
                  : null,
              ),
              h('div', { className: 'wb-composer' },
                h('span', null, T('wb.composer')),
                h('span', { className: 'wb-composer-send', 'aria-hidden': true }, '↑'),
              ),
            ),
      );
    }

    function WorkbenchOverlay() {
      const snap = useWbState();
      const dialogRef = React.useRef(null);
      const openerRef = React.useRef(null);
      const wasOpenRef = React.useRef(false);
      const bodyRef = React.useRef(null);
      const chatRef = React.useRef(null);
      const chatDragRef = React.useRef(null);
      const [bodyWidth, setBodyWidth] = React.useState(0);
      const [clipChatOpen, setClipChatOpen] = React.useState(false);
      const sessionList = useSessionList();
      const workspaceList = useWorkspaceList();
      const maintenanceState = useMaintenanceState(snap.open);
      const sessionStatuses = useObservable(
        runtime && runtime.uiSessionStatus ? runtime.uiSessionStatus : null,
        null,
      );
      const workerObservations = useWorkerObservations(snap.shortTasks);
      const archivedSessionIds = React.useMemo(() => new Set(
        workspaceList && Array.isArray(workspaceList.archivedSessionIds)
          ? workspaceList.archivedSessionIds
          : [],
      ), [workspaceList]);
      const workerMeta = React.useMemo(() => ({
        statuses: sessionStatuses,
        observations: workerObservations,
        archivedSessionIds,
      }), [sessionStatuses, workerObservations, archivedSessionIds]);
      const modalOpen = Boolean(snap.dialog);

      React.useEffect(() => {
        setClipChatOpen(false);
      }, [snap.open, snap.page, snap.chatPage]);

      React.useEffect(() => {
        if (!snap.open) return undefined;
        const onKey = (event) => {
          const state = getCurrent();
          const dialog = dialogRef.current;
          if (event.key === 'Escape') {
            event.preventDefault();
            if (state.dialog) setState({ dialog: null });
            else closeOverlay();
            return;
          }
          if (event.key !== 'Tab') return;
          if (!dialog) return;
          const modalNode = state.dialog
            ? dialog.querySelector('[data-wb-modal="true"]')
            : null;
          const container = modalNode || dialog;
          const active = document.activeElement;
          if (!state.dialog && !container.contains(active)) return;
          const focusable = Array.from(container.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          )).filter((node) => node.getClientRects().length > 0);
          if (focusable.length === 0) {
            event.preventDefault();
            container.focus();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey) {
            if (active === first || active === container || !container.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else if (active === last || !container.contains(active)) {
            event.preventDefault();
            first.focus();
          }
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
            if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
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

      // A page switch can remove the focused task card from the DOM, which
      // drops focus to <body>. Restore it into the dialog without stealing
      // focus from a sidebar navigation button that triggered the switch.
      React.useEffect(() => {
        if (!snap.open) return;
        const dialog = dialogRef.current;
        if (!dialog) return;
        const active = document.activeElement;
        if (active === null || active === document.body || active === document.documentElement) {
          dialog.focus({ preventScroll: true });
        }
      }, [snap.open, snap.page, snap.chatPage]);

      // The host's native 2/3 sidebar-width handle sits below shell.overlay.
      // Mark the document while this overlay (and its modals) are open so the
      // plugin CSS can reach the host handle without touching host sources.
      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined;
        const root = document.documentElement;
        if (snap.open) root.setAttribute('data-wb-overlay-open', '');
        else root.removeAttribute('data-wb-overlay-open');
        if (modalOpen) root.setAttribute('data-wb-modal-open', '');
        else root.removeAttribute('data-wb-modal-open');
        return () => {
          root.removeAttribute('data-wb-overlay-open');
          root.removeAttribute('data-wb-modal-open');
        };
      }, [snap.open, modalOpen]);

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

      React.useEffect(() => {
        if (!snap.shortTasks.length) return;
        let changed = false;
        const next = snap.shortTasks.map((task) => {
          const status = shortTaskStatusCode(task, sessionList, workerMeta);
          if (!status) return task;
          const receipt = shortTaskDerivedReceipt(task, workerMeta);
          if (task.status === status && task.receipt === receipt) return task;
          changed = true;
          return {
            ...task,
            status,
            receipt,
            updatedAt: Date.now(),
          };
        });
        if (changed) setState({ shortTasks: next });
      }, [snap.shortTasks, sessionList, workerMeta]);

      if (!snap.open) return null;

      const pageItem = snap.page === 'control-room' ? null : findLongItem(snap.longProjects, snap.page);
      const isClipPage = Boolean(pageItem && pageItem.kind === 'project'
        && pageItem.uiId === CLIP_UI_ID);
      const clipChatCollapsed = isClipPage && !clipChatOpen;
      // 4区 is driven by chatPage, not page, so short-term tasks and rows
      // switch only the chat target. Long tasks still switch both.
      const chatId = snap.chatPage || snap.page;
      let chatTitle;
      let chatHint = '';
      let chatSessionId = null;
      let chatSessionError = '';
      let chatRetry = null;
      if (chatId === 'control-room') {
        chatTitle = T('wb.chatCurrent');
        chatHint = T('wb.chatControlHint');
      } else {
        const shortTask = findShortTask(snap.shortTasks, chatId);
        if (shortTask) {
          chatTitle = T('wb.chatWorkerNamed', { name: shortTask.name });
          chatSessionId = shortTask.sessionId || null;
          chatHint = T('wb.chatShortHint', { zone: zoneDisplayName(shortTask.targetZone) });
        } else if (chatId === 'dispatcher') {
          const zone = zoneById(snap.activeDispatcherZone) || ZONES[0];
          const zoneName = T(zone.nameKey);
          chatTitle = T('wb.chatDispatcherNamed', { zone: zoneName });
          const mac = snap.dispatchers && snap.dispatchers.mac;
          chatSessionId = mac ? mac.sessionId : null;
          chatHint = T('wb.chatDispatcherHint', { zone: zoneName });
          if (mac && mac.bindingSource === 'owner') {
            const ownerRow = sessionList && sessionList.byId
              ? sessionList.byId[mac.sessionId]
              : null;
            const ownerTitle = ownerRow
              ? (ownerRow.title
                || (ownerRow.projectionValues && ownerRow.projectionValues.title)
                || ownerRow.displayTitle
                || '')
              : '';
            if (ownerTitle) chatTitle = ownerTitle;
          }
          if (!chatSessionId) {
            if (snap.dispatcherError) {
              chatSessionError = T('wb.dispatcherError', { message: snap.dispatcherError });
              chatRetry = () => { void retryMacDispatcher(); };
            } else {
              chatSessionError = T('wb.dispatcherPreparing');
              chatRetry = () => { void ensureMacDispatcher(); };
            }
          }
        } else {
          const item = findLongItem(snap.longProjects, chatId);
          chatTitle = T('wb.chatNamed', { name: displayItemName(item) });
          chatHint = T('wb.chatTaskHint');
          if (item && item.uiId === CONTROL_MAINTENANCE_UI_ID) {
            const maintenanceValue = maintenanceState.value;
            const zone = maintenanceValue && MAINTENANCE_ZONE_IDS.includes(maintenanceValue.currentZone)
              ? maintenanceValue.currentZone
              : null;
            if (zone) {
              const zoneName = zoneDisplayName(zone);
              chatTitle = T('wb.cmChatTitle', { zone: zoneName, name: displayItemName(item) });
              chatHint = T('wb.cmChatHint', { zone: zoneName });
              const binding = maintenanceValue.bindings && maintenanceValue.bindings[zone]
                ? maintenanceValue.bindings[zone]
                : null;
              chatSessionId = binding && binding.sessionId ? binding.sessionId : null;
              if (!chatSessionId) chatSessionError = T('wb.cmChatNoBinding', { zone: zoneName });
            } else if (maintenanceState.phase === 'error' && maintenanceState.error) {
              chatSessionError = T('wb.cmLoadError', { message: maintenanceState.error });
            } else {
              chatSessionError = T('wb.cmChatPreparing');
            }
            chatRetry = () => { maintenanceState.reload(); };
          } else {
            chatSessionId = item && item.mainSessionId ? item.mainSessionId : null;
          }
        }
      }

      let main;
      if (snap.page === 'control-room') main = h(ControlRoom, { snap, workerMeta });
      else if (snap.page === 'dispatcher') main = h(DispatcherPage, { snap, workerMeta });
      else if (pageItem && pageItem.kind === 'project' && pageItem.uiStatus === 'pending') {
        main = h(PendingUiPage, { key: pageItem.id, item: pageItem });
      }
      else if (pageItem && pageItem.kind === 'project' && registeredProjectUi(pageItem.uiId)) {
        const projectUi = registeredProjectUi(pageItem.uiId);
        main = h(projectUi.component, {
          key: pageItem.id,
          item: pageItem,
          modalOpen,
          clipLayout: snap.clipPanels ? snap.clipPanels[pageItem.id] : undefined,
          maintenance: maintenanceState,
          sessionList,
          archivedSessionIds,
          onOpenChat: isClipPage ? () => setClipChatOpen(true) : undefined,
          onOpenSession: (sessionId) => {
            if (!sessionId || !runtime || !runtime.uiWorkspace
              || typeof runtime.uiWorkspace.openSession !== 'function') return;
            closeOverlay();
            runtime.uiWorkspace.openSession(sessionId);
          },
        });
      }
      else main = h(EmptyTaskPage, { item: pageItem });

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

      let modal = null;
      if (snap.dialog) {
        if (snap.dialog.type === 'project') {
          modal = h(ProjectDialog, {
            key: snap.dialog.projectId ? 'project-' + snap.dialog.projectId : 'project-new',
            origin: snap.dialog.origin,
            projectId: snap.dialog.projectId,
            onClose: closeDialog,
          });
        } else if (snap.dialog.type === 'long-picker') {
          modal = h(LongProjectPickerDialog, {
            key: 'long-picker',
            projects: snap.longProjects,
            onClose: closeDialog,
            onPick: (projectId) => setState({
              dialog: { type: 'project', origin: 'edit', projectId },
            }),
          });
        } else if (snap.dialog.type === 'short') {
          modal = h(ShortTaskDialog, { key: 'short', onClose: closeDialog });
        } else if (snap.dialog.type === 'short-remove') {
          modal = h(ShortTaskRemoveDialog, {
            key: 'short-remove-' + snap.dialog.taskId,
            taskId: snap.dialog.taskId,
            onClose: closeDialog,
          });
        } else if (snap.dialog.type === 'upgrade-worker') {
          modal = h(UpgradeWorkerDialog, {
            key: 'upgrade-worker',
            onClose: closeDialog,
          });
        } else if (snap.dialog.type === 'bind') {
          modal = h(BindDialog, {
            key: 'bind-' + snap.dialog.zone,
            zoneId: snap.dialog.zone,
            onClose: closeDialog,
          });
        }
      }

      return h('div', {
        className: 'wb-overlay',
        id: 'wb-overlay-dialog',
        ref: dialogRef,
        tabIndex: -1,
        role: 'dialog',
        'aria-label': T('wb.title'),
        style: { left: (snap.sidebarRight > 0 ? snap.sidebarRight : 0) + 'px' },
      },
        h('div', {
          className: 'wb-shell',
          'aria-hidden': snap.dialog ? 'true' : undefined,
        },
          h('div', { className: 'wb-top' },
            h('div', { className: 'wb-brand' },
              h('span', { className: 'wb-brand-icon', 'aria-hidden': true }, '▦'),
              h('span', null, T('wb.title')),
              h('span', { className: 'wb-pill' }, T('wb.prototype')),
            ),
            (snap.hostStorageError || snap.layoutStorageError)
              ? h('span', {
                  className: 'wb-chip wb-chip-warn',
                  title: snap.hostStorageError || snap.layoutStorageError,
                }, T('wb.hostStorageUnavailable'))
              : null,
            h(ZoneBar, {
              activeZoneId: snap.activeDispatcherZone,
              dispatchers: snap.dispatchers,
            }),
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
            clipChatCollapsed
              ? null
              : h(React.Fragment, null,
                  h(SplitHandle, {
                    orientation: 'vertical',
                    label: T('wb.resizeTeamChat'),
                    onStart: startChatDrag,
                    onDrag: dragChat,
                    onEnd: endChatDrag,
                  }),
                  h(ChatPanel, {
                    pageId: chatId,
                    title: chatTitle,
                    hint: chatHint,
                    panelRef: chatRef,
                    width: chatWidth,
                    sessionId: chatSessionId,
                    sessionError: chatSessionError,
                    onRetry: chatRetry,
                    onCollapse: isClipPage ? () => setClipChatOpen(false) : null,
                    onOpenOfficial: chatSessionId && runtime && runtime.uiWorkspace
                      ? () => {
                          const target = chatSessionId;
                          closeOverlay();
                          runtime.uiWorkspace.openSession(target);
                        }
                      : null,
                  }),
                ),
          ),
        ),
        modal,
      );
    }

    return {
      inject: [
        'slots', 'locale', 'sessions', 'workspaces', 'remote', 'connection',
        'uiSession', 'uiSession.sessionStatus', 'uiWorkspace',
      ],
      apply(ctx) {
        runtime = {
          sessions: ctx.sessions,
          workspaces: ctx.workspaces,
          remote: ctx.remote,
          connection: ctx.connection,
          uiSessionStatus: ctx.uiSession ? ctx.uiSession.sessionStatus : null,
          uiWorkspace: ctx.uiWorkspace,
        };
        hostBootstrapPromise = bootstrapHostStorage();
        void bootstrapLayoutStorage();
        localeT = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'workbench-shell: dictionaries');
        ctx.effect(() => ctx.locale.subscribe(() => bumpRevision()), 'workbench-shell: locale');
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-plugin', 'dsh-workbench-shell');
          style.textContent = css;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'workbench-shell: styles');

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'workbench-shell.sidebar',
          order: 18,
          locale: NS,
        }, WorkbenchSidebar), 'workbench-shell: sidebar section');

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'workbench-shell.overlay',
          order: 100,
          locale: NS,
        }, WorkbenchOverlay), 'workbench-shell: overlay');

        ctx.effect(() => {
          void ensureMacDispatcher();
          return undefined;
        }, 'workbench-shell: bind mac dispatcher');

        ctx.effect(() => {
          if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;
          const onFocus = () => { void syncHostState(); };
          const onVisibility = () => {
            if (document.visibilityState === 'visible') void syncHostState();
          };
          window.addEventListener('focus', onFocus);
          document.addEventListener('visibilitychange', onVisibility);
          const timer = setInterval(() => {
            if (document.visibilityState !== 'hidden') void syncHostState();
          }, 5000);
          return () => {
            window.removeEventListener('focus', onFocus);
            document.removeEventListener('visibilitychange', onVisibility);
            clearInterval(timer);
          };
        }, 'workbench-shell: sync host state');
      },
    };
  },
});
