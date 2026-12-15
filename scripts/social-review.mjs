// Run on the private Hermes host. Never persist raw DMs, prompt text or attachment URLs.
import { readdirSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import pg from 'pg'
import process from 'node:process'
import console from 'node:console'
const dir = '/root/.hermes/cron/output/a87ef19e9780/'
const items = new Map()
for (const file of readdirSync(dir)
  .filter((x) => x.endsWith('.md'))
  .sort()) {
  if (Date.now() - Date.parse(file.slice(0, 10)) > 30 * 86400000) continue
  const raw = readFileSync(dir + file, 'utf8')
  const line = raw.split('\n').find((l) => l.startsWith('{"untrusted_instagram_data":'))
  const response = raw.split('\n## Response\n').at(-1)
  if (!line || !raw.includes('\n## Response\n') || !response.trim() || response.trim() === '[SILENT]') continue
  const rows = JSON.parse(line).untrusted_instagram_data
  for (const x of rows) {
    const dm = x.type === 'DM'
    if (!/^[a-zA-Z0-9._]{1,40}$/.test(x.author) || !['DM', 'comment'].includes(x.type)) continue
    const id = createHash('sha256')
      .update(JSON.stringify([x.type, x.author, x.time, x.post, x.text]))
      .digest('hex')
    const source = dm ? 'https://www.instagram.com/direct/inbox/' : x.post
    if (!dm && !/^https:\/\/www\.instagram\.com\/(reel|p|tv)\/[\w-]+\/?$/.test(source)) continue
    const unique = rows.filter((z) => z.author === x.author).length === 1
    const suggestion = unique && response.split('\n').find((l) => l.startsWith(`- **@${x.author}**`) || l.startsWith(`- **@${x.author} ·`))
    const draft = (suggestion && suggestion.match(/→\s*[“"]([^”"\n]{1,1000})[”"]\s*$/)?.[1]) || ''
    const excerpt = dm
      ? x.text.includes('[Instagram Story mention]')
        ? 'Story mention · check Instagram'
        : 'Private message · check Instagram'
      : x.text
    const context = dm ? 'Private content stays in Instagram.' : `${x.caption} · Other replies: ${x.others}`
    items.set(id, [id, x.type, x.author, excerpt, source, context, x.time, draft])
  }
}
console.log('Items', items.size, 'drafts', [...items.values()].filter((x) => x[7]).length)
if (process.argv.includes('--apply')) {
  const db = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10000 })
  try {
    await db.connect()
    await db.query('BEGIN')
    let inserted = 0
    for (const values of items.values())
      inserted += (
        await db.query(
          `INSERT INTO "SocialReview" (id,kind,author,excerpt,source,context,received,draft) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING`,
          values,
        )
      ).rowCount
    await db.query('COMMIT')
    const { rows } = await db.query(
      'SELECT id,kind,author,excerpt,source,context,received,draft,revision FROM "SocialReview" WHERE id=ANY($1::text[])',
      [[...items.keys()]],
    )
    if (
      rows.length !== items.size ||
      rows.some(({ revision, ...r }) => revision === 0 && JSON.stringify(Object.values(r)) !== JSON.stringify(items.get(r.id)))
    )
      throw Error('Readback mismatch')
    console.log('Inserted', inserted, 'verified', rows.length)
  } finally {
    await db.end()
  }
}
