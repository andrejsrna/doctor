import { plainTitle, splitTitle } from '@/app/components/hero/releaseMeta'

/** Release kind from the DB category (titles are unreliable for imported rows). */
export function releaseKind(categories: string[], title: string) {
  const c = categories.join(' ').toLowerCase()
  if (c.includes('sample pack')) return 'Sample Pack'
  if (c.includes('music pack')) return 'Compilation'
  if (c.includes('album')) return 'Album'
  if (/\bep/.test(c) || /\bEP\b/.test(title)) return 'EP'
  return 'Single'
}

const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const monthYear = (d: Date) => MONTH.format(d)
export const longDate = (d: Date) => DAY.format(d)

/** Cut at a word boundary so the snippet never ends mid-word. */
function clip(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 60)).replace(/[\s,.;:–-]+$/, '')}…`
}

type Input = {
  title: string
  artistName: string | null
  categories: string[]
  publishedAt: Date | null
  content: string | null
  releaseType: string
  streams: string[]
  sellable: boolean
}

/** Search-facing title + description: what it is, who made it, when, where to get it — then the story. */
export function releaseSeo(r: Input) {
  const full = plainTitle(r.title)
  const { artist, title } = splitTitle(full, r.artistName)
  const kind = releaseKind(r.categories, full)
  const year = r.publishedAt?.getUTCFullYear()
  const free = r.releaseType === 'FREE_DOWNLOAD'
  const name = artist ? `${artist} – ${title}` : full

  const seoTitle =
    kind === 'Sample Pack'
      ? /sample pack/i.test(full)
        ? full
        : `${full} – Neurofunk Sample Pack`
      : `${name} (Neurofunk DnB ${kind}${year ? `, ${year}` : ''})`

  const where = r.streams.slice(0, 2).join(' & ')
  const action = free
    ? 'Free download.'
    : r.sellable && where
      ? `Stream on ${where} or buy the WAV.`
      : r.sellable
        ? 'Buy the WAV download.'
        : where
          ? `Stream on ${where}.`
          : ''
  const lead =
    kind === 'Sample Pack'
      ? `${full}: ${free ? 'free ' : ''}neurofunk sample pack from DnB Doctor.`
      : `${name}: neurofunk drum & bass ${kind.toLowerCase()}${artist ? ` by ${artist}` : ''} on DnB Doctor${
          r.publishedAt ? `, ${monthYear(r.publishedAt)}` : ''
        }.`
  const story = plainTitle((r.content || '').replace(/<\/(p|h\d|li|div)>|<br\s*\/?>/gi, ' '))
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const description = clip([lead, action, story].filter(Boolean).join(' '), 160)

  return { seoTitle, description, artist, title, kind, free }
}
