import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { displayFont, monoFont } from '@/app/components/brandFonts'
import { GuideFaq, GuideReleases, GuideSection as Section, PUBLISHER, faqJsonLd } from '@/app/components/guide/Guide'
import styles from '@/app/components/guide/guide.module.css'
import { eras, tracks } from './tracks'

export const revalidate = 3600
const URL = 'https://dnbdoctor.com/best-drum-and-bass-songs'
const IMAGE = 'https://dnbdoctor.com/og-image.jpg'
const TITLE = `Best Drum and Bass Songs: ${tracks.length} Tracks Across Four Decades`
const DESCRIPTION = 'Hear drum and bass change from Goldie’s Inner City Life to Baddadan. Ten editorial picks with listening notes on jungle, liquid, jump-up, dancefloor and neurofunk.'
export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DnB Doctor` }, description: DESCRIPTION, alternates: { canonical: URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: IMAGE, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE] },
}
const FAQ = [
  { question: 'What are the best drum and bass songs for a beginner?', answer: 'Try Inner City Life for the vocal, Brown Paper Bag for the bass riff and Slam for a big dancefloor hook. Whichever part stays with you is a good starting point for the rest of the guide.' },
  { question: 'Which tracks should I try if I like melodic drum and bass?', answer: 'Start with Racing Green by High Contrast, then play Even If by Calibre. Racing Green carries its melody over a driving break; Even If gives the piano and vocal more room.' },
  { question: 'What is a good first neurofunk track?', answer: 'Dead Limit by Noisia & The Upbeats is our pick. Listen for changes in the texture and length of the bass notes, not just their pitch.' },
  { question: 'Which songs show the difference between jungle and jump-up?', answer: 'Compare Wolf by Shy FX with Mr Happy by DJ Hazard & D Minds. In Wolf, follow the tumbling drum fills; in Mr Happy, follow the gaps between bass stabs. Both move the floor, but the hook sits in a different place.' },
  { question: 'Is this a ranking of the most streamed DnB songs?', answer: 'No. We chose tracks for the contrast between them and put them in chronological order. The dates describe the records, not their positions in a chart.' },
]
const quickPicks = [['For vocals', 'Inner City Life', 'Goldie'], ['For the riff', 'Brown Paper Bag', 'Roni Size & Reprazent'], ['For jump-up', 'Mr Happy', 'DJ Hazard & D Minds'], ['For neurofunk', 'Dead Limit', 'Noisia & The Upbeats']]
const listId = `${URL}#recordings`
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, image: [IMAGE], mainEntityOfPage: URL, author: PUBLISHER, publisher: PUBLISHER, mainEntity: { '@id': listId } },
  { '@context': 'https://schema.org', '@type': 'ItemList', '@id': listId, name: TITLE, numberOfItems: tracks.length, itemListElement: tracks.map((track, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'MusicRecording', name: track.title, creditText: track.artist, genre: track.style, url: track.url } })) },
  faqJsonLd(FAQ),
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'DnB Doctor', item: 'https://dnbdoctor.com' },
    { '@type': 'ListItem', position: 2, name: 'What is DnB', item: 'https://dnbdoctor.com/what-is-drum-and-bass' },
    { '@type': 'ListItem', position: 3, name: 'Best drum and bass songs', item: URL },
  ] },
]

export default function BestDrumAndBassSongsPage() {
  return (
    <article className={`${styles.root} ${displayFont.variable} ${monoFont.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.backdrop} aria-hidden="true"><Image src="/music-bg.jpeg" alt="" fill sizes="100vw" priority /></div>
      <header className={`${styles.wrap} ${styles.hero}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">DnB Doctor</Link> / <Link href="/what-is-drum-and-bass">What is DnB</Link> / <span aria-current="page">Best songs</span></nav>
        <div>
          <p className={styles.kicker}><span className={styles.dot} aria-hidden="true" /> Listening guide {'//'} Editorial picks</p>
          <h1 className={styles.title}><span className={styles.outline}>Best drum and bass </span><span className={styles.solid}>songs</span></h1>
          <p className={styles.lede}>Start with Goldie for the voice, Pendulum for the riff, or Noisia &amp; The Upbeats for the bass. We picked ten records for what you can hear in each one, not for their streaming numbers. Play them in order to travel from 1994 to 2023, or jump straight to a decade.</p>
          <ul className={styles.toc} aria-label="In this guide">{eras.map(era => <li key={era.id}><a href={`#${era.id}`}>{era.label}</a></li>)}<li><a href="#faq">FAQ</a></li></ul>
        </div>
        <aside className={styles.answer} aria-label="Quick answer"><p className={styles.answerHead}><span>Quick answer</span><span>First record to play</span></p>
          <dl className={styles.facts}>{quickPicks.map(([mood, title, artist]) => <div key={mood}><dt>{mood}</dt><dd>{title}<small>{artist}</small></dd></div>)}</dl>
        </aside>
      </header>
      {eras.map((era, i) => <Section key={era.id} id={era.id} n={`0${i + 1}`} label={era.label}>
        <h2 className={styles.h2}><em>{era.label}:</em> {era.heading}</h2><p>{era.intro}</p>
        {tracks.filter(t => t.era === era.id).map(t => <div key={t.url}>
          <h3>{t.artist} · <a href={t.url} aria-label={`Listen to ${t.title} by ${t.artist} on Apple Music`}>{t.title}</a></h3>
          <p><strong>{t.year} · {t.style}.</strong> {t.note}</p>
        </div>)}
      </Section>)}
      <Section id="next" n="05" label="Keep listening"><h2 className={styles.h2}>Where to <em>go next</em></h2>
        <p>If you put Calibre on repeat, try the <Link href="/liquid-dnb">liquid DnB guide</Link>. For more bass hooks like Mr Happy, head to <Link href="/jump-up-dnb">jump-up</Link>. If Dead Limit was your pick, hear how a DJ places that kind of drop in a set with our <Link href="/neurofunk-dnb-mixes">neurofunk mixes</Link>.</p>
        <p>For the scenes behind the records, read the <Link href="/drum-and-bass-history">history of drum and bass</Link> or find <Link href="/drum-and-bass-artists">more artists by style</Link>.</p>
      </Section>
      <GuideReleases heading="From the" accent="label" text="For a different listening session, try these releases from the DnB Doctor catalogue." />
      <Section id="faq" n="06" label="FAQ"><h2 className={styles.h2}>Listening guide <em>FAQ</em></h2><GuideFaq items={FAQ} /></Section>
    </article>
  )
}
