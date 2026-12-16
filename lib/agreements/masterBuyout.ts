/** Contracting party for all label agreements. */
export const LABEL_ENTITY = {
  name: "Enroll Limited s.r.o.",
  address: "Karpatské námestie 10A, 831 06 Bratislava, Slovakia",
  companyId: "54072638",
  taxId: "2121638728",
  representative: "Andrej Srna",
  role: "managing director (konateľ)",
  email: "dnbdoctor1@gmail.com",
};

export type AgreementDetails = {
  legalName: string;
  address: string;
  country: string;
  email: string;
  payment: string;
  spotifyUrl: string;
  appleUrl: string;
  socials: string;
  coWriters: string;
  samples: string;
  pro: string;
  bio: string;
  wavLink: string;
};

export const DETAIL_FIELDS: {
  key: keyof AgreementDetails;
  label: string;
  required: boolean;
  hint?: string;
  long?: boolean;
  max: number;
}[] = [
  { key: "legalName", label: "Full legal name", required: true, max: 120 },
  {
    key: "address",
    label: "Address",
    required: true,
    hint: "Street, city, postcode",
    long: true,
    max: 300,
  },
  { key: "country", label: "Country of residence", required: true, max: 80 },
  { key: "email", label: "E-mail", required: true, max: 160 },
  {
    key: "payment",
    label: "Payment details for the fee",
    required: true,
    hint: "PayPal e-mail, or UK bank (account name, sort code, account number), or IBAN + SWIFT",
    long: true,
    max: 400,
  },
  {
    key: "spotifyUrl",
    label: "Spotify artist profile link",
    required: false,
    hint: "So the release lands on your existing profile",
    max: 300,
  },
  {
    key: "appleUrl",
    label: "Apple Music artist profile link",
    required: false,
    max: 300,
  },
  {
    key: "socials",
    label: "Instagram / SoundCloud / other socials",
    required: false,
    long: true,
    max: 400,
  },
  {
    key: "coWriters",
    label: "Co-writers, co-producers or vocalists (name and share)",
    required: true,
    hint: 'Write "none" if you made it alone',
    long: true,
    max: 400,
  },
  {
    key: "samples",
    label: "Samples or third-party material used (source and licence)",
    required: true,
    hint: 'Write "none" if there are none',
    long: true,
    max: 600,
  },
  {
    key: "pro",
    label: "PRS / PRO membership and IPI number",
    required: false,
    max: 160,
  },
  { key: "bio", label: "Short bio", required: false, long: true, max: 1500 },
  {
    key: "wavLink",
    label: "Download link for the WAV files",
    required: false,
    hint: "Only if you do not upload the files below (WeTransfer, Dropbox, Google Drive)",
    max: 500,
  },
];

export type AgreementInput = {
  artistName: string;
  trackTitle: string;
  feeCents: number;
  currency: string;
  labelSignedAt: Date;
  signedAt?: Date | null;
  details?: Partial<AgreementDetails> | null;
};

export type Clause = {
  heading: string;
  intro?: string;
  items?: string[];
  outro?: string;
  table?: [string, string][];
};

export const money = (cents: number, currency: string) =>
  `${currency.toUpperCase()} ${new Intl.NumberFormat("en-GB", { minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100)}`;

export const longDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Bratislava",
  });

export function agreementTitle() {
  return "Master Purchase and Assignment Agreement";
}

export function parties(a: AgreementInput) {
  const d = a.details || {};
  const L = LABEL_ENTITY;
  return {
    label: `${L.name}, a company registered in Slovakia, registered office ${L.address}, Company ID (IČO) ${L.companyId}, Tax ID (DIČ) ${L.taxId}, operating the record label DnB Doctor, represented by ${L.representative}, ${L.role}, e-mail ${L.email} (the "Label")`,
    artist: `${d.legalName?.trim() || "[full legal name]"}, professionally known as ${a.artistName}, residing at ${d.address?.trim() || "[address]"}${d.country?.trim() ? `, ${d.country.trim()}` : ""}, e-mail ${d.email?.trim() || "[e-mail]"} (the "Artist")`,
  };
}

