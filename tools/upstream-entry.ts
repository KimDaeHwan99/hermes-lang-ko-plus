// Bundled by tools/hermes.mjs against a Hermes source tree ("@" is its apps/desktop/src).
// Not part of the plugin: Hermes never loads this file.
import { en } from '@/i18n/en'
import { redesignCatalog } from '@/i18n/redesign'
import { redesignCopy } from '@/i18n/redesign-copy'
import { redesignCopyEnglish } from '@/i18n/redesign-copy-keys'
import { registerAppLocale, resolveTranslations } from '@/i18n/registry'
import { desktopSlashDescription } from '@/lib/desktop-slash-commands'

type Entry = { text: string | null; source?: string; classic?: string | null }

const copyEnglish = (): any => {
  const copy: any = redesignCopyEnglish()
  return copy.redesign ?? copy
}

function walk(node: any, path: string, out: Record<string, Entry>) {
  if (typeof node === 'string') out[path] = { text: node }
  else if (typeof node === 'function') {
    let text: any
    try {
      text = node('{0}', '{1}', '{2}', '{3}', '{4}', '{5}')
    } catch {
      text = null
    }
    out[path] = { text: typeof text === 'string' ? text : null, source: String(node).replace(/\s+/g, ' ') }
  } else if (node && typeof node === 'object') {
    for (const key of Object.keys(node)) walk(node[key], path ? `${path}.${key}` : key, out)
  }
}

/** Every English entry by dotted key, in the redesigned interface's wording (`classic` where that differs). */
export function english(): Record<string, Entry> {
  const classic: Record<string, Entry> = {}
  const shown: Record<string, Entry> = {}
  const copy: Record<string, Entry> = {}
  walk(en, '', classic)
  walk(redesignCatalog('en' as any, en), '', shown)
  walk(copyEnglish(), 'redesign', copy)
  for (const key of Object.keys(shown)) {
    if (classic[key] && classic[key].text !== shown[key].text) shown[key].classic = classic[key].text
  }
  return { ...classic, ...shown, ...copy }
}

/** What the app says in English about a slash command that the backend offers with the text `fallback`. */
export const describe = (name: string, fallback: string) => desktopSlashDescription(`/${name}`, fallback)

// Some copy keys carry dots of their own, so try every split.
function at(node: any, path: string): any {
  if (node == null) return undefined
  if (path in Object(node)) return node[path]
  for (let i = path.indexOf('.'); i > 0; i = path.indexOf('.', i + 1)) {
    const hit = at(node[path.slice(0, i)], path.slice(i + 1))
    if (hit !== undefined) return hit
  }
  return undefined
}

/** Register the pack's YAML strings the way the app does and read each one back. */
export function show(pack: [string, string][], exported: Set<string>) {
  registerAppLocale('ko', { endonym: '한국어', translations: Object.fromEntries(pack) } as any, 'backend' as any)
  const root = copyEnglish()
  const copy: Record<string, any> = {}
  for (const area of Object.keys(root)) copy[area] = redesignCopy(area, { en: root[area] } as any)('ko')
  const tree = resolveTranslations('ko' as any, 'redesign' as any)
  const values = ['가0', '나1', '다2', '라3', '마4', '바5']
  const result = { shown: 0, ignored: 0, wrong: [] as string[] }
  for (const [key, korean] of pack) {
    if (!exported.has(key)) {
      result.ignored++
      continue
    }
    const value = key.startsWith('redesign.') ? at(copy, key.slice('redesign.'.length)) : at(tree, key)
    const isFunction = typeof value === 'function'
    const got = isFunction ? value(...values) : value
    const want = isFunction ? korean.replace(/\{(\d)\}/g, (_, i) => values[+i]) : korean
    if (got === want) result.shown++
    else result.wrong.push(key)
  }
  return result
}
