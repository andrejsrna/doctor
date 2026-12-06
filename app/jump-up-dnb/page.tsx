import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { displayFont, monoFont } from '@/app/components/brandFonts'
import { GuideFaq, GuideReleases, GuideSection as Section, PUBLISHER, faqJsonLd } from '@/app/components/guide/Guide'
import { DNB_BPM } from '@/app/components/guide/bpm'
import styles from '@/app/components/guide/guide.module.css'

export const revalidate = 3600

const URL = 'https://dnbdoctor.com/jump-up-dnb'
const TITLE = 'What Is Jump Up DnB? Jump Up Drum and Bass Explained (BPM, Artists)'
const DESCRIPTION =
  'Jump up DnB is the bouncy, rave side of drum and bass: ~174 BPM, simple punchy drums and big wobbling bass riffs. Origins, jump up vs neurofunk, artists, labels and FAQ.'

const bpm = (name: string) => DNB_BPM.find((r) => r.name === name)?.bpm ?? '170–176'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | DnB Doctor` },
  description: DESCRIPTION,
  keywords:
    'jump up dnb, jump up drum and bass, what is jump up dnb, jump up dnb artists, jump up vs neurofunk, jump up dnb bpm, jump up dnb labels, jump up dnb sample pack',
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: URL,
    images: [{ url: 'https://dnbdoctor.com/og-image.jpg', width: 1200, height: 630, alt: 'Jump up DnB guide' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['https://dnbdoctor.com/og-image.jpg'] },
}

const TOC = [
  ['#what', 'What is jump up'],
  ['#sound', 'The sound'],
  ['#vs', 'Jump up vs neurofunk'],
  ['#origins', 'Origins'],
  ['#artists', 'Artists & labels'],
  ['#faq', 'FAQ'],
] as const

const SOUND = [
  ['Bass', 'Loud, wobbling mid-bass riffs that act as the hook — often call-and-response between two bass sounds'],
  ['Drums', 'Simple, punchy two-step beats; the drums leave space so the bass can bounce'],
  ['Structure', 'Short intro, build, then a drop that repeats one memorable riff — made for DJs and big crowds'],
  ['Samples', 'Vocal shouts, film quotes and MC-friendly gaps; humour is part of the style'],
  ['Mood', 'Playful, cheeky, high-energy — less serious than most other DnB'],
  ['Tempo', `${bpm('Jump-Up')} BPM, almost always 174`],
] as const

const COMPARE = [
  { style: 'Jump up', bpm: bpm('Jump-Up'), focus: 'Bass riffs, hooks, drops', mood: 'Bouncy, playful', href: null },
  { style: 'Neurofunk', bpm: bpm('Neurofunk'), focus: 'Bass design, precision drums', mood: 'Dark, technical', href: '/neurofunk-dnb' },
  { style: 'Dancefloor', bpm: bpm('Dancefloor'), focus: 'Big leads, vocal hooks', mood: 'Euphoric, festival', href: '/types-of-dnb#dancefloor' },
  { style: 'Liquid', bpm: bpm('Liquid'), focus: 'Chords, vocals, warm bass', mood: 'Melodic, uplifting', href: '/liquid-dnb' },
] as const

const ARTISTS = [
  ['DJ Hype', 'Jungle and jump up pioneer, co-founder of the Playaz label'],
  ['DJ Zinc', 'Produced “Super Sharp Shooter”, a jump up blueprint'],
  ['DJ Hazard', 'Heavy, minimal jump up — one of the biggest names of the style'],
  ['Macky Gee', 'Brought jump up back to big crowds in the 2010s'],
  ['Kanine', 'Energetic, rave-ready jump up'],
  ['Bladerunner', 'Gritty jump up with jungle roots'],
] as const

const LABELS = ['Playaz', 'Low Down Deep']

const FAQ = [
  {
    question: 'What is jump up DnB?',
    answer:
      'Jump up (jump-up drum and bass) is the bouncy, rave-focused style of drum and bass: simple punchy drums at around 174 BPM under loud, wobbling bass riffs that work as the main hook. It is energetic, playful and made for big crowds and MCs.',
  },
  {
    question: 'What BPM is jump up DnB?',
    answer: `Jump up sits at the same tempo as other drum and bass — usually ${bpm('Jump-Up')} BPM, most often exactly 174. It feels bouncier because of the sparse drums and the rhythm of the bass riffs, not because it is faster.`,
  },
  {
    question: 'What is the difference between jump up and neurofunk?',
    answer:
      'Both are bass-led, but they aim at different things. Jump up keeps the drums simple and builds the track around one catchy, bouncy bass riff — fun first. Neurofunk is darker and more technical: dense drum programming, detailed bass sound design and sci-fi tension.',
  },
  {
    question: 'Where did jump up come from?',
    answer:
      'Jump up grew out of jungle in the mid-1990s. Tracks like “Super Sharp Shooter” by The Ganja Kru (DJ Hype, DJ Zinc and Pascal, 1996) set the template: a playful bass riff, simple drums and a big crowd reaction.',
  },
  {
    question: 'Who are the best jump up DnB artists to start with?',
    answer:
      'For the roots, start with DJ Hype and DJ Zinc. For the modern sound, try DJ Hazard, Macky Gee, Kanine and Bladerunner. Playaz and Low Down Deep are good labels to follow.',
  },
  {
    question: 'Is there a free jump up DnB sample pack?',
    answer:
      'DnB Doctor offers a free sample pack with 60 royalty-free 24-bit WAV files at 174 BPM — bass loops, drum loops, tops and bass one-shots; enter your email on the release page and the link is sent to you. It is made for neurofunk, but the drums and basses work as a starting point for jump up too.',
  },
]

export default function JumpUpDnbPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: TITLE,
      description: DESCRIPTION,
      image: ['https://dnbdoctor.com/og-image.jpg'],
      mainEntityOfPage: URL,
      datePublished: '2026-12-07',
      dateModified: '2026-12-07',
      about: { '@type': 'Thing', name: 'Jump-up drum and bass', sameAs: 'https://www.wikidata.org/wiki/Q46649' },
      author: { '@type': 'Organization', name: 'DnB Doctor', url: 'https://dnbdoctor.com' },
      publisher: PUBLISHER,
    },
    faqJsonLd(FAQ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dnbdoctor.com' },
        { '@type': 'ListItem', position: 2, name: 'Types of DnB', item: 'https://dnbdoctor.com/types-of-dnb' },
        { '@type': 'ListItem', position: 3, name: 'Jump up DnB', item: URL },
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
          <Link href="/">DnB Doctor</Link> <span aria-hidden="true">/</span> <Link href="/types-of-dnb">Types of DnB</Link>{' '}
          <span aria-hidden="true">/</span> <span aria-current="page">Jump up DnB</span>
        </nav>

        <div>
          <p className={styles.kicker}>
            <span className={styles.dot} aria-hidden="true" /> The bouncy side of drum and bass
          </p>
          <h1 className={styles.title}>
            <span className={styles.outline}>Jump up</span>
            <span className={styles.solid}>DnB</span>
          </h1>
          <p className={styles.lede}>
            Jump up — short for jump up <Link href="/what-is-drum-and-bass">drum and bass</Link> — is the bouncy, rave
            style of DnB: simple punchy drums at ~174 BPM under loud, wobbling bass riffs built to make a crowd jump.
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
              All types of DnB <span aria-hidden="true">→</span>
            </Link>
            <Link href="/dnb-bpm" className={styles.btnGhost}>
              DnB BPM explained
            </Link>
          </div>
        </div>

        <aside className={styles.answer} aria-labelledby="quick-answer">
          <p className={styles.answerHead}>
            <span id="quick-answer">Quick answer</span>
            <span>Jump up in 4 facts</span>
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Tempo</dt>
              <dd>
                174<small>BPM, like all DnB</small>
              </dd>
            </div>
            <div>
              <dt>Roots</dt>
              <dd>
                Mid-&apos;90s<small>out of jungle</small>
              </dd>
            </div>
            <div>
              <dt>Core</dt>
              <dd>
                Bass riff<small>the riff is the hook</small>
              </dd>
            </div>
            <div>
              <dt>Mood</dt>
              <dd>
                Bouncy<small>playful, rave energy</small>
              </dd>
            </div>
          </dl>
          <p className={styles.answerText}>
            <strong>Jump up</strong> is drum and bass built around one big, cheeky bass riff: sparse drums, a huge drop
            and a crowd that jumps on every bar.
          </p>
        </aside>
      </header>

      <Section id="what" n="01" label="Definition">
        <h2 className={styles.h2}>
          What is <em>jump up</em> drum and bass?
        </h2>
        <p>
          Jump up is a style of DnB that puts <strong>energy and fun</strong> first. The drums roll at{' '}
          <Link href="/dnb-bpm">174 BPM</Link> like the rest of the genre, but they stay simple and leave room for the star
          of the track: <strong>a loud, wobbling, bouncing bassline</strong> that works like a chorus. It is music for
          raves, festivals and MCs rather than for headphones.
        </p>
        <p>
          You will see it written as <strong>jump up</strong>, <strong>jump-up</strong>, <strong>jump up DnB</strong> or{' '}
          <strong>jump up drum and bass</strong>. They all mean the same thing.
        </p>
      </Section>

      <Section id="sound" n="02" label="The sound">
        <h2 className={styles.h2}>
          What jump up <em data-tone="purple">sounds like</em>
        </h2>
        <dl className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          {SOUND.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="vs" n="03" label="Jump up vs neurofunk">
        <h2 className={styles.h2}>
          Jump up vs <em>neurofunk</em>
        </h2>
        <p>
          Jump up and neurofunk are the two most bass-heavy styles of DnB, and fans argue about them all the time. Both
          live at the same tempo; the difference is <strong>what the bass is for</strong>.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Style</th>
                <th scope="col">BPM</th>
                <th scope="col">Focus</th>
                <th scope="col">Mood</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.style}>
                  <th scope="row">{r.href ? <Link href={r.href}>{r.style}</Link> : r.style}</th>
                  <td className={styles.bpm}>{r.bpm}</td>
                  <td>{r.focus}</td>
                  <td>{r.mood}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.box}>
          <h3 className={styles.boxTitle}>Riff vs sound design</h3>
          <p>
            In jump up the bass is a <strong>riff</strong>: a catchy, repeated phrase you can sing back, over simple
            drums. In <Link href="/neurofunk-dnb">neurofunk</Link> the bass is <strong>sound design</strong>: constantly
            changing textures over dense, precise drum programming, with a darker, sci-fi mood. Jump up wants you to
            jump; neurofunk wants you to lean in.
          </p>
        </div>
        <p className={styles.note}>
          All seven styles side by side: <Link href="/types-of-dnb">Types of DnB</Link>.
        </p>
      </Section>

      <Section id="origins" n="04" label="Origins">
        <h2 className={styles.h2}>
          Where jump up <em data-tone="purple">came from</em>
        </h2>
        <p>
          Jump up grew out of <strong>jungle in the mid-&apos;90s</strong>, when some producers stripped back the
          chopped breaks and put a playful, bouncing bass riff at the centre. <strong>“Super Sharp Shooter”</strong> by
          The Ganja Kru — DJ Hype, DJ Zinc and Pascal — from <strong>1996</strong> is the track most often named as the
          template, and the three went on to build the <strong>Playaz</strong> label around the sound.
        </p>
        <p>
          The style has always split opinion: purists call it simple, ravers love it. In the 2010s artists like{' '}
          <strong>DJ Hazard</strong> and <strong>Macky Gee</strong> brought it back to the biggest stages. More on the
          roots: <Link href="/drum-and-bass-history">the history of drum and bass</Link>.
        </p>
      </Section>

      <Section id="artists" n="05" label="Artists & labels">
        <h2 className={styles.h2}>
          Jump up DnB <em>artists</em> &amp; labels
        </h2>
        <dl className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          {ARTISTS.map(([name, note]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
        <h3 className={styles.boxTitle} style={{ marginTop: '2.4rem' }}>
          Labels to follow
        </h3>
        <ul className={styles.chips} style={{ marginTop: '0.6rem' }}>
          {LABELS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <p className={styles.note}>
          More names across every style: <Link href="/drum-and-bass-artists">best drum and bass artists</Link>. Prefer it
          darker? DnB Doctor is a <Link href="/neurofunk-dnb">neurofunk</Link> label — see the{' '}
          <Link href="/neurofunk-labels">neurofunk labels guide</Link>.
        </p>
      </Section>

      <GuideReleases heading="Fresh" accent="DnB" text="The latest drum and bass releases from DnB Doctor." />

      <Section id="next" n="06" label="Keep exploring">
        <h2 className={styles.h2}>
          Keep <em data-tone="purple">exploring</em>
        </h2>
        <ul className={styles.tiles} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))' }}>
          <li>
            <Link href="/types-of-dnb">
              <span className={styles.tileTag}>Guide</span>
              <h3>Types of DnB</h3>
              <p>Liquid, dancefloor, neurofunk, jump up, jungle, techstep and halftime compared.</p>
            </Link>
          </li>
          <li>
            <Link href="/neurofunk-dnb">
              <span className={styles.tileTag}>The dark side</span>
              <h3>What is neurofunk?</h3>
              <p>The technical, sound-design-heavy cousin of jump up.</p>
            </Link>
          </li>
          <li>
            <Link href="/liquid-dnb">
              <span className={styles.tileTag}>The smooth side</span>
              <h3>What is liquid DnB?</h3>
              <p>The melodic opposite of jump up.</p>
            </Link>
          </li>
          <li>
            <Link href="/sample-packs">
              <span className={styles.tileTag}>Producers</span>
              <h3>DnB sample packs</h3>
              <p>A free 174 BPM sample pack plus pro packs from DnB Doctor artists.</p>
            </Link>
          </li>
        </ul>
      </Section>

      <Section id="faq" n="07" label="FAQ">
        <h2 className={styles.h2}>
          Jump up DnB <em>FAQ</em>
        </h2>
        <GuideFaq items={FAQ} />
      </Section>

      <section className={`${styles.wrap} ${styles.closing}`}>
        <blockquote>
          “Same tempo, same breaks — jump up just lets the <span>bass</span> do the shouting.”
        </blockquote>
        <cite>— DnB Doctor</cite>
      </section>
    </article>
  )
}
