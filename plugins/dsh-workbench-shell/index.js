/**
 * Host half of the workbench shell.
 *
 * The Host owns durable Workbench metadata through the official storage-domain
 * facility. The Client reads and writes it over an authenticated generic
 * Connection RPC channel, so the records survive page origin/port changes and
 * multiple windows cannot silently overwrite a newer revision.
 */

import { randomUUID } from 'node:crypto'
import { open as openNodeFile, mkdir, readFile, readdir, rename, lstat, realpath, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

const HOST_STATE_CHANNEL = '/workbench-shell'
const HOST_STATE_FORMAT = 'dsh.workbenchShell.host.v1'
const HOST_LAYOUT_FORMAT = 'dsh.workbenchShell.layout.v1'
const HOST_DOMAIN_NAME = 'workbench_shell'
const HOST_DOMAIN_VERSION = 1
const CLIP_PROJECT_ID = 'project-clip-workbench'
const CLIP_PROJECT_NAME = '剪辑'
const CLIP_PROJECT_FOLDER = '/Users/your-user/Movies/剪辑工作台'
const CLIP_PROJECT_UI_ID = 'clip-workbench'
const CLIP_WORKSPACE_TITLE = '剪辑工作台'
const CLIP_PROJECT_SEED_VERSION = 2
const CLIP_MEDIA_ROUTE = '/workbench-clip-media'
const CLIP_MV_UPLOAD_ROUTE = '/workbench-clip-upload'
const CLIP_MV_MAIN_SESSION_ID = 'session-REPLACE-WITH-CLIP-PROJECT-SESSION-ID'
const CLIP_MV_REQUEST_PATH = 'analysis/mv-request.json'
const CLIP_MV_PROMPT_PATH = 'analysis/prompt-plan.json'
const CLIP_MV_ERROR_PATH = 'analysis/mv-error.json'
const CLIP_MV_LYRICS_EXTENSIONS = new Set(['.txt', '.md', '.lrc'])
const CLIP_MV_MAX_BYTES = {
  audio: 512 * 1024 * 1024,
  lyrics: 5 * 1024 * 1024,
  video: 2 * 1024 * 1024 * 1024,
}
const CLIP_MV_UPLOAD_DIRS = {
  audio: 'inbox/audio',
  lyrics: 'inbox/audio',
  video: 'inbox/clips',
}
const CLIP_MEDIA_DIRS = ['inbox', 'clips', 'previews', 'output', 'analysis']
const CLIP_PROJECT_SKIP_NAMES = new Set(['remotion', 'scripts', 'node_modules'])
const CLIP_ROOT_PROJECT_NAME = '根目录'
const CLIP_PROJECT_CACHE_MS = 2000
const WORKBENCH_BACKUP_PROJECT_ID = 'project-workbench-backup'
const WORKBENCH_BACKUP_NAME = '工作台版本库'
const WORKBENCH_BACKUP_FOLDER = '/Users/your-user/Documents/deepseek-harness/github-backup'
const WORKBENCH_BACKUP_UI_ID = 'workbench-backup'
const WORKBENCH_BACKUP_STATE_FILE = 'workbench-backup-state.json'
const WORKBENCH_BACKUP_PUBLIC_URL = 'https://github.com/138b/dsh-workbench'
const WORKBENCH_BACKUP_PRIVATE_URL = 'https://github.com/138b/dsh-workbench-private'
const CLIP_MEDIA_DEPTH = 6
const ACCOUNT_CLIENT_VERSION = '0.3.0-rc.2'
const USAGE_TIME_ZONE = 'Asia/Shanghai'
const USAGE_PEER_WINDOWS_PREFIX = '/Users/your-user/dsh-peers/windows'
const USAGE_PEER_CLOUD_PREFIX = '/Users/your-user/dsh-peers/cloud'
const USAGE_AGGREGATE_TTL_MS = 3000
const CLIP_MEDIA_TYPES = {
  '.mp4': { kind: 'video', mime: 'video/mp4' },
  '.m4v': { kind: 'video', mime: 'video/mp4' },
  '.mov': { kind: 'video', mime: 'video/quicktime' },
  '.webm': { kind: 'video', mime: 'video/webm' },
  '.m4a': { kind: 'audio', mime: 'audio/mp4' },
  '.mp3': { kind: 'audio', mime: 'audio/mpeg' },
  '.wav': { kind: 'audio', mime: 'audio/wav' },
  '.aac': { kind: 'audio', mime: 'audio/aac' },
  '.flac': { kind: 'audio', mime: 'audio/flac' },
  '.ogg': { kind: 'audio', mime: 'audio/ogg' },
  '.jpg': { kind: 'image', mime: 'image/jpeg' },
  '.jpeg': { kind: 'image', mime: 'image/jpeg' },
  '.png': { kind: 'image', mime: 'image/png' },
  '.webp': { kind: 'image', mime: 'image/webp' },
  '.gif': { kind: 'image', mime: 'image/gif' },
}
const CONTROL_MAINTENANCE_SESSION_ID = 'session-REPLACE-WITH-MAC-MAINTENANCE-SESSION-ID'
const CONTROL_MAINTENANCE_PROJECT_ID = 'project-control-maintenance'
const CONTROL_MAINTENANCE_NAME = '控制台维护'
const CONTROL_MAINTENANCE_UI_ID = 'control-maintenance'
const MAINTENANCE_TABLE_KEY = 'state'
const MAINTENANCE_ZONES = ['mac', 'windows', 'cloud']
const LEGACY_MAC_OWNER_SESSION_ID = 'session-REPLACE-WITH-LEGACY-MAC-OWNER-SESSION-ID'
const MAC_OWNER_SESSION_TITLE = '工作台发包人 · Mac'
const MAC_OWNER_SESSION_CWD = '/Users/your-user/Documents/deepseek-harness/default-workspace'
const MAC_OWNER_SEED_VERSION = 2
const PROJECT_COLORS = [
  'var(--dsw-alias-state-business-primary)',
  'var(--dsw-alias-state-warn-primary)',
  'var(--dsw-alias-state-success-primary)',
  'var(--dsw-alias-link)',
]

const EMPTY_PERSISTED_DATA = {
  version: 1,
  longProjects: [],
  longOrder: [],
  shortTasks: [],
  dispatchers: { mac: null, windows: null, cloud: null },
  activeDispatcherZone: 'mac',
}

const INITIAL_HOST_STATE = {
  format: HOST_STATE_FORMAT,
  revision: 0,
  updatedAt: 0,
  data: EMPTY_PERSISTED_DATA,
  localStorageMigratedAt: null,
  ownerSeedVersion: 0,
  clipProjectSeedVersion: 0,
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function validateDispatcherBinding(value) {
  if (value == null) return null
  if (!isPlainObject(value) || typeof value.sessionId !== 'string' || !value.sessionId) {
    throw new Error('dispatchers.mac must be null or an object with a non-empty sessionId')
  }
  return { ...value }
}

function validatePersistedData(value) {
  if (!isPlainObject(value)) throw new Error('persisted data must be an object')
  if (!Array.isArray(value.longProjects)) throw new Error('longProjects must be an array')
  if (!Array.isArray(value.longOrder) || !value.longOrder.every((id) => typeof id === 'string')) {
    throw new Error('longOrder must be an array of strings')
  }
  if (!Array.isArray(value.shortTasks)) throw new Error('shortTasks must be an array')
  if (!isPlainObject(value.dispatchers)) throw new Error('dispatchers must be an object')
  if (typeof value.activeDispatcherZone !== 'string') {
    throw new Error('activeDispatcherZone must be a string')
  }
  const dispatchers = value.dispatchers
  return {
    ...value,
    version: Number.isInteger(value.version) ? value.version : 1,
    longProjects: value.longProjects,
    longOrder: value.longOrder,
    shortTasks: value.shortTasks,
    dispatchers: {
      ...dispatchers,
      mac: validateDispatcherBinding(dispatchers.mac),
      windows: null,
      cloud: null,
    },
  }
}

function validateHostState(value) {
  if (!isPlainObject(value)) throw new Error('host state must be an object')
  if (value.format !== HOST_STATE_FORMAT) throw new Error('unsupported workbench host state format')
  if (!Number.isInteger(value.revision) || value.revision < 0) {
    throw new Error('workbench host state revision must be a non-negative integer')
  }
  if (typeof value.updatedAt !== 'number' || !Number.isFinite(value.updatedAt)) {
    throw new Error('workbench host state updatedAt must be a finite number')
  }
  return {
    format: HOST_STATE_FORMAT,
    revision: value.revision,
    updatedAt: value.updatedAt,
    data: validatePersistedData(value.data),
    localStorageMigratedAt: value.localStorageMigratedAt == null
      ? null
      : (Number.isFinite(value.localStorageMigratedAt) ? value.localStorageMigratedAt : null),
    ownerSeedVersion: Number.isInteger(value.ownerSeedVersion) && value.ownerSeedVersion >= 0
      ? value.ownerSeedVersion
      : 0,
    clipProjectSeedVersion: Number.isInteger(value.clipProjectSeedVersion)
      && value.clipProjectSeedVersion >= 0
      ? value.clipProjectSeedVersion
      : 0,
  }
}

// The storage-domain facility consumes the schema through parse(); safeParse()
// mirrors the zod surface so the spec remains inspectable and rejects null as
// the medium's "never written" sentinel.
const hostStateSchema = {
  parse(value) {
    return validateHostState(value)
  },
  safeParse(value) {
    try {
      return { success: true, data: validateHostState(value) }
    } catch (error) {
      return { success: false, error }
    }
  },
}

function validateUiLayout(value) {
  if (!isPlainObject(value)) throw new Error('ui layout must be an object')
  const pages = {}
  if (isPlainObject(value.pages)) {
    for (const [key, entry] of Object.entries(value.pages)) {
      if (typeof key !== 'string' || !key || !isPlainObject(entry)) continue
      if (!Number.isFinite(entry.chatWidth) || entry.chatWidth <= 0) continue
      pages[key] = { chatWidth: entry.chatWidth }
    }
  }
  const projects = {}
  if (isPlainObject(value.projects)) {
    for (const [key, entry] of Object.entries(value.projects)) {
      if (typeof key !== 'string' || !key || !isPlainObject(entry)) continue
      if (!Number.isFinite(entry.side) || entry.side <= 0) continue
      if (!Number.isFinite(entry.top) || entry.top <= 0) continue
      if (!Number.isFinite(entry.shot) || entry.shot <= 0) continue
      projects[key] = { side: entry.side, top: entry.top, shot: entry.shot }
    }
  }
  const sourceSidebar = isPlainObject(value.sidebar) ? value.sidebar : {}
  return {
    version: 1,
    format: HOST_LAYOUT_FORMAT,
    pages,
    projects,
    sidebar: {
      lowerHeight: Number.isFinite(sourceSidebar.lowerHeight) && sourceSidebar.lowerHeight > 0
        ? sourceSidebar.lowerHeight
        : null,
      pluginHeight: Number.isFinite(sourceSidebar.pluginHeight) && sourceSidebar.pluginHeight > 0
        ? sourceSidebar.pluginHeight
        : null,
    },
    updatedAt: Number.isFinite(value.updatedAt) ? value.updatedAt : Date.now(),
  }
}

function validateMaintenanceBinding(value) {
  if (value == null) return null
  if (!isPlainObject(value) || typeof value.sessionId !== 'string' || !value.sessionId) {
    throw new Error('maintenance binding must be null or an object with a non-empty sessionId')
  }
  return {
    ...value,
    sessionId: value.sessionId,
    role: typeof value.role === 'string' && value.role ? value.role : 'maintainer',
  }
}

function validateMaintenanceLog(value) {
  if (!isPlainObject(value)) throw new Error('maintenance log must be an object')
  if (typeof value.id !== 'string' || !value.id) throw new Error('maintenance log id is required')
  if (typeof value.zone !== 'string' || !MAINTENANCE_ZONES.includes(value.zone)) {
    throw new Error('maintenance log zone must be mac, windows, or cloud')
  }
  const time = Number.isFinite(value.time)
    ? value.time
    : (typeof value.time === 'string' ? Date.parse(value.time) : NaN)
  if (!Number.isFinite(time)) throw new Error('maintenance log time is required')
  if (typeof value.maintainerSessionId !== 'string' || !value.maintainerSessionId) {
    throw new Error('maintenance log maintainerSessionId is required')
  }
  for (const field of ['matter', 'result']) {
    if (typeof value[field] !== 'string' || !value[field].trim()) {
      throw new Error(`maintenance log ${field} is required`)
    }
  }
  for (const field of ['impact', 'details']) {
    if (value[field] != null && typeof value[field] !== 'string') {
      throw new Error(`maintenance log ${field} must be a string`)
    }
  }
  return {
    id: value.id,
    time,
    zone: value.zone,
    maintainerSessionId: value.maintainerSessionId,
    matter: value.matter.trim(),
    result: value.result.trim(),
    impact: typeof value.impact === 'string' ? value.impact : '',
    details: typeof value.details === 'string' ? value.details : '',
  }
}

function validateMaintenanceState(value) {
  if (!isPlainObject(value)) throw new Error('maintenance state must be an object')
  if (typeof value.currentZone !== 'string' || !MAINTENANCE_ZONES.includes(value.currentZone)) {
    throw new Error('maintenance currentZone must be mac, windows, or cloud')
  }
  if (!isPlainObject(value.bindings)) throw new Error('maintenance bindings must be an object')
  if (!Array.isArray(value.logs)) throw new Error('maintenance logs must be an array')
  return {
    version: 1,
    currentZone: value.currentZone,
    bindings: {
      mac: validateMaintenanceBinding(value.bindings.mac),
      windows: validateMaintenanceBinding(value.bindings.windows),
      cloud: validateMaintenanceBinding(value.bindings.cloud),
    },
    logs: value.logs.map(validateMaintenanceLog),
  }
}

const maintenanceSchema = {
  parse(value) {
    return validateMaintenanceState(value)
  },
  safeParse(value) {
    try {
      return { success: true, data: validateMaintenanceState(value) }
    } catch (error) {
      return { success: false, error }
    }
  },
}

const uiLayoutSchema = {
  parse(value) {
    return validateUiLayout(value)
  },
  safeParse(value) {
    try {
      return { success: true, data: validateUiLayout(value) }
    } catch (error) {
      return { success: false, error }
    }
  },
}

const hostDomainSpec = {
  name: HOST_DOMAIN_NAME,
  version: HOST_DOMAIN_VERSION,
  layout: 'single',
  global: {
    schema: hostStateSchema,
    initial: INITIAL_HOST_STATE,
  },
  tables: {
    ui_layouts: { valueSchema: uiLayoutSchema },
    maintenance: { valueSchema: maintenanceSchema },
  },
}

async function ensureClipProjectSeed(ctx, domain) {
  const current = validateHostState(domain.global.get())
  if (current.clipProjectSeedVersion >= CLIP_PROJECT_SEED_VERSION) return
  const data = validatePersistedData(current.data)
  const projects = Array.isArray(data.longProjects) ? data.longProjects : []
  const existing = projects.find((item) => item && (
    item.id === CLIP_PROJECT_ID
    || (item.name === CLIP_PROJECT_NAME && item.folder === CLIP_PROJECT_FOLDER)
  ))
  let nextData = data
  if (!existing) {
    const requestedSessionId = 'session-' + randomUUID()
    const created = await ctx.sessionController.create({
      sessionId: requestedSessionId,
      cwd: CLIP_PROJECT_FOLDER,
      agentPreset: 'standard',
    })
    const mainSessionId = created && typeof created.sessionId === 'string' && created.sessionId
      ? created.sessionId
      : requestedSessionId
    try {
      await ctx.sessionController.rename({
        sessionId: mainSessionId,
        title: CLIP_PROJECT_NAME,
      })
    } catch (error) {
      console.warn('[workbench-shell] clip project session rename failed:', errorMessage(error))
    }
    const now = Date.now()
    const project = {
      id: CLIP_PROJECT_ID,
      kind: 'project',
      name: CLIP_PROJECT_NAME,
      layoutMode: 'default-three',
      folder: CLIP_PROJECT_FOLDER,
      zone: 'mac',
      icon: '剪',
      iconSource: 'name',
      dispatcherPicker: true,
      uiId: CLIP_PROJECT_UI_ID,
      previewUrl: null,
      color: 'var(--dsw-alias-state-business-primary)',
      mainSessionId,
      createdAt: now,
      updatedAt: now,
    }
    const nextProjects = projects
      .filter((item) => !item || item.id !== CLIP_PROJECT_ID)
      .concat(project)
    const longOrder = Array.isArray(data.longOrder) ? data.longOrder.slice() : []
    if (!longOrder.includes(project.id)) longOrder.push(project.id)
    nextData = validatePersistedData({
      ...data,
      longProjects: nextProjects,
      longOrder,
    })
  } else {
    const longOrder = Array.isArray(data.longOrder) ? data.longOrder.slice() : []
    let orderChanged = false
    if (existing.id && !longOrder.includes(existing.id)) {
      longOrder.push(existing.id)
      orderChanged = true
    }
    const changed = existing.uiId !== CLIP_PROJECT_UI_ID
      || existing.dispatcherPicker !== true
      || existing.previewUrl !== null
    if (changed || orderChanged) {
      const migrated = {
        ...existing,
        dispatcherPicker: true,
        uiId: CLIP_PROJECT_UI_ID,
        previewUrl: existing.previewUrl == null ? null : existing.previewUrl,
        updatedAt: changed ? Date.now() : existing.updatedAt,
      }
      nextData = validatePersistedData({
        ...data,
        longProjects: projects.map((item) => (item === existing ? migrated : item)),
        longOrder,
      })
    }
  }
  const next = validateHostState({
    ...current,
    revision: current.revision + 1,
    updatedAt: Date.now(),
    data: nextData,
    clipProjectSeedVersion: CLIP_PROJECT_SEED_VERSION,
  })
  await domain.global.set(next)
}

async function ensureWorkspaceForSession(ctx, { path, sessionId, title }) {
  if (!ctx.workspaceRegistry) throw new Error('workspaceRegistry service unavailable')
  if (typeof path !== 'string' || !path) throw new Error('workspace path required')
  let workspace = await ctx.workspaceRegistry.resolveByPath(path)
  if (!sessionId) {
    if (!workspace) throw new Error('sessionId required before creating a workspace')
    return workspace
  }
  let created = false
  if (!workspace) {
    workspace = await ctx.workspaceRegistry.create(path, title)
    created = true
  }
  const accounted = Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(sessionId)
  if (!accounted) {
    try {
      await workspace.attachSession(sessionId)
    } catch (error) {
      if (created) {
        try {
          const remaining = Array.isArray(workspace.sessionIds) ? workspace.sessionIds : []
          if (remaining.length === 0) await ctx.workspaceRegistry.delete(workspace.id)
        } catch (cleanupError) {
          console.warn('[workbench-shell] failed to remove empty workspace after attach failure:', errorMessage(cleanupError))
        }
      }
      throw error
    }
  }
  return workspace
}

function workbenchBackupProject(data) {
  const projects = Array.isArray(data.longProjects) ? data.longProjects : []
  return projects.find((item) => item && (
    item.id === WORKBENCH_BACKUP_PROJECT_ID
    || (item.name === WORKBENCH_BACKUP_NAME && item.folder === WORKBENCH_BACKUP_FOLDER)
  )) || null
}

/**
 * Create the user-requested real long project "工作台版本库" with its own
 * independent standard main session. This seed never sends a message: the
 * root will dispatch the first backup task after receiving the sessionId.
 */
async function ensureWorkbenchBackupSeed(ctx, domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const projects = Array.isArray(data.longProjects) ? data.longProjects : []
  const existing = workbenchBackupProject(data)
  let mainSessionId = existing && typeof existing.mainSessionId === 'string'
    ? existing.mainSessionId
    : ''
  if (!mainSessionId) {
    await mkdir(WORKBENCH_BACKUP_FOLDER, { recursive: true })
    const created = await ctx.sessionController.create({
      cwd: WORKBENCH_BACKUP_FOLDER,
      agentPreset: 'standard',
    })
    mainSessionId = created && typeof created.sessionId === 'string' ? created.sessionId : ''
    if (!mainSessionId) throw new Error('sessionController.create returned no sessionId')
    await ctx.sessionController.rename({
      sessionId: mainSessionId,
      title: WORKBENCH_BACKUP_NAME,
    })
  }
  // If the independent session already exists but its native title was not
  // persisted (e.g. a previous rename raced the session summary), repair it
  // without sending any message.
  try {
    const list = await ctx.sessionController.list({}, new AbortController().signal)
    const items = list && Array.isArray(list.items) ? list.items : []
    const row = items.find((item) => item && String(item.sessionId) === mainSessionId)
    const currentTitle = await readSessionTitle(ctx, mainSessionId, row)
    if (currentTitle !== WORKBENCH_BACKUP_NAME) {
      await ctx.sessionController.rename({
        sessionId: mainSessionId,
        title: WORKBENCH_BACKUP_NAME,
      })
    }
  } catch (error) {
    console.warn('[workbench-shell] workbench backup session title ensure failed:', errorMessage(error))
  }
  const now = Date.now()
  const longOrder = Array.isArray(data.longOrder) ? data.longOrder.slice() : []
  if (existing && existing.id && existing.id !== WORKBENCH_BACKUP_PROJECT_ID) {
    const oldIndex = longOrder.indexOf(existing.id)
    if (oldIndex >= 0) longOrder.splice(oldIndex, 1)
  }
  if (!longOrder.includes(WORKBENCH_BACKUP_PROJECT_ID)) longOrder.push(WORKBENCH_BACKUP_PROJECT_ID)
  const desired = {
    id: WORKBENCH_BACKUP_PROJECT_ID,
    kind: 'project',
    name: WORKBENCH_BACKUP_NAME,
    layoutMode: existing && existing.layoutMode ? existing.layoutMode : 'default-three',
    folder: WORKBENCH_BACKUP_FOLDER,
    zone: 'mac',
    icon: '库',
    iconSource: 'name',
    dispatcherPicker: existing && typeof existing.dispatcherPicker === 'boolean'
      ? existing.dispatcherPicker
      : true,
    uiId: WORKBENCH_BACKUP_UI_ID,
    uiStatus: 'implemented',
    creationSource: existing && existing.creationSource ? existing.creationSource : 'legacy',
    previewUrl: existing && existing.previewUrl !== undefined ? existing.previewUrl : null,
    color: existing && existing.color
      ? existing.color
      : PROJECT_COLORS[projects.length % PROJECT_COLORS.length],
    mainSessionId,
    createdAt: existing && existing.createdAt ? existing.createdAt : now,
    updatedAt: existing && existing.updatedAt ? existing.updatedAt : now,
  }
  const fieldChanged = !existing || [
    'id', 'kind', 'name', 'layoutMode', 'folder', 'zone', 'icon', 'iconSource',
    'dispatcherPicker', 'uiId', 'uiStatus', 'creationSource', 'previewUrl', 'color',
    'mainSessionId',
  ].some((key) => existing[key] !== desired[key])
  if (existing && !fieldChanged && longOrder.includes(WORKBENCH_BACKUP_PROJECT_ID)) return
  const project = { ...(existing || {}), ...desired, updatedAt: now }
  const nextProjects = existing
    ? projects.map((item) => (item === existing ? project : item))
    : projects.concat(project)
  const nextData = validatePersistedData({
    ...data,
    longProjects: nextProjects,
    longOrder,
  })
  const next = validateHostState({
    ...current,
    revision: current.revision + 1,
    updatedAt: now,
    data: nextData,
  })
  await domain.global.set(next)
}

async function ensureWorkbenchBackupWorkspace(ctx, domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const project = workbenchBackupProject(data)
  if (!project || !project.mainSessionId) return
  await ensureWorkspaceForSession(ctx, {
    path: WORKBENCH_BACKUP_FOLDER,
    sessionId: project.mainSessionId,
    title: WORKBENCH_BACKUP_NAME,
  })
}

async function ensureClipWorkspace(ctx, domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const project = (Array.isArray(data.longProjects) ? data.longProjects : []).find((item) => (
    item && (item.id === CLIP_PROJECT_ID
      || (item.name === CLIP_PROJECT_NAME && item.folder === CLIP_PROJECT_FOLDER))
  ))
  if (!project || !project.folder || !project.mainSessionId) return
  await ensureWorkspaceForSession(ctx, {
    path: project.folder,
    sessionId: project.mainSessionId,
    title: CLIP_WORKSPACE_TITLE,
  })
}

function clipMediaTypeForPath(filePath) {
  return CLIP_MEDIA_TYPES[path.extname(String(filePath || '')).toLowerCase()] || null
}

function clipMediaUrl(relativePath, projectRelative) {
  return CLIP_MEDIA_ROUTE + '/'
    + String(relativePath).split('/').map(encodeURIComponent).join('/')
    + '?project=' + encodeURIComponent(projectRelative || '')
}

function clipMediaSegments(relativePath) {
  if (typeof relativePath !== 'string' || !relativePath) return null
  const normalized = relativePath.replace(/\\/g, '/')
  if (normalized.startsWith('/')) return null
  const segments = normalized.split('/')
  if (segments.length < 2) return null
  for (const segment of segments) {
    if (!segment || segment === '.' || segment === '..' || segment.includes('\0')) return null
  }
  if (!CLIP_MEDIA_DIRS.includes(segments[0])) return null
  if (!clipMediaTypeForPath(segments[segments.length - 1])) return null
  return segments
}

function clipMediaProjectRoot(projectRelative) {
  if (projectRelative == null || projectRelative === '') return path.resolve(CLIP_PROJECT_FOLDER)
  if (typeof projectRelative !== 'string') return null
  if (projectRelative === '.' || projectRelative === '..' || projectRelative.startsWith('.')
    || projectRelative.includes('/') || projectRelative.includes('\\') || projectRelative.includes('\0')
    || projectRelative.startsWith('/')) return null
  const root = path.resolve(CLIP_PROJECT_FOLDER)
  const resolved = path.resolve(root, projectRelative)
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null
  return resolved
}

function clipMediaAbsolutePath(relativePath, projectRelative) {
  const segments = clipMediaSegments(relativePath)
  if (!segments) return null
  const projectRoot = clipMediaProjectRoot(projectRelative)
  if (!projectRoot) return null
  const resolved = path.resolve(projectRoot, ...segments)
  if (resolved !== projectRoot && !resolved.startsWith(projectRoot + path.sep)) return null
  return resolved
}

async function clipProjectHasStructure(absolutePath) {
  let entries
  try {
    entries = await readdir(absolutePath, { withFileTypes: true })
  } catch (error) {
    return false
  }
  return entries.some((entry) => entry.isDirectory() && CLIP_MEDIA_DIRS.includes(entry.name))
}

async function listClipProjects() {
  const root = {
    name: CLIP_ROOT_PROJECT_NAME,
    relativePath: '',
    absolutePath: path.resolve(CLIP_PROJECT_FOLDER),
    root: true,
  }
  const result = [root]
  let entries
  try {
    entries = await readdir(CLIP_PROJECT_FOLDER, { withFileTypes: true })
  } catch (error) {
    return result
  }
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.isSymbolicLink()) continue
    if (entry.name.startsWith('.')) continue
    if (CLIP_MEDIA_DIRS.includes(entry.name)) continue
    if (CLIP_PROJECT_SKIP_NAMES.has(entry.name)) continue
    const absolutePath = path.join(CLIP_PROJECT_FOLDER, entry.name)
    if (!(await clipProjectHasStructure(absolutePath))) continue
    result.push({
      name: entry.name,
      relativePath: entry.name,
      absolutePath,
      root: false,
    })
  }
  return result
}