export function clauses(a: AgreementInput): Clause[] {
  const fee = money(a.feeCents, a.currency);
  const writers = a.details?.coWriters?.trim();
  return [
    {
      heading: "1. The Recording",
      table: [
        ["Artist name (credit)", a.artistName],
        ["Track title", a.trackTitle],
        [
          "Versions covered",
          "Original mix, extended / DJ mix, and any other version, edit, instrumental or stem delivered under this Agreement",
        ],
        [
          "Co-writers / co-producers",
          writers || "As stated by the Artist in Schedule A",
        ],
      ],
      outro:
        'The sound recording(s) and versions above are together the "Master". The underlying musical work (melody, arrangement and any lyrics) is the "Composition".',
    },
    {
      heading: "2. Fee",
      items: [
        `The Label shall pay the Artist a one-off fee of ${fee} (the "Fee").`,
        "The Fee is paid upfront, within 7 days after both parties have signed this Agreement and the Artist has delivered the materials in clause 6, to the account stated in Schedule A. Each party bears its own bank or transfer charges.",
        "The Fee is the full and final consideration for all rights granted in this Agreement. No further advances, royalties or other payments are due to the Artist from the Label in respect of the Master, except as stated in clause 4.3.",
        "The Artist is responsible for any tax on the Fee in their country of residence.",
      ],
    },
    {
      heading: "3. Assignment of rights in the Master",
      items: [
        "With effect from payment of the Fee, the Artist assigns to the Label, with full title guarantee, all present and future copyright and related rights in the Master, throughout the world, for the full term of those rights and any renewals or extensions.",
        "The Label may, at its sole discretion, exploit the Master in any media and format now known or later devised, including: release and distribution to all digital and physical stores and streaming services; sale of downloads (including WAV files on dnbdoctor.com); use in compilations, mixes and DJ sets; licensing for synchronisation (film, TV, games, adverts, online video); creation of remixes, edits and VIP versions; and use in promotion and advertising.",
        "All income from the exploitation of the Master (including streaming, download, sales, neighbouring rights and master sync fees) belongs to the Label.",
        "The Label is not obliged to release or exploit the Master. If the Label has not released the Master within 18 months after the Effective Date, the Artist may ask the Label in writing to release it within 3 months; if the Label does not, all rights in the Master revert to the Artist and the Artist keeps the Fee.",
      ],
    },
    {
      heading: "4. Composition",
      items: [
        "The Artist keeps the copyright in the Composition.",
        "The Artist grants the Label an exclusive, worldwide, perpetual, irrevocable and royalty-free licence to reproduce, distribute, communicate to the public, synchronise and otherwise use the Composition together with the Master, including in remixes and edits of the Master, without any further payment.",
        "The Artist keeps the writer's share of public performance and broadcast royalties for the Composition collected by a performing rights organisation (for example PRS for Music). The Artist may register the Composition with such organisations, provided that such registration does not restrict the Label's use of the Master.",
      ],
    },
    {
      heading: "5. Credit and artist profile",
      items: [
        `The Master shall be released under the artist name ${a.artistName} as primary artist on the DnB Doctor label.`,
        "The Label shall deliver the release to stores linked to the Artist's existing artist profiles (including Spotify and Apple Music) using the profile links provided in Schedule A, so that the release appears on the Artist's profiles.",
        "The Artist grants the Label the right to use the Artist's professional name, approved photographs, logo and biography in connection with the Master and its promotion, including on dnbdoctor.com, social media and advertising.",
      ],
    },
    {
      heading: "6. Delivery",
      intro:
        "The Artist shall deliver, free of charge, by upload on this page or via a download link:",
      items: [
        "the final mastered WAV of each version (24-bit, 44.1 kHz or 48 kHz, no clipping);",
        "an extended / DJ version, if available;",
        "the information in Schedule A.",
      ],
      outro:
        "The Label assigns the ISRC and release date and provides the artwork. Stems, an instrumental or a radio edit are optional and may be requested later.",
    },
    {
      heading: "7. Artist's warranties",
      intro: "The Artist warrants that:",
      items: [
        "the Artist is the sole author and owner of the Master and the Composition, or has written permission from every co-writer, co-producer and performer, and is free to enter into this Agreement;",
        "the Master has not been released commercially in any form (private links for demo purposes excepted) and is not signed, licensed, promised or offered to any other label, distributor or third party;",
        "the Master contains no samples, loops, vocals or other third-party material except material that is cleared for commercial release (for example royalty-free sample packs whose licence allows commercial use in a released track); any such material is listed in Schedule A;",
        "the Master is not registered with any content-ID or fingerprinting service (for example YouTube Content ID, Audible Magic) by the Artist or any third party, and the Artist will not register it;",
        "the exploitation of the Master and the Composition as permitted by this Agreement will not infringe any rights of a third party.",
      ],
      outro:
        "The Artist shall indemnify the Label against any claims, losses and reasonable costs arising from a breach of these warranties. The Label shall notify the Artist promptly of any claim.",
    },
    {
      heading: "8. Artist's obligations after signing",
      items: [
        "The Artist shall not release, upload, sell or license the Master or any version of it to any third party, and shall not upload it publicly to SoundCloud, YouTube, Bandcamp or similar services, except by sharing the Label's official release links.",
        "The Artist may play the Master in their own DJ sets and live performances and include it in their mixes, and may use short clips (up to 60 seconds) to promote the release on their own social media.",
        "To the extent permitted by law, the Artist waives the moral right to object to edits, remixes and shortened versions of the Master made by or for the Label; the Artist's right to be credited under clause 5 is not affected.",
      ],
    },
    {
      heading: "9. General",
      items: [
        "This Agreement is the entire agreement between the parties about the Master and replaces any earlier messages or discussions.",
        "Changes are valid only if agreed in writing (e-mail is sufficient).",
        "The Label may assign or license its rights under this Agreement to a distributor, successor or other third party.",
        "This Agreement is governed by the laws of the Slovak Republic. The parties shall first try to resolve any dispute amicably; otherwise the courts of the Slovak Republic have jurisdiction.",
        "This Agreement is signed electronically. The Effective Date is the date on which the Artist signs. An electronic signature drawn on this page, together with the typed name, has the same effect as a handwritten signature.",
      ],
    },
  ];
}

/** Plain-text rendering used for the evidence hash (what exactly was signed). */
export function agreementText(a: AgreementInput) {
  const p = parties(a);
  const out = [agreementTitle(), `Label: ${p.label}`, `Artist: ${p.artist}`];
  for (const c of clauses(a)) {
    out.push(c.heading);
    if (c.table) for (const [k, v] of c.table) out.push(`${k}: ${v}`);
    if (c.intro) out.push(c.intro);
    c.items?.forEach((t, i) => out.push(`${i + 1}. ${t}`));
    if (c.outro) out.push(c.outro);
  }
  out.push("Schedule A");
  for (const f of DETAIL_FIELDS)
    out.push(`${f.label}: ${a.details?.[f.key] ?? ""}`);
  return out.join("\n");
}
