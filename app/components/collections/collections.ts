import { prisma } from '@/lib/prisma'
import { plainTitle, splitTitle } from '@/app/components/hero/releaseMeta'

export type CollectionKind = 'albums' | 'music-packs' | 'sample-packs'

export type CollectionItem = {
  id: string
  slug: string
  title: string
  artist: string | null
  cover: string | null
  preview: string | null
  date: string | null
  excerpt: string | null
  free: boolean
  /** also listed in another collection (e.g. a compilation that is both an album and a music pack) */
  alsoIn: CollectionKind[]
  stores: { name: string; url: string }[]
}

type Config = {
  /** DB category name */
  category: string
  /** other DB categories also listed here (albums also show the label's music packs) */
  include?: string[]
  path: string
  tab: string
  kicker: string
  h1: [string, string]
  lede: string
  listTitle: [string, string]
  listLede: string
  noun: [string, string]
  /** schema.org type of the listed items */
  itemType: 'MusicAlbum' | 'CreativeWork'
}

export const COLLECTIONS: Record<CollectionKind, Config> = {
  albums: {
    category: 'Albums',
    include: ['Music Packs'],
    path: '/albums',
    tab: 'Albums & LPs',
    kicker: 'Complete Collections & Full-Length Releases',
    h1: ['New Drum and Bass', 'Albums'],
    lede: 'Full-length drum and bass albums, LPs and label compilations from DnB Doctor — neurofunk front to back. Preview every album here and stream or buy it from its release page.',
    listTitle: ['Latest', 'DnB Albums'],
    listLede: 'Artist LPs, label music packs, yearly compilations and continuous label mixes, newest first.',
    noun: ['album', 'albums'],
    itemType: 'MusicAlbum',
  },
  'music-packs': {
    category: 'Music Packs',
    path: '/music-packs',
    tab: 'Music packs',
    kicker: 'Curated Collections & Albums',
    h1: ['Neurofunk', 'Music Packs'],
    lede: 'Neurofunk compilations and continuous label mixes that pull a season of DnB Doctor releases from across the roster into one drop.',
    listTitle: ['Latest', 'Music Packs'],
    listLede: 'Label showcases, quarterly and yearly compilations, newest first. Preview here, open the release for every store.',
    noun: ['pack', 'packs'],
    itemType: 'MusicAlbum',
  },
  'sample-packs': {
    category: 'Sample Packs',
    path: '/sample-packs',
    tab: 'Sample packs',
    kicker: 'Free & pro neurofunk samples · 24-bit WAV · 174 BPM',
    h1: ['Neurofunk', 'Sample Packs'],
    lede: 'Neurofunk samples and sounds made by DnB Doctor artists: bass loops, drum loops, bass one-shots and Serum presets. Start with the free pack — 60 royalty-free WAVs — then go deeper with the Yehor packs.',
    listTitle: ['Neurofunk samples', '& sounds'],
    listLede: 'Free and paid neurofunk sample packs, newest first. Open a pack to preview the sounds, loops and one-shots, then download.',
    noun: ['pack', 'packs'],
    itemType: 'CreativeWork',
  },
}

export const KINDS = Object.keys(COLLECTIONS) as CollectionKind[]

const STORES = [
  ['beatport', 'Beatport'],
  ['bandcamp', 'Bandcamp'],
  ['gumroad', 'Gumroad'],
  ['spotify', 'Spotify'],
  ['appleMusic', 'Apple Music'],
  ['soundcloud', 'SoundCloud'],
  ['youtubeMusic', 'YouTube Music'],
  ['tidal', 'Tidal'],
  ['deezer', 'Deezer'],
] as const

/** First ~240 chars of readable prose from the release description. */
export function excerpt(html: string | null) {
  if (!html) return null
  const text = plainTitle(html.replace(/<\/(p|h\d|li|div)>|<br\s*\/?>/gi, ' \n'))
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!text) return null
  if (text.length <= 240) return text
  const cut = text.slice(0, 240)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]$/, '') + '…'
}

export async function loadCollections(): Promise<Record<CollectionKind, CollectionItem[]>> {
  const empty = { albums: [], 'music-packs': [], 'sample-packs': [] } as Record<CollectionKind, CollectionItem[]>
  if (!process.env.DATABASE_URL) return empty
  try {
    const rows = await prisma.release.findMany({
      where: { categories: { hasSome: KINDS.map((k) => COLLECTIONS[k].category) } },
      orderBy: { publishedAt: 'desc' },
      select: {
        id: true,
        slug: true,
        title: true,
        artistName: true,
        content: true,
        coverImageUrl: true,
        previewUrl: true,
        publishedAt: true,
        categories: true,
        releaseType: true,
        beatport: true,
        bandcamp: true,
        gumroad: true,
        spotify: true,
        appleMusic: true,
        soundcloud: true,
        youtubeMusic: true,
        tidal: true,
        deezer: true,
      },
    })
    for (const r of rows) {
      const kinds = KINDS.filter((k) => [COLLECTIONS[k].category, ...(COLLECTIONS[k].include ?? [])].some((c) => r.categories.includes(c)))
      const { artist, title } = splitTitle(plainTitle(r.title), r.artistName ? plainTitle(r.artistName) : null)
      for (const k of kinds) {
        empty[k].push({
          id: r.id,
          slug: r.slug,
          title,
          artist,
          cover: r.coverImageUrl,
          preview: r.previewUrl,
          date: r.publishedAt ? r.publishedAt.toISOString() : null,
          excerpt: excerpt(r.content),
          free: r.releaseType === 'FREE_DOWNLOAD',
          alsoIn: kinds.filter((o) => o !== k),
          stores: STORES.filter(([key]) => r[key]).map(([key, name]) => ({ name, url: r[key] as string })),
        })
      }
    }
    return empty
  } catch {
    return empty
  }
}

export const MIXES_PATH = '/neurofunk-dnb-mixes'

/** Number of published mixes, for the "DJ mixes" tab next to the collections. */
export async function countMixes() {
  if (!process.env.DATABASE_URL) return 0
  try {
    return await prisma.news.count({ where: { categories: { has: 'Mixes' } } })
  } catch {
    return 0
  }
}