async function collectClipMedia(projectRoot, projectRelative, relativeDir, depth, result, seenInodes) {
  const directory = path.join(projectRoot, ...relativeDir.split('/'))
  let entries
  try {
    entries = await readdir(directory, { withFileTypes: true })
  } catch (error) {
    return
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    if (entry.isSymbolicLink()) continue
    const relativePath = relativeDir + '/' + entry.name
    const absolutePath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      if (CLIP_PROJECT_SKIP_NAMES.has(entry.name)) continue
      if (depth < CLIP_MEDIA_DEPTH) {
        await collectClipMedia(projectRoot, projectRelative, relativePath, depth + 1, result, seenInodes)
      }
      continue
    }
    if (!entry.isFile()) continue
    const type = clipMediaTypeForPath(entry.name)
    if (!type) continue
    let stat
    try {
      stat = await lstat(absolutePath)
    } catch (error) {
      continue
    }
    if (!stat.isFile() || stat.isSymbolicLink()) continue
    const inodeKey = String(stat.dev) + ':' + String(stat.ino)
    if (seenInodes.has(inodeKey)) continue
    seenInodes.add(inodeKey)
    result.push({
      path: relativePath,
      name: entry.name,
      dir: relativeDir.split('/')[0],
      kind: type.kind,
      mime: type.mime,
      ext: path.extname(entry.name).toLowerCase(),
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      url: clipMediaUrl(relativePath, projectRelative),
    })
  }
}

