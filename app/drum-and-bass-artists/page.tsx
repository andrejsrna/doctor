import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { displayFont, monoFont } from '@/app/components/brandFonts'
import { GuideFaq, GuideReleases, GuideRoster, GuideSection as Section, PUBLISHER, faqJsonLd } from '@/app/components/guide/Guide'
import styles from '@/app/components/guide/guide.module.css'

export const revalidate = 3600

const URL = 'https://dnbdoctor.com/drum-and-bass-artists'
const TITLE = 'Best Drum and Bass Artists: Pioneers, Big Names & Artists by Style'
const DESCRIPTION =
  'The drum and bass artists to know: pioneers like Goldie and LTJ Bukem, big names like Andy C and Pendulum, and who to start with in liquid, neurofunk, jump-up and jungle.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DnB Doctor` },
  description: DESCRIPTION,
  keywords:
    'drum and bass artists, best drum and bass artists, dnb artists, famous drum and bass artists, uk drum and bass artists, liquid drum and bass artists, neurofunk artists, jump up dnb artists',
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: URL,
    images: [{ url: 'https://dnbdoctor.com/og-image.jpg', width: 1200, height: 630, alt: 'Drum and bass artists guide' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['https://dnbdoctor.com/og-image.jpg'] },
}

const TOC = [
  ['#pioneers', 'Pioneers'],
  ['#big-names', 'Big names'],
  ['#by-style', 'Artists by style'],
  ['#uk', 'UK & beyond'],
  ['#new', 'New artists'],
  ['#faq', 'FAQ'],
] as const

const PIONEERS = [
  ['Goldie', 'Founded Metalheadz; his 1995 album Timeless showed drum and bass could be an album art form'],
  ['LTJ Bukem', 'Atmospheric, jazzy drum and bass and the Good Looking Records label — an ancestor of liquid'],
  ['Fabio & Grooverider', 'Residents of the Rage club nights that shaped the early sound, later long-running radio DJs'],
  ['Roni Size / Reprazent', 'Bristol collective whose album New Forms won the 1997 Mercury Prize'],
  ['Andy C', 'Co-founded RAM Records in 1992 and became one of the most celebrated DJs in the genre'],
  ['Ed Rush & Optical', 'Dark, tech-heavy productions on Virus Recordings that laid the groundwork for neurofunk'],
  ['Shy FX', 'Jungle anthem “Original Nuttah” with UK Apachi (1994); later founded Digital Soundboy'],
  ['Congo Natty', 'Jungle originator who kept the raw, reggae-rooted sound alive for decades'],
] as const

const BIG_NAMES = [
  ['Pendulum', 'Australian act that took rock-edged drum and bass to arenas, starting with Hold Your Colour (2005)'],
  ['Chase & Status', 'UK duo who crossed drum and bass over into the charts and festival main stages'],
  ['Sub Focus', 'RAM Records producer known for big, polished dancefloor drum and bass'],
  ['Noisia', 'Dutch trio whose sound design defined modern neurofunk'],
  ['Netsky', 'Belgian producer of bright, catchy liquid with pop crossover'],
  ['Camo & Krooked', 'Austrian duo moving between dancefloor energy and musical liquid'],
  ['Calibre', 'Northern Irish producer and founder of Signature Records; a reference for soulful rollers'],
  ['High Contrast', 'Welsh producer behind some of the best-known melodic, uplifting drum and bass'],
] as const

const BY_STYLE = [
  { style: 'Liquid', href: '/liquid-dnb', artists: 'Calibre, LSB, Hybrid Minds, High Contrast, Netsky, Etherwood', labels: 'Hospital Records, Liquicity' },
  { style: 'Dancefloor', href: '/types-of-dnb#dancefloor', artists: 'Sub Focus, Dimension, Wilkinson, Culture Shock', labels: 'RAM Records' },
  { style: 'Neurofunk', href: '/neurofunk-dnb#artists', artists: 'Noisia, Mefjus, Phace, Black Sun Empire, Imanu', labels: 'Eatbrain, Vision, DnB Doctor' },
  { style: 'Jump-Up', href: '/types-of-dnb#jump-up', artists: 'DJ Hazard, Macky Gee, Kanine, Bladerunner', labels: 'Playaz, Low Down Deep' },
  { style: 'Jungle', href: '/types-of-dnb#jungle', artists: 'Shy FX, Congo Natty, DJ Hype, Remarc', labels: 'Reinforced, Suburban Base' },
  { style: 'Techstep', href: '/types-of-dnb#techstep', artists: 'Ed Rush & Optical, Bad Company, Dom & Roland', labels: 'Virus, No U-Turn' },
  { style: 'Halftime', href: '/types-of-dnb#halftime', artists: 'Ivy Lab, Alix Perez', labels: '20/20 LDN, 1985 Music' },
] as const

