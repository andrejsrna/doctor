import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { displayFont, monoFont } from '@/app/components/brandFonts'
import { GuideFaq, GuideReleases, GuideSection as Section, PUBLISHER, faqJsonLd } from '@/app/components/guide/Guide'
import { DNB_BPM } from '@/app/components/guide/bpm'
import styles from '@/app/components/guide/guide.module.css'

export const revalidate = 3600

const URL = 'https://dnbdoctor.com/jungle-dnb'
const TITLE = 'What Is Jungle? Jungle vs Drum and Bass vs Liquid'
const DESCRIPTION = 'Hear what sets jungle apart from drum and bass and liquid. Follow the chopped breaks, trace their UK rave roots and compare three tracks by ear.'
const IMAGE = 'https://dnbdoctor.com/og-image.jpg'
const tempo = DNB_BPM.find((row) => row.name === 'Jungle')!.bpm

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DnB Doctor` }, description: DESCRIPTION, alternates: { canonical: URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: IMAGE, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE] },
}

const tracks = [
  { style: 'Jungle', name: 'Dead Dred – Dred Bass', url: 'https://chasestatus.bandcamp.com/track/dred-bass', cue: 'Hum the bending bass phrase. When it comes round again, switch your attention to the snare: little bursts of hits fit into the spaces around that same phrase.' },
  { style: 'A darker DnB roller', name: 'Bad Company UK – The Nine (Remastered)', url: 'https://badtasterecordings.bandcamp.com/track/the-nine-remastered', cue: 'Once the bass enters, tap along to the main snare. Notice how long you can keep tapping in the same place while the bass riff builds tension underneath.' },
  { style: 'Liquid DnB', name: 'High Contrast – Return of Forever', url: 'https://highcontrast.bandcamp.com/album/return-of-forever', cue: 'Play the title track. Follow the horns and strings through a change of phrase, then tune back into the drums. The tune lifts even while the beat keeps rolling.' },
]
const faq = [
  { question: 'Is jungle the same as drum and bass?', answer: 'The names overlap. Jungle helped give rise to drum and bass; today jungle often describes a break-led sound, while DnB covers a wider family that includes liquid, jump-up and neurofunk.' },
  { question: 'What BPM is jungle?', answer: `A useful starting range is ${tempo} BPM, not a cut-off. Early records can sit outside it, and jungle and liquid can share a tempo. Listen to the drum phrasing rather than relying on a BPM readout.` },
  { question: 'Does every jungle track use the Amen break?', answer: 'No. The Amen is the drum break from the Winstons’ “Amen, Brother”. Producers also cut up other breaks, including the one from Lyn Collins’ “Think (About It)”. The edits matter more than the name of the sample.' },
  { question: 'Can jungle be melodic like liquid?', answer: 'Yes. Pads, vocals and rich chords can sit over chopped jungle breaks. A useful distinction is which part carries the phrase: the changing drum pattern, the harmony, or both.' },
  { question: 'Which jungle track should I listen to first?', answer: 'Try “Dred Bass” by Dead Dred. Follow the bass once, then replay the same passage listening only to the drums. It is easier to hear how the two rhythms fit together on the second pass.' },
]
const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, mainEntityOfPage: URL, image: [IMAGE], inLanguage: 'en', about: { '@type': 'Thing', name: 'Jungle music', sameAs: 'https://en.wikipedia.org/wiki/Jungle_music' }, author: PUBLISHER, publisher: PUBLISHER },
  faqJsonLd(faq),
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dnbdoctor.com' },
    { '@type': 'ListItem', position: 2, name: 'Types of DnB', item: 'https://dnbdoctor.com/types-of-dnb' },
    { '@type': 'ListItem', position: 3, name: 'Jungle DnB', item: URL },
  ] },
]

export default function JungleDnbPage() {
  return (
    <article className={`${styles.root} ${displayFont.variable} ${monoFont.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.backdrop} aria-hidden="true"><Image src="/music-bg.jpeg" alt="" fill sizes="100vw" priority /></div>
      <header className={`${styles.wrap} ${styles.hero}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">DnB Doctor</Link> / <Link href="/types-of-dnb">Types of DnB</Link> / <span aria-current="page">Jungle</span></nav>
        <div>
          <p className={styles.kicker}><span className={styles.dot} aria-hidden="true" /> A listener’s guide to breakbeats</p>
          <h1 className={styles.title}><span className={styles.outline}>Jungle</span>{' '}<span className={styles.solid}>DnB</span></h1>
          <p className={styles.lede}>In jungle, the drums get a tune of their own. A snare skips ahead, doubles back and lands on the beat again, while a deep bass note gives you something steady to dance to.</p>
          <ul className={styles.toc} aria-label="In this guide">{[['origins','Origins'],['vs','Jungle vs DnB vs liquid'],['listen','Listening examples'],['faq','FAQ']].map(([id,label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          <div className={styles.ctas}><a className={styles.btn} href="#listen">Compare three tracks <span aria-hidden="true">↓</span></a></div>
        </div>
        <aside className={styles.answer} aria-labelledby="quick-answer">
          <p className={styles.answerHead}><span id="quick-answer">Quick answer</span><span>Jungle in 4 facts</span></p>
          <dl className={styles.facts}>{[['Roots','UK rave','early 1990s'],['Drums','Breaks','sliced and rearranged'],['Bass','Sub','dub and reggae roots'],['Tempo',tempo,'typical BPM']].map(([k,v,n]) => <div key={k}><dt>{k}</dt><dd>{v}<small>{n}</small></dd></div>)}</dl>
          <p className={styles.answerText}><strong>Jungle</strong> grew out of British breakbeat hardcore and Jamaican sound system culture. Fast, chopped drums over deep bass are its calling card.</p>
        </aside>
      </header>
      <Section id="origins" n="01" label="Origins">
        <h2 className={styles.h2}>Where did <em>jungle</em> come from?</h2>
        <p>Early-1990s London had two things jungle needed: rave producers cutting up funk and soul drum breaks, and a sound system tradition in Black British communities that put bass at the centre of the dance. Pirate stations such as Kool FM carried the music beyond the rave. The <a href="https://acm.ac.uk/a-london-sound-the-evolution-of-jungle-music/">Academy of Contemporary Music’s history of jungle</a> traces those connections.</p>
        <p>For a record you can put a date to, look at <a href="https://www.londonmuseum.org.uk/collections/v/object-1044893/we-are-ie/">London Museum’s 1991 pressing of Lennie De Ice’s “We Are IE”</a>. It pairs the Amen break with a reggae-style bassline at a pace closer to acid house. The ingredients were coming together before the tempo settled. Follow what happened next in our <Link href="/drum-and-bass-history">drum and bass timeline</Link>.</p>
      </Section>
      <Section id="vs" n="02" label="By ear">
        <h2 className={styles.h2}>Jungle vs <em>drum and bass</em> vs liquid</h2>
        <p>These aren’t three rival genres. Jungle is one of the roots of <Link href="/what-is-drum-and-bass">drum and bass</Link> as well as a sound producers still make. <Link href="/liquid-dnb">Liquid</Link> is a melodic style within DnB. Compare what the drums do, not just how quickly they go.</p>
        <div className={styles.tableWrap}><table className={styles.table} data-compact><thead><tr><th scope="col">Sound</th><th scope="col">What to listen for</th></tr></thead><tbody>
          <tr><th scope="row">Jungle</th><td>A break gets cut into pieces. Listen for a snare that repeats unexpectedly or a fill that sends the rhythm in a new direction.</td></tr>
          <tr><th scope="row">DnB roller</th><td>On a straighter two-step track, the backbeat stays put. A repeating bass riff can do much of the work the drum edits did in the jungle track.</td></tr>
          <tr><th scope="row">Liquid</th><td>Follow the chord change or sung phrase across several bars. It often carries the tune while the drums keep their momentum.</td></tr>
        </tbody></table></div>
        <p className={styles.note}>A lush pad doesn’t rule out jungle. If your ear follows the harmony on one pass and the chopped snares on the next, you’re hearing the overlap. Try the <Link href="/dnb-drum-patterns">interactive DnB drum patterns</Link> to isolate the rhythm, or compare <Link href="/dnb-bpm">typical tempos by style</Link>.</p>
      </Section>
      <Section id="listen" n="03" label="Listening examples">
        <h2 className={styles.h2}>Three tracks, <em data-tone="purple">three ways to listen</em></h2>
        <p>Start each track where the full beat comes in. Count four steady beats out loud. Which part plays against your count, and which part helps you keep it?</p>
        <ol className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))' }}>{tracks.map((t) => <li key={t.url}><a href={t.url}><span className={styles.tileTag}>{t.style} · Bandcamp</span><h3>{t.name}</h3><p>{t.cue}</p></a></li>)}</ol>
      </Section>
      <GuideReleases heading="Latest" accent="DnB" text="For a contrast with the jungle examples, explore recent releases from DnB Doctor’s neurofunk catalogue." />
      <Section id="faq" n="04" label="FAQ"><h2 className={styles.h2}>Jungle <em>FAQ</em></h2><GuideFaq items={faq} /></Section>
    </article>
  )
}
