import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { plainTitle, splitTitle } from '@/app/components/hero/releaseMeta'
import { longDate } from '../releaseSeo'
import styles from './about.module.css'

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Whole-name match: "Damo" must not hit "Damon". */
const mentions = (text: string, name: string) =>
  new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(name)}($|[^\\p{L}\\p{N}])`, 'iu').test(text)

type Props = {
  releaseId: string
  artist: string | null
  title: string
  kind: string
  free: boolean
  publishedAt: Date | null
  profile: { slug: string; name: string } | null
}

type Row = { slug: string; title: string; artistName: string | null; publishedAt: Date | null }

/** Server-rendered context + crawlable links (the outro rails load client-side, so crawlers never saw them). */
export default async function ReleaseAbout({ releaseId, artist, title, kind, free, publishedAt, profile }: Props) {
  const who = profile?.name ?? artist
  const now = new Date()
  let more: Row[] = []
  let latest: Row[] = []
  try {
    if (who) {
      const rows = await prisma.release.findMany({
        where: {
          id: { not: releaseId },
          publishedAt: { lte: now },
          OR: [{ artistName: { contains: who, mode: 'insensitive' } }, { title: { contains: who, mode: 'insensitive' } }],
        },
        orderBy: { publishedAt: 'desc' },
        take: 24,
        select: { slug: true, title: true, artistName: true, publishedAt: true },
      })
      more = rows.filter((r) => mentions(`${r.artistName ?? ''} ${plainTitle(r.title)}`, who)).slice(0, 6)
    }
    if (more.length < 3) {
      latest = await prisma.release.findMany({
        where: { id: { not: releaseId }, publishedAt: { lte: now }, slug: { notIn: more.map((m) => m.slug) } },
        orderBy: { publishedAt: 'desc' },
        take: 4,
        select: { slug: true, title: true, artistName: true, publishedAt: true },
      })
    }
  } catch {
    // DB unreachable at build time: render the copy without the lists.
  }

  const isPack = kind === 'Sample Pack'
  const kindWord = kind === 'Compilation' ? 'compilation' : kind.toLowerCase()
  const label = (r: Row) => {
    const s = splitTitle(plainTitle(r.title), r.artistName)
    return s.artist ? `${s.artist} – ${s.title}` : s.title
  }
  const list = (rows: Row[]) => (
    <ul className={styles.list}>
      {rows.map((r) => (
        <li key={r.slug}>
          <Link href={`/music/${r.slug}`}>{label(r)}</Link>
          {r.publishedAt && <span>{r.publishedAt.getUTCFullYear()}</span>}
        </li>
      ))}
    </ul>
  )

  return (
    <section className={styles.root} aria-labelledby="about-release">
      <div className={styles.inner}>
        <p className={styles.kicker}>About this release</p>
        <h2 id="about-release" className={styles.h2}>
          {title}
        </h2>
        <div className={styles.cols}>
          <div className={styles.copy}>
            {isPack ? (
              <p>
                <strong>{title}</strong> is a {free ? 'free ' : ''}neurofunk sample pack from DnB Doctor
                {who ? (
                  <>
                    {' '}
                    made by {profile ? <Link href={`/artists/${profile.slug}`}>{who}</Link> : who}
                  </>
                ) : null}
                {publishedAt ? `, released ${longDate(publishedAt)}` : ''}. Compare it with every pack on the{' '}
                <Link href="/sample-packs">neurofunk sample packs</Link> page, or learn{' '}
                <Link href="/how-to-produce-neurofunk">how to make neurofunk</Link> with these sounds.
              </p>
            ) : (
              <p>
                <strong>{artist ? `${artist} – ${title}` : title}</strong> is a neurofunk drum &amp; bass {kindWord}
                {who ? (
                  <>
                    {' '}
                    by {profile ? <Link href={`/artists/${profile.slug}`}>{who}</Link> : who}
                  </>
                ) : null}
                , released on DnB Doctor{publishedAt ? ` on ${longDate(publishedAt)}` : ''}. New to the sound? Read{' '}
                <Link href="/neurofunk-dnb">what neurofunk is</Link>, why drum and bass runs at <Link href="/dnb-bpm">174 BPM</Link>{' '}
                and how it compares to other <Link href="/types-of-dnb">types of DnB</Link>.
              </p>
            )}
            <p>
              Browse <Link href="/music">all DnB Doctor releases</Link>, the label&apos;s{' '}
              <Link href="/neurofunk-dnb-mixes">neurofunk DnB mixes</Link> or the <Link href="/artists">artist roster</Link>. Producers can{' '}
              <Link href="/submit-demo">send a demo</Link>.
            </p>
            {profile && (
              <p>
                <Link href={`/artists/${profile.slug}`} className={styles.cta}>
                  {profile.name}: bio &amp; full discography →
                </Link>
              </p>
            )}
          </div>
          <div className={styles.side}>
            {more.length > 0 && (
              <>
                <h3 className={styles.h3}>More from {who}</h3>
                {list(more)}
              </>
            )}
            {latest.length > 0 && (
              <>
                <h3 className={styles.h3}>Latest on DnB Doctor</h3>
                {list(latest)}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