async function scanClipMedia(project) {
  const result = []
  const seenInodes = new Set()
  for (const directory of CLIP_MEDIA_DIRS) {
    await collectClipMedia(project.absolutePath, project.relativePath, directory, 1, result, seenInodes)
  }
  const order = new Map(CLIP_MEDIA_DIRS.map((directory, index) => [directory, index]))
  result.sort((left, right) => (
    (order.get(left.dir) - order.get(right.dir))
    || (right.mtimeMs - left.mtimeMs)
    || left.name.localeCompare(right.name)
  ))
  return result
}

let clipCurrentCache = { at: 0, value: null }
const clipEditPlanCache = new Map()

async function resolveCurrentClipProject(force) {
  const now = Date.now()
  if (!force && clipCurrentCache.value && now - clipCurrentCache.at < CLIP_PROJECT_CACHE_MS) {
    return clipCurrentCache.value
  }
  const candidates = await listClipProjects()
  const scanned = []
  for (const candidate of candidates) {
    const files = await scanClipMedia(candidate)
    let lastMediaAt = 0
    for (const file of files) lastMediaAt = Math.max(lastMediaAt, Number(file.mtimeMs) || 0)
    scanned.push({ ...candidate, files, lastMediaAt })
  }
  const withMedia = scanned.filter((candidate) => candidate.lastMediaAt > 0)
  withMedia.sort((left, right) => (
    (right.lastMediaAt - left.lastMediaAt)
    || (Number(left.root) - Number(right.root))
    || left.name.localeCompare(right.name)
  ))
  const selected = withMedia[0] || scanned.find((candidate) => candidate.root) || scanned[0]
  const value = {
    current: {
      name: selected.name,
      relativePath: selected.relativePath,
      absolutePath: selected.absolutePath,
      root: selected.root,
      lastMediaAt: selected.lastMediaAt,
      mediaCount: selected.files.length,
    },
    files: selected.files,
    preview: clipPreviewCandidate(selected.files),
  }
  clipCurrentCache = { at: now, value }
  return value
}

async function readClipEditPlan(project) {
  const relativePath = 'analysis/edit-plan.json'
  const absolutePath = path.join(project.absolutePath, 'analysis', 'edit-plan.json')
  const cacheKey = project.relativePath || ''
  const cached = clipEditPlanCache.get(cacheKey) || null
  const stale = (error) => cached
    ? {
        status: 'stale',
        path: relativePath,
        plan: cached.plan,
        mtimeMs: cached.mtimeMs,
        readAt: cached.readAt,
        error: errorMessage(error),
      }
    : {
        status: 'error',
        path: relativePath,
        plan: null,
        mtimeMs: null,
        readAt: null,
        error: errorMessage(error),
      }
  let stat
  try {
    stat = await lstat(absolutePath)
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return {
        status: 'missing',
        path: relativePath,
        plan: null,
        mtimeMs: null,
        readAt: Date.now(),
        error: '',
      }
    }
    return stale(error)
  }
  if (!stat.isFile() || stat.isSymbolicLink()) {
    return stale(new Error('analysis/edit-plan.json is not a regular file'))
  }
  let text
  try {
    text = await readFile(absolutePath, 'utf8')
  } catch (error) {
    return stale(error)
  }
  let plan
  try {
    plan = JSON.parse(text)
  } catch (error) {
    return stale(new Error('无法解析 analysis/edit-plan.json: ' + errorMessage(error)))
  }
  if (!plan || typeof plan !== 'object'
    || !Array.isArray(plan.shots)
    || !Array.isArray(plan.subtitle_cues)
    || !Array.isArray(plan.clips)
    || !plan.audio_excerpt
    || !plan.output) {
    return stale(new Error('analysis/edit-plan.json 缺少 shots/subtitle_cues/clips/audio_excerpt/output'))
  }
  const readAt = Date.now()
  clipEditPlanCache.set(cacheKey, {
    plan,
    mtimeMs: Number.isFinite(stat.mtimeMs) ? stat.mtimeMs : null,
    readAt,
  })
  return {
    status: 'ready',
    path: relativePath,
    plan,
    mtimeMs: Number.isFinite(stat.mtimeMs) ? stat.mtimeMs : null,
    readAt,
    error: '',
  }
}

function clipMvSafeTitle(value, fallback) {
  const text = String(value == null ? '' : value).trim()
  return text || fallback
}