const FAQ = [
  {
    question: 'Who are the best drum and bass artists?',
    answer:
      'There is no single answer, but a fair starting list is Goldie, LTJ Bukem, Andy C, Roni Size, Ed Rush & Optical, Pendulum, Chase & Status, Sub Focus, Noisia, Calibre and High Contrast. Together they cover the pioneers, the crossover stars and the most influential producers of each style.',
  },
  {
    question: 'Who is the most famous drum and bass artist?',
    answer:
      'Outside the scene, Pendulum and Chase & Status are probably the most widely known, thanks to arena shows and chart hits. Inside the scene, Andy C and Goldie are the names most often called legends.',
  },
  {
    question: 'Who invented drum and bass?',
    answer:
      'No single person. Drum and bass grew out of the UK jungle and rave scene in the early 1990s. Goldie, LTJ Bukem, Fabio & Grooverider, Roni Size and Andy C are among the artists who shaped it. The full story is in our history of drum and bass.',
  },
  {
    question: 'Who are the best UK drum and bass artists?',
    answer:
      'Most of the genre’s key names are British: Goldie, Andy C, Roni Size, Shy FX, Chase & Status, Sub Focus, Wilkinson, Hybrid Minds and DJ Hazard, among many others. London, Bristol and Birmingham have all been important drum and bass cities.',
  },
  {
    question: 'Who are the best liquid drum and bass artists?',
    answer:
      'Calibre, LSB, Hybrid Minds, High Contrast, Netsky, London Elektricity, Logistics and Etherwood are good places to start. Labels like Hospital Records and Liquicity are reliable sources of new liquid.',
  },
  {
    question: 'Who are the best neurofunk artists?',
    answer:
      'Noisia, Mefjus, Phace, Black Sun Empire and Imanu are the reference points, building on the earlier techstep of Ed Rush & Optical. For newer neurofunk producers, explore labels like Eatbrain, Vision and DnB Doctor.',
  },
]

