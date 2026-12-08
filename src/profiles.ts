import type { ValleyPluginApi } from '@valley/plugin-sdk'
import type { MirrorPlan } from './types'
import { parseSchedule, type Schedule } from './schedule'

export type Row = { name?: string; source: string; destination: string; exclude: string[]; disabled?: boolean }
export type Profile = {
  id: string
  name: string
  rows: Row[]
  trashPath: string
  logDirectory: string
  masterLog: string
  retention?: 'standard' | 'off'
  schedule?: Schedule
  noArchive?: boolean
  noLogs?: boolean
}

export const str = (v: unknown): string => (typeof v === 'string' ? v : v == null ? '' : String(v))

/** Puts the rows at `order` (indices into `rows`) into the slots those rows held, in the new order; every other row keeps its place. */
export const reorderRows = (rows: Row[], order: number[]): Row[] => {
  const slots = [...order].sort((a, b) => a - b)
  const next = rows.slice()
  slots.forEach((slot, i) => { next[slot] = rows[order[i]] })
  return next
}

export const genId = (): string => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

const rowsFromMappings = (value: unknown): Row[] =>
  Array.isArray(value)
    ? value.map((m) => {
        const r = (m ?? {}) as Record<string, unknown>
        const exclude = Array.isArray(r.exclude) ? r.exclude.map(String) : []
        return { ...(typeof r.name === 'string' ? { name: r.name } : {}), source: str(r.source), destination: str(r.destination), exclude, ...(r.disabled === true ? { disabled: true } : {}) }
      })
    : []

/** Parse the plugin settings blob into editable profiles. */
export const parseProfiles = (s: Record<string, unknown>): Profile[] => {
  if (!Array.isArray(s.profiles)) return []
  return s.profiles
    .filter((p): p is Record<string, unknown> => !!p && typeof p === 'object')
    .map((p, i) => ({
      id: str(p.id).trim() || genId(),
      name: str(p.name).trim() || `Profile ${i + 1}`,
      rows: rowsFromMappings(p.mappings),
      trashPath: str(p.trashPath),
      logDirectory: str(p.logDirectory),
      masterLog: str(p.masterLog),
      retention: p.retention === 'off' ? 'off' : 'standard',
      schedule: parseSchedule(p.schedule),
      ...(p.noArchive === true ? { noArchive: true } : {}),
      ...(p.noLogs === true ? { noLogs: true } : {})
    }))
}

export const serializeProfile = (
  p: Profile
): {
  id: string
  name: string
  mappings: Array<{ name?: string; source: string; destination: string; exclude: string[]; disabled?: boolean }>
  trashPath: string
  logDirectory: string
  masterLog: string
  retention: 'standard' | 'off'
  schedule: Schedule
  noArchive?: boolean
  noLogs?: boolean
} => ({
  id: p.id,
  name: p.name.trim() || 'Untitled',
  mappings: p.rows.map((r) => ({
    ...(r.name?.trim() ? { name: r.name.trim() } : {}),
    source: r.source.trim(),
    destination: r.destination.trim(),
    exclude: [...new Set(r.exclude.map((value) => value.trim()).filter(Boolean))],
    ...(r.disabled ? { disabled: true } : {})
  })),
  trashPath: p.trashPath.trim(),
  logDirectory: p.logDirectory.trim(),
  masterLog: p.masterLog.trim(),
  retention: p.retention ?? 'standard',
  schedule: parseSchedule(p.schedule),
  ...(p.noArchive ? { noArchive: true } : {}),
  ...(p.noLogs ? { noLogs: true } : {})
})

export function createProfileStore(api: ValleyPluginApi) {
  let profiles = parseProfiles(api.settings.get())
  let saved = JSON.stringify(profiles.map(serializeProfile))
  let dirty = false
  let pending = Promise.resolve()
  const listeners = new Set<() => void>()
  const emit = (): void => { for (const listener of listeners) listener() }
  const off = api.settings.subscribe(() => {
    if (dirty) return
    const next = parseProfiles(api.settings.get())
    const serialized = JSON.stringify(next.map(serializeProfile))
    if (serialized === saved) return
    profiles = next
    saved = serialized
    emit()
  })
  const setDraft = (next: Profile[] | ((previous: Profile[]) => Profile[])): void => {
    profiles = typeof next === 'function' ? next(profiles) : next
    dirty = JSON.stringify(profiles.map(serializeProfile)) !== saved
    emit()
  }
  const save = (next: Profile[]): Promise<void> => {
    const value = next.map(serializeProfile)
    setDraft(next)
    const operation = pending.then(async () => {
      if (!(await api.settings.set('profiles', value)).ok) throw new Error('Could not save backup profiles')
      saved = JSON.stringify(value)
      dirty = JSON.stringify(profiles.map(serializeProfile)) !== saved
      emit()
    })
    pending = operation.catch(() => {})
    return operation
  }
  return {
    getSnapshot: () => profiles,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    setDraft,
    save,
    settled: (): Promise<void> => pending,
    assertClean: () => { if (dirty) throw Object.assign(new Error('Finish editing backup settings before changing profiles through automation'), { code: 'UNSAVED_DRAFT', outcome: 'not-applied' as const, retryable: false }) },
    dispose: () => { off(); listeners.clear() }
  }
}

/** Runs and prechecks skip unticked folders; retention and restore keep every folder so mapping indices stay stable. */
export function mirrorPlan(profile: Profile, forceRetention = false, includeDisabled = false): MirrorPlan {
  const saved = serializeProfile(profile)
  return {
    label: saved.name,
    mappings: saved.mappings
      .filter((mapping) => mapping.source && mapping.destination && (includeDisabled || !mapping.disabled))
      .map(({ source, destination, exclude }) => ({ source, destination, exclude })),
    trashPath: saved.trashPath,
    logDirectory: saved.logDirectory,
    masterLog: saved.masterLog,
    retention: !forceRetention && saved.retention === 'off' ? null : { keepDays: 7, dailies: 30, weeklies: 8 },
    ...(saved.noArchive ? { noArchive: true } : {}),
    ...(saved.noLogs ? { noLogs: true } : {})
  }
}