function clipMvSafeDirName(value, fallback) {
  let name = String(value == null ? '' : value).trim()
    .replace(/[\u0000-\u001f\u007f/\\:*?"<>|]/g, '-')
    .replace(/\.\.+/g, '.')
    .replace(/^[.\s]+|[.\s]+$/g, '')
  if (!name) name = fallback
  if (CLIP_MEDIA_DIRS.includes(name) || CLIP_PROJECT_SKIP_NAMES.has(name)) name = fallback
  name = Array.from(name).slice(0, 60).join('').replace(/[.\s]+$/g, '')
  return name || fallback
}

function clipMvSafeUploadName(value, fallback) {
  let name = path.basename(String(value == null ? '' : value).trim())
    .replace(/[\u0000-\u001f\u007f/\\]/g, '-')
    .replace(/^\.+/, '')
  if (!name || name === '.' || name === '..') name = fallback
  const ext = path.extname(name)
  const stem = Array.from(name.slice(0, name.length - ext.length)).slice(0, 100).join('')
  name = (stem || 'file') + ext
  return name
}

function clipMvExt(name) {
  return path.extname(String(name || '')).toLowerCase()
}

function clipMvIsAudio(name) {
  const type = clipMediaTypeForPath(name)
  return Boolean(type && type.kind === 'audio')
}

function clipMvIsVideo(name) {
  const type = clipMediaTypeForPath(name)
  return Boolean(type && type.kind === 'video')
}

function clipMvIsLyrics(name) {
  return CLIP_MV_LYRICS_EXTENSIONS.has(clipMvExt(name))
}

async function clipMvUniqueProject(name) {
  const root = path.resolve(CLIP_PROJECT_FOLDER)
  let candidate = name
  for (let index = 2; index < 1000; index += 1) {
    const absolute = path.join(root, candidate)
    try {
      await lstat(absolute)
    } catch (error) {
      if (error && error.code === 'ENOENT') return { name: candidate, absolutePath: absolute }
      throw error
    }
    candidate = name + '-' + index
  }
  throw new Error('too many MV project name collisions')
}

async function clipMvReadJson(project, relativePath, validate) {
  const absolutePath = path.join(project.absolutePath, ...relativePath.split('/'))
  let stat
  try {
    stat = await lstat(absolutePath)
  } catch (error) {
    return {
      status: error && error.code === 'ENOENT' ? 'missing' : 'error',
      path: relativePath,
      data: null,
      mtimeMs: null,
      error: error && error.code === 'ENOENT' ? '' : errorMessage(error),
    }
  }
  if (!stat.isFile() || stat.isSymbolicLink()) {
    return { status: 'error', path: relativePath, data: null, mtimeMs: null, error: 'not a regular file' }
  }
  let text
  try {
    text = await readFile(absolutePath, 'utf8')
  } catch (error) {
    return { status: 'error', path: relativePath, data: null, mtimeMs: null, error: errorMessage(error) }
  }
  let data
  try {
    data = JSON.parse(text)
  } catch (error) {
    return { status: 'error', path: relativePath, data: null, mtimeMs: stat.mtimeMs, error: errorMessage(error) }
  }
  if (validate && !validate(data)) {
    return { status: 'error', path: relativePath, data: null, mtimeMs: stat.mtimeMs, error: 'invalid JSON shape' }
  }
  return {
    status: 'ready',
    path: relativePath,
    data,
    mtimeMs: Number.isFinite(stat.mtimeMs) ? stat.mtimeMs : null,
    error: '',
  }
}

async function clipMvReadRequest(project) {
  const state = await clipMvReadJson(project, CLIP_MV_REQUEST_PATH,
    (data) => data && typeof data === 'object' && data.version === 1 && typeof data.project === 'string')
  return state
}

async function clipMvReadPrompt(project) {
  return clipMvReadJson(project, CLIP_MV_PROMPT_PATH,
    (data) => data && typeof data === 'object' && (
      Array.isArray(data.segments)
      || Array.isArray(data.keywords)
      || typeof data.prompt === 'string'
    ))
}

async function clipMvReadError(project) {
  return clipMvReadJson(project, CLIP_MV_ERROR_PATH,
    (data) => data && typeof data === 'object')
}

async function clipMvWriteRequest(project, request) {
  const analysis = path.join(project.absolutePath, 'analysis')
  await mkdir(analysis, { recursive: true })
  const absolutePath = path.join(project.absolutePath, ...CLIP_MV_REQUEST_PATH.split('/'))
  await writeFile(absolutePath, JSON.stringify(request, null, 2) + '\n', 'utf8')
}

function clipMvTriggerField(stage) {
  if (stage === 'prompt') return 'promptRequestedAt'
  if (stage === 'edit') return 'editRequestedAt'
  if (stage === 'export') return 'exportRequestedAt'
  return null
}

function clipMvTriggerMessage(stage, absolutePath) {
  if (stage === 'prompt') return '【MV流水线｜提示词方案】项目目录：' + absolutePath
  if (stage === 'edit') return '【MV流水线｜自动剪辑】项目目录：' + absolutePath
  if (stage === 'export') return '【MV流水线｜正式导出】项目目录：' + absolutePath
  return ''
}

async function clipMvTrigger(ctx, project, request, stage) {
  const field = clipMvTriggerField(stage)
  if (!field) throw new Error('unknown MV pipeline stage')
  if (!ctx.sessionController || typeof ctx.sessionController.prompt !== 'function') {
    throw new Error('sessionController.prompt service unavailable')
  }
  const pipeline = request.pipeline && typeof request.pipeline === 'object' ? request.pipeline : {}
  if (pipeline[field]) return { triggered: false, duplicate: true, field }
  const message = clipMvTriggerMessage(stage, project.absolutePath)
  const requestId = 'mv-' + stage + '-' + randomUUID()
  await ctx.sessionController.prompt({
    requestId,
    sessionId: CLIP_MV_MAIN_SESSION_ID,
    mode: 'queue',
    content: [{ type: 'text', text: message }],
    clientTimeZone: 'Asia/Shanghai',
  }, new AbortController().signal)
  request.pipeline = {
    ...pipeline,
    [field]: new Date().toISOString(),
    [stage + 'TriggerError']: null,
  }
  await clipMvWriteRequest(project, request)
  return { triggered: true, duplicate: false, field, message }
}

async function clipMvMaybePrompt(ctx, project) {
  const requestState = await clipMvReadRequest(project)
  if (requestState.status !== 'ready') return { triggered: false, reason: 'request missing' }
  const request = requestState.data
  const pipeline = request.pipeline && typeof request.pipeline === 'object' ? request.pipeline : {}
  if (pipeline.promptRequestedAt) return { triggered: false, duplicate: true }
  const promptState = await clipMvReadPrompt(project)
  if (promptState.status === 'ready') return { triggered: false, promptPlanExists: true }
  const audioPath = typeof request.audio === 'string' && request.audio
    ? path.join(project.absolutePath, ...request.audio.split('/'))
    : ''
  if (!audioPath) return { triggered: false, reason: 'audio path missing' }
  try {
    const stat = await lstat(audioPath)
    if (!stat.isFile() || stat.isSymbolicLink()) return { triggered: false, reason: 'audio not uploaded' }
  } catch (error) {
    return { triggered: false, reason: 'audio not uploaded' }
  }
  if (request.lyrics) {
    const lyricsPath = path.join(project.absolutePath, ...String(request.lyrics).split('/'))
    try {
      const stat = await lstat(lyricsPath)
      if (!stat.isFile() || stat.isSymbolicLink()) return { triggered: false, reason: 'lyrics not uploaded' }
    } catch (error) {
      return { triggered: false, reason: 'lyrics not uploaded' }
    }
  }
  return clipMvTrigger(ctx, project, request, 'prompt')
}

function clipMvTarget(raw) {
  const mode = raw && raw.mode ? String(raw.mode) : 'full'
  if (mode === 'full') return { mode: 'full', startSec: 0, endSec: null }
  // 60s is an AI-selected highlight window: no explicit 0–60 range.
  if (mode === '60s') return { mode: '60s', startSec: 0, endSec: null }
  if (mode === 'trim') {
    const startSec = Number(raw && raw.startSec)
    const endSec = Number(raw && raw.endSec)
    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || startSec < 0 || endSec <= startSec) {
      throw new Error('trim target must have 0 <= startSec < endSec')
    }
    return { mode: 'trim', startSec, endSec }
  }
  throw new Error('unsupported target mode')
}

async function clipMvCreate(payload) {
  if (!payload || typeof payload !== 'object') return rpcError('workbench/mv-invalid', 'invalid MV request')
  const title = String(payload.title == null ? '' : payload.title).trim()
  const audioName = clipMvSafeUploadName(payload.audioName, 'audio.wav')
  const lyricsName = payload.lyricsName ? clipMvSafeUploadName(payload.lyricsName, 'lyrics.txt') : null
  if (!clipMvIsAudio(audioName)) return rpcError('workbench/mv-invalid', 'audio file type is not allowed')
  if (lyricsName && !clipMvIsLyrics(lyricsName)) {
    return rpcError('workbench/mv-invalid', 'lyrics file type is not allowed')
  }
  let target
  try {
    target = clipMvTarget(payload.target)
  } catch (error) {
    return rpcError('workbench/mv-invalid', errorMessage(error))
  }
  const now = new Date()
  const fallback = 'MV-' + now.toISOString().slice(0, 10).replace(/-/g, '')
  const base = clipMvSafeDirName(
    title || audioName.replace(/\.[^.]+$/, '') || fallback,
    fallback,
  )
  let unique
  try {
    unique = await clipMvUniqueProject(base)
    await mkdir(path.join(unique.absolutePath, 'inbox', 'audio'), { recursive: true })
    await mkdir(path.join(unique.absolutePath, 'inbox', 'clips'), { recursive: true })
    await mkdir(path.join(unique.absolutePath, 'analysis'), { recursive: true })
  } catch (error) {
    return rpcError('workbench/mv-create-failed', errorMessage(error))
  }
  const draftId = randomUUID()
  const request = {
    version: 1,
    project: unique.name,
    title: clipMvSafeTitle(title, audioName.replace(/\.[^.]+$/, '')),
    audio: 'inbox/audio/' + audioName,
    lyrics: lyricsName ? 'inbox/audio/' + lyricsName : null,
    target,
    aspectRatio: '16:9',
    resolution: { width: 1920, height: 1080 },
    fps: 24,
    createdAt: now.toISOString(),
    draftId,
    pipeline: {},
  }
  const project = {
    name: unique.name,
    relativePath: unique.name,
    absolutePath: unique.absolutePath,
    root: false,
  }
  try {
    await clipMvWriteRequest(project, request)
  } catch (error) {
    return rpcError('workbench/mv-create-failed', errorMessage(error))
  }
  return { ok: true, value: { project: unique.name, draftId, request } }
}

async function clipMvProjectFromPayload(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('invalid MV project request')
  const projectName = typeof payload.project === 'string' ? payload.project : ''
  const draftId = typeof payload.draftId === 'string' ? payload.draftId : ''
  if (!projectName || !draftId) throw new Error('project and draftId are required')
  const absolutePath = clipMediaProjectRoot(projectName)
  if (!absolutePath) throw new Error('invalid project path')
  const project = { name: projectName, relativePath: projectName, absolutePath, root: false }
  const requestState = await clipMvReadRequest(project)
  if (requestState.status !== 'ready') throw new Error('MV request not found')
  if (String(requestState.data.draftId || '') !== draftId) throw new Error('invalid MV draft')
  return { project, request: requestState.data }
}

async function clipMvCreateInfo(ctx, project, files, preview, editPlan, status) {
  const requestState = await clipMvReadRequest(project)
  if (requestState.status !== 'ready') {
    return { kind: 'existing', stage: 'existing', request: null, promptPlan: null, error: null }
  }
  const request = requestState.data
  const promptState = await clipMvReadPrompt(project)
  const errorState = await clipMvReadError(project)
  const videos = files.filter((file) => file.dir === 'inbox' && file.kind === 'video')
  const outputs = files.filter((file) => file.dir === 'output' && file.kind === 'video')
  const pipeline = request.pipeline && typeof request.pipeline === 'object' ? request.pipeline : {}
  const promptPlanReady = promptState.status === 'ready'
  const errorReady = errorState.status === 'ready'
  const editPlanReady = Boolean(editPlan && editPlan.plan)
  let stage = 'waiting-upload'
  if (errorReady) stage = 'error'
  else if (outputs.length > 0) stage = 'done'
  else if (pipeline.exportRequestedAt) stage = 'exporting'
  else if (preview) stage = 'preview-ready'
  else if (pipeline.editRequestedAt || editPlanReady) stage = 'editing'
  else if (promptPlanReady) stage = videos.length > 0 ? 'waiting-confirm' : 'waiting-videos'
  else if (pipeline.promptRequestedAt) stage = 'analyzing'
  const mainSession = status ? {
    phase: status.phase,
    running: Boolean(status.running),
    title: status.title || null,
    updatedAt: status.updatedAt || null,
  } : null
  return {
    kind: 'mv',
    stage,
    title: request.title || null,
    target: request.target || null,
    audio: request.audio || null,
    lyrics: request.lyrics || null,
    draftId: request.draftId || null,
    request,
    pipeline,
    promptPlan: promptState.status === 'ready' ? promptState.data : null,
    promptPlanStatus: promptState.status,
    promptPlanError: promptState.error || '',
    error: errorState.status === 'ready' ? errorState.data : null,
    videos: videos.map((file) => ({ path: file.path, name: file.name, size: file.size, kind: file.kind })),
    outputs: outputs.map((file) => ({ path: file.path, name: file.name, size: file.size })),
    preview: preview ? { path: preview.path, name: preview.name, dir: preview.dir, source: preview.source } : null,
    mainSession,
    canConfirm: promptPlanReady && videos.length > 0 && !pipeline.editRequestedAt
      && !editPlanReady && !preview && !errorReady,
    canExport: Boolean(preview) && outputs.length === 0 && !pipeline.exportRequestedAt && !errorReady,
  }
}

async function clipMvConfirm(ctx, payload) {
  let state
  try {
    state = await clipMvProjectFromPayload(payload)
  } catch (error) {
    return rpcError('workbench/mv-invalid', errorMessage(error))
  }
  const { project, request } = state
  const promptState = await clipMvReadPrompt(project)
  if (promptState.status !== 'ready') {
    return rpcError('workbench/mv-prompt-missing', 'prompt plan is not available')
  }
  const files = await scanClipMedia(project)
  const videos = files.filter((file) => file.dir === 'inbox' && file.kind === 'video')
  if (videos.length === 0) return rpcError('workbench/mv-videos-missing', 'no uploaded videos')
  if (request.pipeline && request.pipeline.editRequestedAt) {
    return { ok: true, value: { triggered: false, duplicate: true } }
  }
  try {
    const result = await clipMvTrigger(ctx, project, request, 'edit')
    return { ok: true, value: result }
  } catch (error) {
    return rpcError('workbench/mv-trigger-failed', errorMessage(error))
  }
}

async function clipMvExport(ctx, payload) {
  let state
  try {
    state = await clipMvProjectFromPayload(payload)
  } catch (error) {
    return rpcError('workbench/mv-invalid', errorMessage(error))
  }
  const { project, request } = state
  const files = await scanClipMedia(project)
  const preview = clipPreviewCandidate(files)
  const outputs = files.filter((file) => file.dir === 'output' && file.kind === 'video')
  if (outputs.length > 0) return { ok: true, value: { triggered: false, done: true } }
  if (!preview) return rpcError('workbench/mv-preview-missing', 'preview is not available')
  if (request.pipeline && request.pipeline.exportRequestedAt) {
    return { ok: true, value: { triggered: false, duplicate: true } }
  }
  try {
    const result = await clipMvTrigger(ctx, project, request, 'export')
    return { ok: true, value: result }
  } catch (error) {
    return rpcError('workbench/mv-trigger-failed', errorMessage(error))
  }
}

function clipPreviewCandidate(files) {
  const previews = files
    .filter((file) => file.dir === 'previews' && file.kind === 'video')
    .sort((left, right) => right.mtimeMs - left.mtimeMs)
  const outputs = files
    .filter((file) => file.dir === 'output' && file.kind === 'video')
    .sort((left, right) => right.mtimeMs - left.mtimeMs)
  const chosen = previews[0] || outputs[0]
  if (!chosen) return null
  return {
    ...chosen,
    source: chosen.dir === 'previews' ? 'preview' : 'output',
  }
}

function parseClipRange(value, size) {
  if (typeof value !== 'string') return null
  const match = /^bytes=(\d*)-(\d*)$/.exec(value.trim())
  if (!match) return null
  if (!match[1] && !match[2]) return null
  let start
  let end
  if (!match[1]) {
    const suffix = Number(match[2])
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null
    start = Math.max(0, size - suffix)
    end = size - 1
  } else {
    start = Number(match[1])
    end = match[2] ? Number(match[2]) : size - 1
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) return null
  }
  if (start < 0 || start >= size || end < start) return null
  return { start, end: Math.min(end, size - 1) }
}

