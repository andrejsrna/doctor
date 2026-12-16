import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { displayFont, monoFont } from '@/app/components/brandFonts'
import { GuideFaq, GuideReleases, GuideSection as Section, PUBLISHER, faqJsonLd } from '@/app/components/guide/Guide'
import styles from '@/app/components/guide/guide.module.css'

export const revalidate = 3600

const URL = 'https://dnbdoctor.com/drum-and-bass-radio'
const TITLE = 'Drum and Bass Radio: Live Stations, UK FM & Catch-Up Shows'
const DESCRIPTION = 'Listen to drum and bass radio on Bassdrive, DNBRADIO and Kool FM. Find soulful DnB shows, BBC Radio 1 episodes and the UK FM range for listening in the car.'
const IMAGE = 'https://dnbdoctor.com/og-image.jpg'
export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DnB Doctor` }, description: DESCRIPTION, alternates: { canonical: URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: IMAGE, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [IMAGE] },
}

const stations = [
  { name: 'Bassdrive', url: 'https://www.bassdrive.com/', format: 'Online station · 24/7', text: 'Start here for DJ-led sets. Select Tune In to join the broadcast, or use the schedule to find a particular selector. Bassdrive lists show times in your local time.' },
  { name: 'DNBRADIO', url: 'https://dnbradio.com/', format: 'Online station · 24/7', text: 'A Denver-based stream for drum and bass and jungle. Press play to join the current set; pick a recorded mix instead if you want to hear the opening track.' },
  { name: 'Kool FM', url: 'https://www.rinse.fm/channels/kool', format: 'London station · listen online via Rinse', text: 'A good first stop for jungle: try the Kool Originals sets for old-school selections. Use On air for the live channel or choose a dated set under Kool Highlights to listen back.' },
]
const shows = [
  { name: 'Deep Soul Sessions', url: 'https://www.bassdrive.com/radio/deep-soul-sessions', format: 'Show on Bassdrive · online', text: 'For the melodic side of DnB, look for Donovan “Badboy” Smith on the Bassdrive schedule. His deep, soulful selections make this a useful starting point for liquid listeners; not every set on the station plays that style.' },
  { name: 'Radio 1’s Drum & Bass Show', url: 'https://www.bbc.co.uk/programmes/b09c12lj', format: 'Show on BBC Radio 1 · UK FM or online', text: 'Choose a Charlie Tee episode for new records, guests and exclusives. The BBC programme page separates Available now from Coming up: use the first to hear a full show, the second to catch the next broadcast on the radio.' },
]
const faq = [
  { question: 'Where can I listen to drum and bass radio around the clock?', answer: 'Bassdrive and DNBRADIO both run 24/7 online stations. Starting the live player joins the broadcast in progress; it does not restart the DJ’s set.' },
  { question: 'What frequency is drum and bass radio on in the UK?', answer: 'There is no UK-wide drum and bass frequency. BBC Radio 1 carries a specialist show and lists 97–99 FM as its national range. The exact frequency depends on your local transmitter; the show itself has no separate frequency.' },
  { question: 'Where can I find liquid drum and bass radio?', answer: 'Look for Deep Soul Sessions on Bassdrive for soulful drum and bass. Check the station schedule before tuning in: it is a named show, not a separate all-day liquid channel.' },
  { question: 'Can I listen to Kool FM after a show has finished?', answer: 'Yes. The Kool channel on Rinse lists dated episodes and genre tags. Choose an episode rather than the live player to hear a recorded set from the start.' },
  { question: 'Is there a way to hear just neurofunk?', answer: 'These stations mix several styles. For a full set of heavier, technical drum and bass without waiting for a particular DJ’s slot, choose a recorded neurofunk mix instead.' },
]

function Directory({ entries }: { entries: typeof stations }) {
  return <ul className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))' }}>
    {entries.map(({ name, url, format, text }) => <li key={url}><a href={url}>
      <span className={styles.tileTag}>{format}</span><h3>{name} <span aria-hidden="true">↗</span></h3><p>{text}</p>
    </a></li>)}
  </ul>
}

export default function DrumAndBassRadioPage() {
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, mainEntityOfPage: URL, image: [IMAGE], author: PUBLISHER, publisher: PUBLISHER, dateModified: '2026-12-16' },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Drum and bass radio stations and shows', itemListElement: [...stations, ...shows].map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.name, url: e.url })) },
    faqJsonLd(faq),
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dnbdoctor.com' },
      { '@type': 'ListItem', position: 2, name: 'Drum and bass radio', item: URL },
    ] },
  ]
  return <article className={`${styles.root} ${displayFont.variable} ${monoFont.variable}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className={styles.backdrop} aria-hidden="true"><Image src="/music-bg.jpeg" alt="" fill sizes="100vw" priority /></div>
    <header className={`${styles.wrap} ${styles.hero}`}>
      <nav className={styles.crumbs} aria-label="Breadcrumb"><Link href="/">DnB Doctor</Link><span aria-hidden="true">/</span><span aria-current="page">Drum and bass radio</span></nav>
      <div><p className={styles.kicker}><span className={styles.dot} aria-hidden="true" /> Listening directory</p>
        <h1 className={styles.title}><span className={styles.outline}>Drum and bass</span>{' '}<span className={styles.solid}>radio</span></h1>
        <p className={styles.lede}>For a set that’s already rolling, tune into Bassdrive or DNBRADIO. For London jungle, open Kool FM. If you’d rather hear the first blend than join halfway through, pick a recorded episode below.</p>
        <ul className={styles.toc} aria-label="On this page">{[['stations', 'Live stations'], ['shows', 'Specialist shows'], ['fm', 'UK frequencies'], ['faq', 'FAQ']].map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        <div className={styles.ctas}><a className={styles.btn} href={stations[0].url}>Listen on Bassdrive ↗</a><a className={styles.btnGhost} href="#shows">Find a show</a></div>
      </div>
      <aside className={styles.answer} aria-label="Quick answer"><p className={styles.answerHead}><span>Quick answer</span><span>Pick a signal</span></p>
        <dl className={styles.facts}>
          <div><dt>Continuous DnB</dt><dd>DNBRADIO<small>Online stream</small></dd></div>
          <div><dt>Jungle</dt><dd>Kool FM<small>Live or replay</small></dd></div>
          <div><dt>Soulful sets</dt><dd>Deep Soul Sessions<small>Bassdrive show</small></dd></div>
          <div><dt>UK FM dial</dt><dd>BBC Radio 1<small>During the DnB show</small></dd></div>
        </dl></aside>
    </header>
    <Section id="stations" n="01" label="Live stations"><h2 className={styles.h2}>Drum and bass <em>radio stations</em></h2>
      <p>Each link opens the station’s own listening page. All three live streams were checked on <time dateTime="2026-12-16">16 December 2026</time>.</p>
      <Directory entries={stations} /><p className={styles.note}>Prefer VLC to a browser tab? DNBRADIO’s <a href="https://dnbradio.com/how-to-listen">player guide</a> has stream URLs and a lower-bandwidth AAC option for mobile data.</p>
    </Section>
    <Section id="shows" n="02" label="Programmes"><h2 className={styles.h2}>Two shows to <em>tune in for</em></h2><Directory entries={shows} /></Section>
    <Section id="fm" n="03" label="UK frequencies"><h2 className={styles.h2}>Listening on <em>UK FM</em></h2>
      <p>In the car, tune to BBC Radio 1 during its Drum &amp; Bass Show. The BBC lists <strong>97–99 FM</strong> for Radio 1, not for drum and bass all day. Its <a href="https://www.bbc.co.uk/reception/help-guides/fmmw-radio/fm-and-am-radio-frequencies">FM frequency guide</a> links to a transmitter checker for the exact setting where you are.</p>
      <p>Bassdrive and DNBRADIO use an internet connection rather than an FM preset. For Kool FM, use the Rinse channel linked above rather than relying on an old London pirate-radio frequency.</p>
    </Section>
    <Section id="on-demand" n="04" label="On demand"><h2 className={styles.h2}>In the mood for <em>neurofunk?</em></h2>
      <p>For a DJ’s transitions from start to finish, play one of our <Link href="/neurofunk-dnb-mixes">recorded neurofunk mixes</Link>. To pick individual tracks and save the ones you like, try the <Link href="/neurofunk-spotify">neurofunk Spotify playlists</Link>. Neither is a live station.</p>
    </Section>
    <Section id="faq" n="05" label="FAQ"><h2 className={styles.h2}>Radio <em>FAQ</em></h2><GuideFaq items={faq} /></Section>
    <GuideReleases heading="Beyond the" accent="broadcast" text="Explore recent releases from DnB Doctor." />
  </article>
}