export default function DrumAndBassArtistsPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESCRIPTION,
      image: ['https://dnbdoctor.com/og-image.jpg'],
      mainEntityOfPage: URL,
      datePublished: '2026-12-06',
      dateModified: '2026-12-06',
      about: { '@type': 'Thing', name: 'Drum and bass', sameAs: 'https://en.wikipedia.org/wiki/Drum_and_bass' },
      author: { '@type': 'Organization', name: 'DnB Doctor', url: 'https://dnbdoctor.com' },
      publisher: PUBLISHER,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Drum and bass artists to know',
      itemListElement: [...PIONEERS, ...BIG_NAMES].map(([name], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'MusicGroup', name, genre: 'Drum and bass' },
      })),
    },
    faqJsonLd(FAQ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dnbdoctor.com' },
        { '@type': 'ListItem', position: 2, name: 'Drum and bass artists', item: URL },
      ],
    },
  ]

  return (
    <article className={`${styles.root} ${displayFont.variable} ${monoFont.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className={styles.backdrop} aria-hidden="true">
        <Image src="/music-bg.jpeg" alt="" fill sizes="100vw" priority />
      </div>

      <header className={`${styles.wrap} ${styles.hero}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">DnB Doctor</Link> <span aria-hidden="true">/</span> <span aria-current="page">Drum and bass artists</span>
        </nav>

        <div>
          <p className={styles.kicker}>
            <span className={styles.dot} aria-hidden="true" /> Who to listen to first
          </p>
          <h1 className={styles.title}>
            <span className={styles.outline}>Drum &amp; Bass</span>
            <span className={styles.solid}>Artists</span>
          </h1>
          <p className={styles.lede}>
            The <Link href="/what-is-drum-and-bass">drum and bass</Link> artists worth knowing: the pioneers who built the
            genre, the names that took it to arenas, and who to start with in each style — from liquid to neurofunk.
          </p>
          <ul className={styles.toc} aria-label="In this guide">
            {TOC.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <div className={styles.ctas}>
            <Link href="/types-of-dnb" className={styles.btn}>
              Types of DnB <span aria-hidden="true">→</span>
            </Link>
            <Link href="/artists" className={styles.btnGhost}>
              DnB Doctor artists
            </Link>
          </div>
        </div>

        <aside className={styles.answer} aria-labelledby="quick-answer">
          <p className={styles.answerHead}>
            <span id="quick-answer">Quick answer</span>
            <span>Start with these</span>
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Pioneers</dt>
              <dd>
                Goldie<small>LTJ Bukem, Andy C</small>
              </dd>
            </div>
            <div>
              <dt>Crossover</dt>
              <dd>
                Pendulum<small>Chase &amp; Status</small>
              </dd>
            </div>
            <div>
              <dt>Neurofunk</dt>
              <dd>
                Noisia<small>Mefjus, Phace</small>
              </dd>
            </div>
            <div>
              <dt>Liquid</dt>
              <dd>
                Calibre<small>Hybrid Minds, LSB</small>
              </dd>
            </div>
          </dl>
          <p className={styles.answerText}>
            <strong>The best drum and bass artists</strong> depend on the style you like — but these names are the
            safest place to start.
          </p>
        </aside>
      </header>

      <Section id="pioneers" n="01" label="Pioneers">
        <h2 className={styles.h2}>
          The <em>pioneers</em> of drum and bass
        </h2>
        <p>
          Drum and bass grew out of the UK jungle and rave scene in the early &apos;90s. These are the artists who shaped
          its sound, its labels and its club culture. More context in the{' '}
          <Link href="/drum-and-bass-history">history of drum and bass</Link>.
        </p>
        <dl className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          {PIONEERS.map(([name, note]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="big-names" n="02" label="Big names">
        <h2 className={styles.h2}>
          Famous drum and bass <em data-tone="purple">artists</em>
        </h2>
        <p>
          The names that carried drum and bass to festival main stages, the charts and a global audience — and the
          producers other producers study.
        </p>
        <dl className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          {BIG_NAMES.map(([name, note]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="by-style" n="03" label="By style">
        <h2 className={styles.h2}>
          DnB artists <em>by style</em>
        </h2>
        <p>
          Drum and bass is a family of styles. If you know which one you like, start with these artists and labels — the
          style name opens a full guide.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table} data-compact>
            <thead>
              <tr>
                <th scope="col">Style</th>
                <th scope="col">Artists &amp; labels to start with</th>
              </tr>
            </thead>
            <tbody>
              {BY_STYLE.map((r) => (
                <tr key={r.style}>
                  <th scope="row">
                    <Link href={r.href}>{r.style}</Link>
                  </th>
                  <td>
                    {r.artists}
                    <br />
                    <span style={{ opacity: 0.6 }}>Labels: {r.labels}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>
          Not sure which style is yours? Compare all seven in <Link href="/types-of-dnb">Types of DnB</Link>, or dig into the
          labels behind the dark side in the <Link href="/neurofunk-labels">neurofunk labels guide</Link>.
        </p>
      </Section>

      <Section id="uk" n="04" label="UK & beyond">
        <h2 className={styles.h2}>
          UK drum and bass artists — <em data-tone="purple">and beyond</em>
        </h2>
        <p>
          Drum and bass is a British invention, and most of its legends are from the UK: <strong>London</strong> (Goldie,
          Andy C, Shy FX, Chase &amp; Status), <strong>Bristol</strong> (Roni Size and the Full Cycle crew) and{' '}
          <strong>Birmingham</strong> (DJ Hazard and the jump-up scene).
        </p>
        <p>
          Since the 2000s the genre has gone global. The <strong>Netherlands</strong> gave it Noisia, Black Sun Empire and
          Imanu; <strong>Belgium</strong> Netsky and Alix Perez; <strong>Austria</strong> Camo &amp; Krooked and Mefjus;{' '}
          <strong>Australia</strong> Pendulum. Today Central and Eastern Europe is one of the most active regions for new
          neurofunk.
        </p>
      </Section>

      <Section id="new" n="05" label="New artists">
        <h2 className={styles.h2}>
          New neurofunk artists on <em>DnB Doctor</em>
        </h2>
        <p>
          Looking past the big names? DnB Doctor is an independent <Link href="/neurofunk-dnb">neurofunk</Link> label
          releasing new producers every month. These are the acts with the most releases on the label:
        </p>
        <GuideRoster take={16} />
        <div className={styles.ctas}>
          <Link href="/artists" className={styles.btn}>
            All DnB Doctor artists <span aria-hidden="true">→</span>
          </Link>
          <Link href="/submit-demo" className={styles.btnGhost}>
            Submit your demo
          </Link>
        </div>
      </Section>

      <GuideReleases heading="Fresh" accent="DnB" text="The latest drum and bass releases from DnB Doctor artists." />

      <Section id="next" n="06" label="Keep exploring">
        <h2 className={styles.h2}>
          Keep <em data-tone="purple">exploring</em>
        </h2>
        <ul className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          <li>
            <Link href="/types-of-dnb">
              <span className={styles.tileTag}>Guide</span>
              <h3>Types of DnB</h3>
              <p>Liquid, dancefloor, neurofunk, jump-up, jungle, techstep and halftime compared.</p>
            </Link>
          </li>
          <li>
            <Link href="/neurofunk-labels">
              <span className={styles.tileTag}>Labels</span>
              <h3>Neurofunk &amp; DnB labels</h3>
              <p>From Eatbrain to the underground: the labels to follow.</p>
            </Link>
          </li>
          <li>
            <Link href="/neurofunk-dnb-mixes">
              <span className={styles.tileTag}>Mixes</span>
              <h3>Neurofunk DnB mixes</h3>
              <p>DJ sets full of new names, with tracklists.</p>
            </Link>
          </li>
          <li>
            <Link href="/drum-and-bass-history">
              <span className={styles.tileTag}>History</span>
              <h3>When did DnB start?</h3>
              <p>From jungle and rave to today&apos;s global scene.</p>
            </Link>
          </li>
        </ul>
      </Section>

      <Section id="faq" n="07" label="FAQ">
        <h2 className={styles.h2}>
          Drum and bass artists <em>FAQ</em>
        </h2>
        <GuideFaq items={FAQ} />
      </Section>

      <section className={`${styles.wrap} ${styles.closing}`}>
        <blockquote>
          “Every legend started as an <span>unknown name</span> on a small label.”
        </blockquote>
        <cite>— DnB Doctor</cite>
      </section>
    </article>
  )
}