async function serveClipMediaRequest(request, peer) {
  if (!peer || !peer.principal || peer.principal.kind !== 'owner') {
    return new Response('forbidden', {
      status: 403,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('method not allowed', {
      status: 405,
      headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' },
    })
  }
  let requestUrl
  let pathname
  try {
    requestUrl = new URL(request.url)
    pathname = decodeURIComponent(requestUrl.pathname)
  } catch (error) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!pathname.startsWith(CLIP_MEDIA_ROUTE + '/')) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  const relativePath = pathname.slice(CLIP_MEDIA_ROUTE.length + 1)
  const resolved = await resolveCurrentClipProject()
  const projectRelative = requestUrl.searchParams.has('project')
    ? (requestUrl.searchParams.get('project') || '')
    : resolved.current.relativePath
  if (projectRelative !== resolved.current.relativePath) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!resolved.files.some((file) => file.path === relativePath)) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  const absolutePath = clipMediaAbsolutePath(relativePath, resolved.current.relativePath)
  const type = clipMediaTypeForPath(relativePath)
  if (!absolutePath || !type) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  let stat
  try {
    stat = await lstat(absolutePath)
  } catch (error) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!stat.isFile() || stat.isSymbolicLink()) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  try {
    const projectRoot = clipMediaProjectRoot(resolved.current.relativePath)
    if (!projectRoot) {
      return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
    }
    const rootReal = await realpath(projectRoot)
    const fileReal = await realpath(absolutePath)
    if (fileReal !== rootReal && !fileReal.startsWith(rootReal + path.sep)) {
      return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
    }
  } catch (error) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  const size = stat.size
  const rangeHeader = request.headers.get('range')
  let range = null
  let status = 200
  if (rangeHeader) {
    range = parseClipRange(rangeHeader, size)
    if (!range) {
      return new Response(null, {
        status: 416,
        headers: {
          'Content-Range': `bytes */${size}`,
          'Cache-Control': 'no-store',
        },
      })
    }
    status = 206
  }
  const start = range ? range.start : 0
  const end = range ? range.end : Math.max(0, size - 1)
  const length = size === 0 ? 0 : (end - start + 1)
  const headers = {
    'Content-Type': type.mime,
    'Content-Length': String(length),
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store',
    'Cross-Origin-Resource-Policy': 'same-origin',
  }
  if (status === 206) headers['Content-Range'] = `bytes ${start}-${end}/${size}`
  if (request.method === 'HEAD' || length === 0) {
    return new Response(null, { status, headers })
  }
  try {
    const handle = await openNodeFile(absolutePath, 'r')
    try {
      const buffer = Buffer.alloc(length)
      await handle.read(buffer, 0, length, start)
      return new Response(buffer, { status, headers })
    } finally {
      await handle.close()
    }
  } catch (error) {
    return new Response('not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
}

async function serveClipUploadRequest(ctx, request, peer) {
  if (!peer || !peer.principal || peer.principal.kind !== 'owner') {
    return new Response('forbidden', { status: 403, headers: { 'Cache-Control': 'no-store' } })
  }
  if (request.method !== 'POST') {
    return new Response('method not allowed', { status: 405, headers: { 'Cache-Control': 'no-store' } })
  }
  let requestUrl
  try {
    requestUrl = new URL(request.url)
  } catch (error) {
    return new Response('bad request', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const projectName = requestUrl.searchParams.get('project') || ''
  const draftId = requestUrl.searchParams.get('draftId') || ''
  const kind = requestUrl.searchParams.get('kind') || ''
  const rawName = requestUrl.searchParams.get('name') || ''
  if (!projectName || !draftId || !['audio', 'lyrics', 'video'].includes(kind)) {
    return new Response('bad request', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const absolutePath = clipMediaProjectRoot(projectName)
  if (!absolutePath) {
    return new Response('invalid project', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const project = { name: projectName, relativePath: projectName, absolutePath, root: false }
  const requestState = await clipMvReadRequest(project)
  if (requestState.status !== 'ready' || String(requestState.data.draftId || '') !== draftId) {
    return new Response('project is not an active MV draft', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  const mvRequest = requestState.data
  const name = clipMvSafeUploadName(rawName, '')
  if (!name) {
    return new Response('invalid file name', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  if (kind === 'audio') {
    if (!clipMvIsAudio(name)) return new Response('audio type not allowed', { status: 415, headers: { 'Cache-Control': 'no-store' } })
    if (mvRequest.audio !== 'inbox/audio/' + name) {
      return new Response('audio name does not match MV request', { status: 400, headers: { 'Cache-Control': 'no-store' } })
    }
  } else if (kind === 'lyrics') {
    if (!clipMvIsLyrics(name)) return new Response('lyrics type not allowed', { status: 415, headers: { 'Cache-Control': 'no-store' } })
    if (!mvRequest.lyrics || mvRequest.lyrics !== 'inbox/audio/' + name) {
      return new Response('lyrics name does not match MV request', { status: 400, headers: { 'Cache-Control': 'no-store' } })
    }
  } else {
    if (!clipMvIsVideo(name)) return new Response('video type not allowed', { status: 415, headers: { 'Cache-Control': 'no-store' } })
  }
  const targetRelDir = CLIP_MV_UPLOAD_DIRS[kind]
  const targetDir = path.join(project.absolutePath, ...targetRelDir.split('/'))
  const targetPath = path.join(targetDir, name)
  if (targetPath !== path.join(targetDir, path.basename(name))) {
    return new Response('invalid target path', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const maxBytes = CLIP_MV_MAX_BYTES[kind]
  const contentLength = Number(request.headers.get('content-length') || '')
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return new Response('file too large', { status: 413, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!request.body) {
    return new Response('file body missing', { status: 400, headers: { 'Cache-Control': 'no-store' } })
  }
  const tempPath = path.join(targetDir, '.' + name + '.upload-' + randomUUID())
  let handle = null
  let size = 0
  try {
    await mkdir(targetDir, { recursive: true })
    handle = await openNodeFile(tempPath, 'w')
    const reader = request.body.getReader()
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      size += value.byteLength
      if (size > maxBytes) {
        await reader.cancel().catch(() => {})
        throw new Error('file exceeds size limit')
      }
      await handle.write(value)
    }
    await handle.close()
    handle = null
    await rename(tempPath, targetPath)
  } catch (error) {
    try {
      if (handle) await handle.close()
    } catch (closeError) {
      // ignore cleanup failure
    }
    await unlink(tempPath).catch(() => {})
    return new Response(errorMessage(error), { status: 413, headers: { 'Cache-Control': 'no-store' } })
  }
  let trigger = null
  if (kind === 'audio' || kind === 'lyrics') {
    try {
      trigger = await clipMvMaybePrompt(ctx, project)
    } catch (error) {
      const latest = await clipMvReadRequest(project)
      if (latest.status === 'ready') {
        latest.data.pipeline = {
          ...(latest.data.pipeline && typeof latest.data.pipeline === 'object' ? latest.data.pipeline : {}),
          promptTriggerError: errorMessage(error),
        }
        await clipMvWriteRequest(project, latest.data).catch(() => {})
      }
      trigger = { triggered: false, error: errorMessage(error) }
    }
  }
  return new Response(JSON.stringify({
    ok: true,
    value: { project: projectName, kind, name, size, trigger },
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

async function serveClipUploadHttp(ctx, req, res, peer) {
  let response
  try {
    const body = new ReadableStream({
      start(controller) {
        req.on('data', (chunk) => controller.enqueue(new Uint8Array(chunk)))
        req.on('end', () => controller.close())
        req.on('error', (error) => controller.error(error))
        req.on('aborted', () => controller.error(new Error('request aborted')))
      },
    })
    const request = new Request(new URL(req.url || '/', 'http://localhost'), {
      method: req.method || 'GET',
      headers: req.headers,
      body,
      duplex: 'half',
    })
    response = await serveClipUploadRequest(ctx, request, peer)
  } catch (error) {
    response = new Response(JSON.stringify({
      ok: false,
      error: { code: 'workbench/mv-upload-failed', message: errorMessage(error) },
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    })
  }
  try {
    res.writeHead(response.status, Object.fromEntries(response.headers.entries()))
    res.end(Buffer.from(await response.arrayBuffer()))
  } catch (error) {
    try {
      res.end()
    } catch (endError) {
      // connection already gone
    }
  }
}

async function readClipInventory(ctx, domain, signal, payload) {
  if (payload && payload.projectId && payload.projectId !== CLIP_PROJECT_ID) {
    throw new Error('only the clip project directory is readable')
  }
  const state = validateHostState(domain.global.get())
  const data = validatePersistedData(state.data)
  const project = data.longProjects.find((item) => item && item.id === CLIP_PROJECT_ID) || null
  let clip = project
    ? await resolveCurrentClipProject()
    : { current: null, files: [], preview: null }
  let projects = []
  if (project) {
    const candidates = await listClipProjects()
    projects = candidates.map((candidate) => ({
      name: candidate.name,
      relativePath: candidate.relativePath,
      root: Boolean(candidate.root),
    }))
    const selectedName = payload && typeof payload.project === 'string' ? payload.project : ''
    if (selectedName) {
      const selected = candidates.find((candidate) => candidate.relativePath === selectedName)
      if (selected) {
        const selectedFiles = await scanClipMedia(selected)
        let lastMediaAt = 0
        for (const file of selectedFiles) lastMediaAt = Math.max(lastMediaAt, Number(file.mtimeMs) || 0)
        clip = {
          current: {
            name: selected.name,
            relativePath: selected.relativePath,
            absolutePath: selected.absolutePath,
            root: selected.root,
            lastMediaAt,
            mediaCount: selectedFiles.length,
          },
          files: selectedFiles,
          preview: clipPreviewCandidate(selectedFiles),
        }
      }
    }
  }
  const files = clip.files
  const preview = clip.preview
  const currentProject = clip.current
    ? {
        name: clip.current.name,
        relativePath: clip.current.relativePath,
        folder: clip.current.absolutePath,
        root: Boolean(clip.current.root),
        mediaCount: clip.current.mediaCount,
        lastMediaAt: clip.current.lastMediaAt,
      }
    : null
  const editPlan = clip.current ? await readClipEditPlan(clip.current) : null
  const sessionId = project && typeof project.mainSessionId === 'string' && project.mainSessionId
    ? project.mainSessionId
    : null
  const status = {
    sessionId,
    phase: 'unavailable',
    running: false,
    blank: false,
    archived: false,
    agentAvailable: false,
    updatedAt: null,
    title: null,
  }
  if (sessionId) {
    try {
      const list = await ctx.sessionController.list({}, signal || new AbortController().signal)
      const row = list && Array.isArray(list.items)
        ? list.items.find((item) => item && String(item.sessionId) === sessionId)
        : null
      const archived = workspaceArchivedIds(ctx).has(sessionId)
      status.archived = archived
      if (archived) status.phase = 'archived'
      else if (!row) status.phase = 'unavailable'
      else status.phase = row.running ? 'running' : 'idle'
      if (row) {
        status.running = Boolean(row.running)
        status.blank = Boolean(row.blank)
        status.agentAvailable = Boolean(row.agentAvailable)
        status.updatedAt = Number.isFinite(row.updatedAt) ? row.updatedAt : null
        status.title = await readSessionTitle(ctx, sessionId, row)
      }
    } catch (error) {
      status.phase = 'unavailable'
      status.error = errorMessage(error)
    }
  }
  const mv = clip.current
    ? await clipMvCreateInfo(ctx, clip.current, files, preview, editPlan, status)
    : null
  return {
    project: project ? {
      id: project.id,
      name: project.name,
      folder: CLIP_PROJECT_FOLDER,
      mainSessionId: sessionId,
    } : null,
    currentProject,
    projects,
    editPlan,
    mv,
    files,
    preview,
    status,
    generatedAt: Date.now(),
  }
}

class UpgradeConflictError extends Error {
  constructor(current) {
    super('workbench state revision conflict')
    this.name = 'UpgradeConflictError'
    this.code = 'workbench/conflict'
    this.current = current
  }
}

function projectIconForName(name) {
  const chars = Array.from(String(name == null ? '' : name).trim())
  return chars.length > 0 ? chars[0] : '项'
}

function sessionSummaryTitle(row) {
  const projections = row && row.projections
  const values = projections && projections.values
  return values && typeof values.title === 'string' && values.title ? values.title : null
}

async function readSessionTitle(ctx, sessionId, row) {
  const fromSummary = sessionSummaryTitle(row)
  if (fromSummary) return fromSummary
  try {
    const value = await ctx.sessionController.projections(
      { sessionId },
      new AbortController().signal,
    )
    const values = value && value.values
    return values && typeof values.title === 'string' && values.title ? values.title : null
  } catch (error) {
    return null
  }
}

async function readSessionHeader(ctx, sessionId) {
  const controller = new AbortController()
  try {
    const stream = ctx.sessionController.follow({
      address: { kind: 'session', sessionId },
      activate: false,
    }, controller.signal)
    for await (const frame of stream) {
      if (frame && frame.type === 'snapshot' && frame.header) {
        controller.abort()
        return frame.header
      }
    }
  } catch (error) {
    if (controller.signal.aborted) return null
    throw error
  } finally {
    controller.abort()
  }
  return null
}

function workspaceArchivedIds(ctx) {
  const registry = ctx.workspaceRegistry
  const ids = registry && Array.isArray(registry.archivedSessionIds)
    ? registry.archivedSessionIds
    : []
  return new Set(ids.map((id) => String(id)))
}

/**
 * Reuse one existing Session as a long project main conversation. The only
 * session mutation is the official rename; the Workspace, cwd, preset and
 * history are left untouched. The Host state write is rolled back when the
 * rename succeeds but persistence fails.
 */
async function upgradeSessionToLongProject(ctx, domain, {
  sessionId,
  name,
  projectId,
  baseRevision,
}) {
  if (!ctx.sessionController) throw new Error('sessionController service unavailable')
  if (typeof sessionId !== 'string' || !sessionId) throw new Error('sessionId is required')
  const title = typeof name === 'string' ? name.trim() : ''
  if (!title) throw new Error('project name is required')
  const current = validateHostState(domain.global.get())
  if (Number.isInteger(baseRevision) && baseRevision !== current.revision) {
    throw new UpgradeConflictError(current)
  }
  const data = validatePersistedData(current.data)
  const projects = Array.isArray(data.longProjects) ? data.longProjects : []
  const bound = projects.find((item) => item && item.mainSessionId === sessionId)
  if (bound) throw new Error(`session is already a long project main conversation: ${bound.name || bound.id}`)
  const ownerIds = new Set()
  const dispatchers = data.dispatchers || {}
  for (const zone of ['mac', 'windows', 'cloud']) {
    if (dispatchers[zone] && dispatchers[zone].sessionId) ownerIds.add(dispatchers[zone].sessionId)
  }
  if (ownerIds.has(sessionId)) throw new Error('the dispatcher owner session cannot be upgraded')
  if (workspaceArchivedIds(ctx).has(sessionId)) throw new Error('archived sessions cannot be upgraded')

  const list = await ctx.sessionController.list({}, new AbortController().signal)
  const items = list && Array.isArray(list.items) ? list.items : []
  const row = items.find((item) => item && String(item.sessionId) === sessionId)
  if (!row) throw new Error('session not found')
  if (!row.cwd) throw new Error('session has no cwd to use as the project folder')
  const header = await readSessionHeader(ctx, sessionId)
  if (!header) throw new Error('session header not found')
  if (header.origin === 'subagent' || header.origin === 'side') {
    throw new Error('subagent/side sessions cannot be upgraded')
  }
  if (header.agentPreset === 'workbench-dispatcher') {
    throw new Error('dispatcher role sessions cannot be upgraded')
  }

  let id = typeof projectId === 'string' && projectId ? projectId : 'project-' + randomUUID()
  if (projects.some((item) => item && item.id === id)) {
    if (typeof projectId === 'string' && projectId) throw new Error('project id already exists')
    id = 'project-' + randomUUID()
  }
  const now = Date.now()
  const project = {
    id,
    kind: 'project',
    name: title,
    layoutMode: 'default-three',
    folder: header.cwd || row.cwd,
    zone: 'mac',
    icon: projectIconForName(title),
    iconSource: 'name',
    dispatcherPicker: true,
    uiId: null,
    creationSource: 'upgraded',
    uiStatus: 'none',
    uiDesign: null,
    previewUrl: null,
    color: PROJECT_COLORS[projects.length % PROJECT_COLORS.length],
    mainSessionId: sessionId,
    createdAt: now,
    updatedAt: now,
  }
  const longOrder = Array.isArray(data.longOrder) ? data.longOrder.slice() : []
  if (!longOrder.includes(id)) longOrder.push(id)
  const nextData = validatePersistedData({
    ...data,
    longProjects: projects.concat(project),
    longOrder,
    shortTasks: (Array.isArray(data.shortTasks) ? data.shortTasks : []).filter((task) => (
      !task || task.sessionId !== sessionId
    )),
  })
  const next = validateHostState({
    ...current,
    revision: current.revision + 1,
    updatedAt: now,
    data: nextData,
  })

  const previousTitle = await readSessionTitle(ctx, sessionId, row)
  await ctx.sessionController.rename({ sessionId, title })
  try {
    await domain.global.set(next)
  } catch (error) {
    if (previousTitle) {
      try {
        await ctx.sessionController.rename({ sessionId, title: previousTitle })
      } catch (rollbackError) {
        console.warn('[workbench-shell] failed to restore session title after state write failure:', errorMessage(rollbackError))
      }
    }
    throw error
  }
  return { wrapper: next, project }
}

async function ensureControlMaintenanceUpgrade(ctx, domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const exists = (Array.isArray(data.longProjects) ? data.longProjects : []).some((item) => (
    item && (item.id === CONTROL_MAINTENANCE_PROJECT_ID
      || item.mainSessionId === CONTROL_MAINTENANCE_SESSION_ID)
  ))
  if (exists) return
  await upgradeSessionToLongProject(ctx, domain, {
    sessionId: CONTROL_MAINTENANCE_SESSION_ID,
    name: CONTROL_MAINTENANCE_NAME,
    projectId: CONTROL_MAINTENANCE_PROJECT_ID,
    baseRevision: current.revision,
  })
}

/**
 * One-time explicit-owner migration requested by the user: move the Mac
 * dispatcher from the legacy root conversation to a fresh standard session.
 *
 * The new Session is created through the official Host sessionController,
 * renamed without sending a message, attached to the existing 区-Mac
 * Workspace, and its real returned sessionId is persisted. The legacy root
 * Session is never renamed, archived, or otherwise mutated.
 */
async function ensureMacOwnerSession(ctx, domain) {
  const current = validateHostState(domain.global.get())
  if (current.ownerSeedVersion >= MAC_OWNER_SEED_VERSION) return
  const data = validatePersistedData(current.data)
  const mac = data.dispatchers.mac
  if (!mac || mac.bindingSource !== 'owner' || mac.sessionId !== LEGACY_MAC_OWNER_SESSION_ID) {
    return
  }
  if (!ctx.workspaceRegistry) throw new Error('workspaceRegistry service unavailable')
  const workspace = await ctx.workspaceRegistry.resolveByPath(MAC_OWNER_SESSION_CWD)
  if (!workspace) throw new Error('Mac owner workspace not found')
  const created = await ctx.sessionController.create({
    cwd: MAC_OWNER_SESSION_CWD,
    agentPreset: 'standard',
  })
  const sessionId = created && typeof created.sessionId === 'string' ? created.sessionId : ''
  if (!sessionId) throw new Error('sessionController.create returned no sessionId')
  const actualPreset = created && typeof created.agentPreset === 'string'
    ? created.agentPreset
    : 'standard'
  await ctx.sessionController.rename({ sessionId, title: MAC_OWNER_SESSION_TITLE })
  if (!Array.isArray(workspace.sessionIds) || !workspace.sessionIds.includes(sessionId)) {
    await workspace.attachSession(sessionId)
  }
  const now = Date.now()
  const nextData = validatePersistedData({
    ...data,
    dispatchers: {
      mac: {
        sessionId,
        role: 'dispatcher',
        agentPreset: actualPreset,
        bindingSource: 'owner',
        candidateStatus: 'bound',
        createdAt: now,
      },
      windows: null,
      cloud: null,
    },
    activeDispatcherZone: 'mac',
  })
  const next = validateHostState({
    ...current,
    revision: current.revision + 1,
    updatedAt: now,
    data: nextData,
    ownerSeedVersion: MAC_OWNER_SEED_VERSION,
  })
  await domain.global.set(next)
}

function controlMaintenanceProject(data) {
  return (Array.isArray(data.longProjects) ? data.longProjects : []).find((item) => item && (
    item.id === CONTROL_MAINTENANCE_PROJECT_ID
    || item.mainSessionId === CONTROL_MAINTENANCE_SESSION_ID
  ))
}

function ensureControlMaintenanceProjectUi(data) {
  const project = controlMaintenanceProject(data)
  if (!project) return data
  if (project.uiId === CONTROL_MAINTENANCE_UI_ID && project.uiStatus === 'implemented') return data
  const now = Date.now()
  return validatePersistedData({
    ...data,
    longProjects: data.longProjects.map((item) => (item === project ? {
      ...item,
      uiId: CONTROL_MAINTENANCE_UI_ID,
      uiStatus: 'implemented',
      updatedAt: now,
    } : item)),
  })
}

async function ensureControlMaintenanceUi(domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const nextData = ensureControlMaintenanceProjectUi(data)
  if (nextData === data) return
  const now = Date.now()
  const next = validateHostState({
    ...current,
    revision: current.revision + 1,
    updatedAt: now,
    data: nextData,
  })
  await domain.global.set(next)
}

async function ensureMaintenanceState(domain) {
  const table = domain.table('maintenance')
  const stored = table.get(MAINTENANCE_TABLE_KEY)
  if (stored != null) {
    validateMaintenanceState(stored)
    return
  }
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const project = controlMaintenanceProject(data)
  const zone = project && MAINTENANCE_ZONES.includes(project.zone) ? project.zone : 'mac'
  const sessionId = project && typeof project.mainSessionId === 'string' && project.mainSessionId
    ? project.mainSessionId
    : null
  const now = Date.now()
  const binding = sessionId
    ? { sessionId, role: 'maintainer', createdAt: now, updatedAt: now }
    : null
  const state = validateMaintenanceState({
    currentZone: zone,
    bindings: {
      mac: zone === 'mac' ? binding : null,
      windows: zone === 'windows' ? binding : null,
      cloud: zone === 'cloud' ? binding : null,
    },
    logs: [],
  })
  await table.put(MAINTENANCE_TABLE_KEY, state)
}

async function readMaintenanceState(domain) {
  const stored = domain.table('maintenance').get(MAINTENANCE_TABLE_KEY)
  return stored == null ? null : validateMaintenanceState(stored)
}

async function appendMaintenanceLog(domain, input) {
  const current = await readMaintenanceState(domain)
  if (!current) throw new Error('maintenance state not initialized')
  const zone = typeof input.zone === 'string' && input.zone ? input.zone : current.currentZone
  if (!MAINTENANCE_ZONES.includes(zone)) {
    throw new Error('maintenance log zone must be mac, windows, or cloud')
  }
  const binding = current.bindings[zone]
  if (!binding) throw new Error(`maintenance zone ${zone} is not connected`)
  const id = typeof input.id === 'string' && input.id ? input.id : 'log-' + randomUUID()
  const existing = current.logs.find((entry) => entry.id === id)
  if (existing) return { entry: existing, state: current, duplicate: true }
  const entry = validateMaintenanceLog({
    id,
    time: Number.isFinite(input.time) ? input.time : Date.now(),
    zone,
    maintainerSessionId: binding.sessionId,
    matter: input.matter,
    result: input.result,
    impact: input.impact == null ? '' : input.impact,
    details: input.details == null ? '' : input.details,
  })
  const next = validateMaintenanceState({
    ...current,
    logs: current.logs.concat(entry),
  })
  await domain.table('maintenance').put(MAINTENANCE_TABLE_KEY, next)
  return { entry, state: next, duplicate: false }
}

async function writeMaintenanceBinding(domain, payload) {
  const current = await readMaintenanceState(domain)
  if (!current) throw new Error('maintenance state not initialized')
  const zone = isPlainObject(payload) ? payload.zone : null
  const sessionId = isPlainObject(payload) ? payload.sessionId : null
  if (typeof zone !== 'string' || !MAINTENANCE_ZONES.includes(zone)) {
    throw new Error('maintenance binding zone must be mac, windows, or cloud')
  }
  if (sessionId != null && (typeof sessionId !== 'string' || !sessionId)) {
    throw new Error('maintenance binding sessionId must be a non-empty string or null')
  }
  const now = Date.now()
  const previous = current.bindings[zone]
  const binding = sessionId
    ? {
        ...(previous || {}),
        sessionId,
        role: 'maintainer',
        createdAt: previous && previous.createdAt ? previous.createdAt : now,
        updatedAt: now,
      }
    : null
  const next = validateMaintenanceState({
    ...current,
    bindings: {
      ...current.bindings,
      [zone]: binding,
    },
  })
  await domain.table('maintenance').put(MAINTENANCE_TABLE_KEY, next)
  return { binding, state: next }
}

function workbenchBackupStatus(value) {
  return value === 'ready' || value === 'pending' || value === 'error' || value === 'never'
    ? value
    : 'never'
}

function workbenchBackupSnapshot(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const tag = typeof value.tag === 'string' ? value.tag : ''
  const commit = typeof value.commit === 'string' ? value.commit : ''
  const time = typeof value.time === 'string' ? value.time : ''
  if (!tag && !commit && !time) return null
  return { tag, commit, time }
}

function workbenchBackupVersions(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
    .map((item) => ({
      tag: typeof item.tag === 'string' ? item.tag : '',
      commit: typeof item.commit === 'string' ? item.commit : '',
      time: typeof item.time === 'string' ? item.time : '',
      note: typeof item.note === 'string' ? item.note : '',
    }))
    .filter((item) => item.tag || item.commit || item.time)
    .slice(0, 20)
}

async function workbenchBackupStateRead() {
  const statePath = path.join(WORKBENCH_BACKUP_FOLDER, WORKBENCH_BACKUP_STATE_FILE)
  let raw
  try {
    raw = await readFile(statePath, 'utf8')
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return {
        version: 1,
        updatedAt: null,
        state: 'never',
        public: { status: 'never' },
        private: { status: 'never' },
        lastSnapshot: null,
        versions: [],
        restoreDoc: '',
        error: '',
      }
    }
    throw error
  }
  let data
  try {
    data = JSON.parse(raw)
  } catch (error) {
    return {
      version: 1,
      updatedAt: null,
      state: 'error',
      public: { status: 'error' },
      private: { status: 'error' },
      lastSnapshot: null,
      versions: [],
      restoreDoc: '',
      error: '状态文件不是有效的 JSON',
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return {
      version: 1,
      updatedAt: null,
      state: 'error',
      public: { status: 'error' },
      private: { status: 'error' },
      lastSnapshot: null,
      versions: [],
      restoreDoc: '',
      error: '状态文件格式无效',
    }
  }
  const lastSnapshot = workbenchBackupSnapshot(data.lastSnapshot)
  const state = ['ready', 'syncing', 'error', 'never'].includes(data.state)
    ? data.state
    : (lastSnapshot ? 'ready' : 'never')
  return {
    version: 1,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null,
    state,
    public: { status: workbenchBackupStatus(data.public && data.public.status) },
    private: { status: workbenchBackupStatus(data.private && data.private.status) },
    lastSnapshot,
    versions: workbenchBackupVersions(data.versions),
    restoreDoc: typeof data.restoreDoc === 'string' ? data.restoreDoc : '',
    error: typeof data.error === 'string' ? data.error : '',
  }
}

async function workbenchBackupTrigger(ctx, domain) {
  const current = validateHostState(domain.global.get())
  const data = validatePersistedData(current.data)
  const project = workbenchBackupProject(data)
  if (!project || typeof project.mainSessionId !== 'string' || !project.mainSessionId) {
    throw new Error('workbench backup project main session is unavailable')
  }
  const requestId = 'workbench-backup-' + randomUUID()
  await ctx.sessionController.prompt({
    requestId,
    sessionId: project.mainSessionId,
    mode: 'queue',
    content: [{
      type: 'text',
      text: '【工作台版本库｜立即整理并推送快照】项目目录：' + WORKBENCH_BACKUP_FOLDER,
    }],
    clientTimeZone: 'Asia/Shanghai',
  }, new AbortController().signal)
  return { triggered: true, requestId }
}

function rpcError(code, message, details = {}) {
  return { ok: false, error: { code, message, details } }
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

export const inject = [
  'storageDomain',
  'connection',
  'sessionController',
  'workspaceRegistry',
  'webServer',
  'deepseekAccount',
  'sessionQuery',
]

export async function apply(ctx) {
  const domain = await ctx.storageDomain.open(hostDomainSpec)
  try {
    await ensureClipProjectSeed(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] clip project seed failed:', errorMessage(error))
  }
  try {
    await ensureClipWorkspace(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] clip workspace attach failed:', errorMessage(error))
  }
  try {
    await ensureWorkbenchBackupSeed(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] workbench backup project seed failed:', errorMessage(error))
  }
  try {
    await ensureWorkbenchBackupWorkspace(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] workbench backup workspace attach failed:', errorMessage(error))
  }
  try {
    await ensureMacOwnerSession(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] Mac owner session migration failed:', errorMessage(error))
  }
  try {
    await ensureControlMaintenanceUpgrade(ctx, domain)
  } catch (error) {
    console.warn('[workbench-shell] control maintenance upgrade failed:', errorMessage(error))
  }
  try {
    await ensureControlMaintenanceUi(domain)
  } catch (error) {
    console.warn('[workbench-shell] control maintenance UI migration failed:', errorMessage(error))
  }
  try {
    await ensureMaintenanceState(domain)
  } catch (error) {
    console.warn('[workbench-shell] maintenance state seed failed:', errorMessage(error))
  }
  let writeTail = Promise.resolve()
  const uiLayoutTable = domain.table('ui_layouts')
  let layoutWriteTail = Promise.resolve()
  const maintenanceTable = domain.table('maintenance')
  let maintenanceWriteTail = Promise.resolve()

  function enqueueWrite(task) {
    const run = writeTail.then(task, task)
    writeTail = run.then(() => undefined, () => undefined)
    return run
  }

  function enqueueLayoutWrite(task) {
    const run = layoutWriteTail.then(task, task)
    layoutWriteTail = run.then(() => undefined, () => undefined)
    return run
  }

  function enqueueMaintenanceWrite(task) {
    const run = maintenanceWriteTail.then(task, task)
    maintenanceWriteTail = run.then(() => undefined, () => undefined)
    return run
  }

  async function stateRead() {
    await writeTail
    return domain.global.get()
  }

  async function layoutRead(payload) {
    await layoutWriteTail
    const windowId = isPlainObject(payload) ? payload.windowId : null
    if (typeof windowId !== 'string' || !windowId) {
      return rpcError('workbench/invalid-window', 'windowId must be a non-empty string')
    }
    const stored = uiLayoutTable.get(windowId)
    return { ok: true, value: stored ? validateUiLayout(stored) : null }
  }

  function layoutWrite(payload) {
    return enqueueLayoutWrite(async () => {
      const windowId = isPlainObject(payload) ? payload.windowId : null
      if (typeof windowId !== 'string' || !windowId) {
        return rpcError('workbench/invalid-window', 'windowId must be a non-empty string')
      }
      let layout
      try {
        layout = validateUiLayout(payload.layout)
      } catch (error) {
        return rpcError('workbench/invalid-layout', errorMessage(error))
      }
      await uiLayoutTable.put(windowId, layout)
      return { ok: true, value: layout }
    })
  }

  function stateWrite(payload) {
    return enqueueWrite(async () => {
      const current = domain.global.get()
      if (!isPlainObject(payload) || !Number.isInteger(payload.baseRevision)) {
        return rpcError('workbench/invalid-request', 'baseRevision must be an integer')
      }
      if (payload.baseRevision !== current.revision) {
        return rpcError('workbench/conflict', 'workbench state revision conflict', { current })
      }
      let data
      try {
        data = ensureControlMaintenanceProjectUi(validatePersistedData(payload.data))
      } catch (error) {
        return rpcError('workbench/invalid-data', errorMessage(error))
      }
      const next = validateHostState({
        format: HOST_STATE_FORMAT,
        revision: current.revision + 1,
        updatedAt: Date.now(),
        data,
        localStorageMigratedAt: payload.localStorageMigratedAt === undefined
          ? current.localStorageMigratedAt
          : payload.localStorageMigratedAt,
        ownerSeedVersion: Math.max(
          current.ownerSeedVersion || 0,
          Number.isFinite(payload.ownerSeedVersion) ? payload.ownerSeedVersion : 0,
        ),
        clipProjectSeedVersion: current.clipProjectSeedVersion || 0,
      })
      await domain.global.set(next)
      return { ok: true, value: next }
    })
  }

  async function workspaceEnsure(payload) {
    const path = payload && typeof payload.path === 'string' ? payload.path : null
    const sessionId = payload && typeof payload.sessionId === 'string' ? payload.sessionId : null
    const title = payload && typeof payload.title === 'string' && payload.title ? payload.title : undefined
    if (!path) return rpcError('workbench/workspace-invalid', 'path must be a non-empty string')
    if (payload && payload.sessionId != null && !sessionId) {
      return rpcError('workbench/workspace-invalid', 'sessionId must be a string when provided')
    }
    try {
      const workspace = await ensureWorkspaceForSession(ctx, { path, sessionId, title })
      return {
        ok: true,
        value: {
          workspaceId: workspace.id,
          path: workspace.path,
          title: workspace.title,
          sessionIds: workspace.sessionIds,
        },
      }
    } catch (error) {
      return rpcError('workbench/workspace-failed', errorMessage(error))
    }
  }

  function projectUpgrade(payload) {
    return enqueueWrite(async () => {
      if (!isPlainObject(payload)) return rpcError('workbench/invalid-request', 'payload must be an object')
      const baseRevision = Number.isInteger(payload.baseRevision) ? payload.baseRevision : null
      if (baseRevision === null) return rpcError('workbench/invalid-request', 'baseRevision must be an integer')
      try {
        const result = await upgradeSessionToLongProject(ctx, domain, {
          sessionId: payload.sessionId,
          name: payload.name,
          projectId: payload.projectId,
          baseRevision,
        })
        return { ok: true, value: result }
      } catch (error) {
        if (error instanceof UpgradeConflictError) {
          return rpcError('workbench/conflict', 'workbench state revision conflict', { current: error.current })
        }
        return rpcError('workbench/upgrade-failed', errorMessage(error))
      }
    })
  }

  async function sessionHeaders(payload) {
    const ids = isPlainObject(payload) && Array.isArray(payload.sessionIds)
      ? payload.sessionIds.filter((id) => typeof id === 'string' && id)
      : []
    const headers = {}
    for (const id of ids) {
      try {
        const header = await readSessionHeader(ctx, id)
        if (!header) continue
        headers[id] = {
          agentPreset: typeof header.agentPreset === 'string' ? header.agentPreset : null,
          origin: typeof header.origin === 'string' ? header.origin : null,
          parentSessionId: typeof header.parentSession === 'string' ? header.parentSession : null,
          cwd: typeof header.cwd === 'string' ? header.cwd : null,
        }
      } catch (error) {
        // A vanished/aborted session simply stays absent from the header map.
      }
    }
    return { ok: true, value: { headers } }
  }

  async function maintenanceRead() {
    await maintenanceWriteTail
    const stored = maintenanceTable.get(MAINTENANCE_TABLE_KEY)
    return { ok: true, value: stored == null ? null : validateMaintenanceState(stored) }
  }

  function maintenanceLogAppend(payload) {
    return enqueueMaintenanceWrite(async () => {
      if (!isPlainObject(payload)) {
        return rpcError('workbench/invalid-request', 'payload must be an object')
      }
      try {
        const value = await appendMaintenanceLog(domain, {
          id: typeof payload.id === 'string' && payload.id ? payload.id : undefined,
          time: Number.isFinite(payload.time) ? payload.time : undefined,
          zone: payload.zone,
          matter: payload.matter,
          result: payload.result,
          impact: payload.impact,
          details: payload.details,
        })
        return { ok: true, value }
      } catch (error) {
        return rpcError('workbench/maintenance-log-failed', errorMessage(error))
      }
    })
  }

  function maintenanceBindingWrite(payload) {
    return enqueueMaintenanceWrite(async () => {
      if (!isPlainObject(payload)) {
        return rpcError('workbench/invalid-request', 'payload must be an object')
      }
      const current = await readMaintenanceState(domain)
      if (!current) {
        return rpcError('workbench/maintenance-unavailable', 'maintenance state not initialized')
      }
      const zone = payload.zone
      const sessionId = payload.sessionId
      if (typeof zone !== 'string' || !MAINTENANCE_ZONES.includes(zone)) {
        return rpcError('workbench/maintenance-invalid', 'zone must be mac, windows, or cloud')
      }
      if (sessionId != null && (typeof sessionId !== 'string' || !sessionId)) {
        return rpcError('workbench/maintenance-invalid', 'sessionId must be a non-empty string or null')
      }
      if (zone === current.currentZone && sessionId != null) {
        if (!ctx.sessionController) {
          return rpcError('workbench/maintenance-unavailable', 'sessionController service unavailable')
        }
        try {
          const list = await ctx.sessionController.list({}, new AbortController().signal)
          const items = list && Array.isArray(list.items) ? list.items : []
          if (!items.some((item) => item && String(item.sessionId) === sessionId)) {
            return rpcError('workbench/maintenance-session-not-found', 'session not found')
          }
          if (workspaceArchivedIds(ctx).has(sessionId)) {
            return rpcError('workbench/maintenance-session-archived', 'archived session cannot be a maintainer')
          }
        } catch (error) {
          return rpcError('workbench/maintenance-binding-failed', errorMessage(error))
        }
      }
      try {
        const value = await writeMaintenanceBinding(domain, { zone, sessionId })
        return { ok: true, value }
      } catch (error) {
        return rpcError('workbench/maintenance-binding-failed', errorMessage(error))
      }
    })
  }

  async function clipInventory(payload, signal) {
    try {
      return { ok: true, value: await readClipInventory(ctx, domain, signal, payload) }
    } catch (error) {
      return rpcError('workbench/clip-inventory-failed', errorMessage(error))
    }
  }

  let accountCache = { at: 0, value: null }
  let usageCache = { at: 0, value: null }

  function accountClientMetadata() {
    return {
      version: ACCOUNT_CLIENT_VERSION,
      locale: 'zh-CN',
      timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
    }
  }

  function safeUsageUrl(value) {
    if (typeof value !== 'string' || !value) return ''
    try {
      const url = new URL(value)
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''
    } catch (error) {
      return ''
    }
  }

  async function readAccountSnapshot(force) {
    const now = Date.now()
    if (!force && accountCache.value && now - accountCache.at < USAGE_AGGREGATE_TTL_MS) {
      return accountCache.value
    }
    const state = await ctx.deepseekAccount.getState()
    const accountStatus = state && state.status === 'credential-stored' ? 'credential-stored' : 'signed-out'
    const usageUrl = safeUsageUrl(state && state.links ? state.links.usageUrl : '')
    let balance = null
    let error = ''
    if (accountStatus === 'credential-stored') {
      try {
        const result = await ctx.deepseekAccount.getBalance(accountClientMetadata())
        if (result && (result.status === 'ready' || result.status === 'failed')) {
          balance = result
        } else {
          error = '余额查询未返回数据'
        }
      } catch (caught) {
        error = errorMessage(caught)
      }
    }
    const value = {
      accountStatus,
      usageUrl,
      balance,
      error,
      checkedAt: now,
    }
    accountCache = { at: now, value }
    return value
  }

  function shanghaiBoundaries(now) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: USAGE_TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date(now))
    const readPart = (type) => {
      const found = parts.find((part) => part.type === type)
      return found ? found.value : ''
    }
    const year = readPart('year')
    const month = readPart('month')
    const day = readPart('day')
    return {
      todayStart: Date.parse(`${year}-${month}-${day}T00:00:00+08:00`),
      monthStart: Date.parse(`${year}-${month}-01T00:00:00+08:00`),
    }
  }

  function usageZone(cwd) {
    const value = typeof cwd === 'string' ? cwd : ''
    if (value === USAGE_PEER_WINDOWS_PREFIX || value.startsWith(USAGE_PEER_WINDOWS_PREFIX + '/')) return 'windows'
    if (value === USAGE_PEER_CLOUD_PREFIX || value.startsWith(USAGE_PEER_CLOUD_PREFIX + '/')) return 'cloud'
    return 'mac'
  }

  function usageBucket() {
    return {
      today: { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, totalTokens: 0 },
      month: { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, totalTokens: 0 },
      lastAt: 0,
      usageEvents: 0,
      sessionCount: 0,
    }
  }

  function addUsage(bucket, event, boundaries) {
    if (!event || event.type !== 'assistant/message') return false
    const usage = event.data && event.data.usage
    if (!usage || typeof usage !== 'object') return false
    const read = (value) => {
      const number = Number(value)
      return Number.isFinite(number) && number > 0 ? number : 0
    }
    const inputTokens = read(usage.inputTokens)
    const outputTokens = read(usage.outputTokens)
    const cacheReadTokens = read(usage.cacheReadTokens)
    const cacheWriteTokens = read(usage.cacheWriteTokens)
    const totalTokens = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens
    const time = Number(event.time)
    const at = Number.isFinite(time) ? time : 0
    bucket.usageEvents += 1
    if (at > bucket.lastAt) bucket.lastAt = at
    if (Number.isFinite(boundaries.monthStart) && at >= boundaries.monthStart) {
      addTokens(bucket.month, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, totalTokens)
    }
    if (Number.isFinite(boundaries.todayStart) && at >= boundaries.todayStart) {
      addTokens(bucket.today, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, totalTokens)
    }
    return true
  }

  function addTokens(bucket, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, totalTokens) {
    bucket.inputTokens += inputTokens
    bucket.outputTokens += outputTokens
    bucket.cacheReadTokens += cacheReadTokens
    bucket.cacheWriteTokens += cacheWriteTokens
    bucket.totalTokens += totalTokens
  }

  function cacheRateOf(bucket) {
    const inputTotal = bucket.month.inputTokens + bucket.month.cacheReadTokens + bucket.month.cacheWriteTokens
    return inputTotal > 0 ? bucket.month.cacheReadTokens / inputTotal : null
  }

  function sumBuckets(zones) {
    const total = usageBucket()
    for (const zone of zones) {
      total.sessionCount += zone.sessionCount
      total.usageEvents += zone.usageEvents
      if (zone.lastAt > total.lastAt) total.lastAt = zone.lastAt
      for (const key of ['inputTokens', 'outputTokens', 'cacheReadTokens', 'cacheWriteTokens', 'totalTokens']) {
        total.today[key] += zone.today[key]
        total.month[key] += zone.month[key]
      }
    }
    return total
  }

  async function readUsageSummary(force) {
    const now = Date.now()
    if (!force && usageCache.value && now - usageCache.at < USAGE_AGGREGATE_TTL_MS) {
      return usageCache.value
    }
    const boundaries = shanghaiBoundaries(now)
    const records = await ctx.sessionQuery.listSessions()
    const zones = {
      mac: usageBucket(),
      windows: usageBucket(),
      cloud: usageBucket(),
    }
    let readErrors = 0
    const readErrorSessions = []
    const list = Array.isArray(records) ? records : []
    let nextIndex = 0
    const workerCount = Math.min(6, list.length)
    const workers = []
    for (let worker = 0; worker < workerCount; worker += 1) {
      workers.push((async () => {
        while (true) {
          const index = nextIndex
          nextIndex += 1
          if (index >= list.length) return
          const record = list[index]
          const header = record && record.header ? record.header : record
          const id = header && header.id
          if (!id) {
            readErrors += 1
            continue
          }
          const zone = usageZone(header.cwd)
          zones[zone].sessionCount += 1
          try {
            const snapshot = await ctx.sessionQuery.readSession(id)
            const events = snapshot && Array.isArray(snapshot.events) ? snapshot.events : []
            for (const event of events) addUsage(zones[zone], event, boundaries)
          } catch (error) {
            readErrors += 1
            readErrorSessions.push(id)
          }
        }
      })())
    }
    await Promise.all(workers)
    const zoneIds = ['mac', 'windows', 'cloud']
    const zoneValues = zoneIds.map((id) => {
      const bucket = zones[id]
      return {
        id,
        today: bucket.today,
        month: bucket.month,
        cacheRate: cacheRateOf(bucket),
        lastAt: bucket.lastAt,
        usageEvents: bucket.usageEvents,
        sessionCount: bucket.sessionCount,
      }
    })
    const totalBucket = sumBuckets(zoneValues.map((zone) => ({
      ...zone,
      today: zone.today,
      month: zone.month,
    })))
    const value = {
      generatedAt: now,
      timeZone: USAGE_TIME_ZONE,
      todayStart: boundaries.todayStart,
      monthStart: boundaries.monthStart,
      total: {
        today: totalBucket.today,
        month: totalBucket.month,
        cacheRate: cacheRateOf(totalBucket),
        lastAt: totalBucket.lastAt,
        usageEvents: totalBucket.usageEvents,
        sessionCount: totalBucket.sessionCount,
      },
      zones: zoneValues,
      readErrors,
      readErrorSessions: readErrorSessions.slice(0, 10),
    }
    usageCache = { at: now, value }
    return value
  }

  async function accountRead(payload) {
    try {
      return { ok: true, value: await readAccountSnapshot(Boolean(payload && payload.force)) }
    } catch (error) {
      return rpcError('workbench/account-failed', errorMessage(error))
    }
  }

  async function usageRead(payload) {
    try {
      return { ok: true, value: await readUsageSummary(Boolean(payload && payload.force)) }
    } catch (error) {
      return rpcError('workbench/usage-failed', errorMessage(error))
    }
  }

  async function handleRpc(endpoint, payload, signal, peer) {
    try {
      if (!peer || !peer.principal || peer.principal.kind !== 'owner') {
        return rpcError('workbench/forbidden', 'owner only')
      }
      const name = String(endpoint || '').replace(/^\/+/, '')
      if (name === 'state/read') return { ok: true, value: await stateRead() }
      if (name === 'state/write') return await stateWrite(payload)
      if (name === 'layout/read') return await layoutRead(payload)
      if (name === 'layout/write') return await layoutWrite(payload)
      if (name === 'workspace/ensure') return await workspaceEnsure(payload)
      if (name === 'project/upgrade') return await projectUpgrade(payload)
      if (name === 'backup/state') return { ok: true, value: await workbenchBackupStateRead() }
      if (name === 'backup/trigger') return { ok: true, value: await workbenchBackupTrigger(ctx, domain) }
      if (name === 'sessions/headers') return await sessionHeaders(payload)
      if (name === 'maintenance/read') return await maintenanceRead()
      if (name === 'maintenance/log/append') return await maintenanceLogAppend(payload)
      if (name === 'maintenance/binding/write') return await maintenanceBindingWrite(payload)
      if (name === 'clip/inventory') return await clipInventory(payload, signal)
      if (name === 'clip/mv/create') return await clipMvCreate(payload)
      if (name === 'clip/mv/confirm') return await clipMvConfirm(ctx, payload)
      if (name === 'clip/mv/export') return await clipMvExport(ctx, payload)
      if (name === 'account/read') return await accountRead(payload)
      if (name === 'usage/summary') return await usageRead(payload)
      return rpcError('workbench/unknown-endpoint', 'unknown workbench endpoint')
    } catch (error) {
      return rpcError('workbench/storage-error', errorMessage(error))
    }
  }

  const disposeRpc = await ctx.connection.rpc.handle(HOST_STATE_CHANNEL, handleRpc)
  const disposeClipMedia = ctx.webServer.register({
    kind: 'prefix',
    path: CLIP_MEDIA_ROUTE,
    auth: 'required',
    resource: serveClipMediaRequest,
  })
  const disposeClipUpload = ctx.webServer.register({
    kind: 'prefix',
    path: CLIP_MV_UPLOAD_ROUTE,
    auth: 'required',
    handler: (req, res, peer) => serveClipUploadHttp(ctx, req, res, peer),
  })
  ctx.effect(() => () => domain.close(), 'workbench-shell: close host state domain')
  ctx.effect(() => () => disposeRpc(), 'workbench-shell: state rpc channel')
  ctx.effect(() => () => disposeClipMedia(), 'workbench-shell: clip media route')
  ctx.effect(() => () => disposeClipUpload(), 'workbench-shell: clip MV upload route')
}
