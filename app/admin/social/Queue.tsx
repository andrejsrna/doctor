'use client'
import { useState } from 'react'
import type { SocialReview } from '@prisma/client'
import s from './social.module.css'

type Props = { initial: SocialReview[]; reviewAction: (id: string, revision: number, draft: string, status: string) => Promise<boolean> }
export default function Queue({ initial, reviewAction }: Props) {
  const [rows, setRows] = useState(initial)
  const [tab, setTab] = useState('pending')
  const [filter, setFilter] = useState('')
  const [edits, setEdits] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const list = rows.filter((r) => !filter || r.kind === filter).sort((a, b) => Number(!!b.draft) - Number(!!a.draft))
  const visible = list.filter((r) => r.status === tab)
  async function save(r: SocialReview, draft: string, status: string) {
    setBusy(true)
    setNotice('')
    try {
      if (!(await reviewAction(r.id, r.revision, draft, status))) {
        setNotice('Not saved. Refresh to check for changes.')
        return
      }
      setRows((old) => old.map((x) => (x.id === r.id ? { ...x, status, draft: draft.trim(), revision: x.revision + 1 } : x)))
      setNotice(`@${r.author} · ${status === 'pending' ? 'Draft saved' : status}. Nothing sent.`)
    } catch {
      setNotice('Could not confirm save. Refresh before retrying.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className={s.root}>
      <small>INSTAGRAM / @DNBDOCTOR</small>
      <h1>The Operator</h1>
      <p>
        <strong>Shadow mode</strong> · Approval only saves your decision. Nothing is sent to Instagram.
      </p>
      <div className={s.bar}>
        {['pending', 'approved', 'rejected'].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t} · {list.filter((x) => x.status === t).length}
          </button>
        ))}
        <select aria-label="Type" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All activity</option>
          <option value="comment">Comments</option>
          <option value="DM">DM</option>
        </select>
      </div>
      <div role="status" className={s.notice}>
        {notice}
      </div>
      {!visible.length && <p>No items in this view.</p>}
      {visible.map((r) => {
        const text = edits[r.id] ?? r.draft
        return (
          <article key={r.id}>
            <section>
              <small>
                {r.kind} / {r.received.replace('T', ' ').slice(0, 16)} CET/CEST
              </small>
              <h2>@{r.author}</h2>
              <p>{r.excerpt || 'No readable text'}</p>
              <details>
                <summary>Context</summary>
                {r.context}
              </details>
              <a href={r.source} target="_blank" rel="noreferrer">
                Open {r.kind === 'DM' ? 'inbox' : 'post'} ↗
              </a>
            </section>
            <section>
              <textarea
                aria-label={`Reply to ${r.author}`}
                maxLength={1000}
                disabled={busy || tab !== 'pending'}
                value={text}
                placeholder="Manual review · write a reply if needed"
                onChange={(e) => setEdits({ ...edits, [r.id]: e.target.value })}
              />
              <div className={s.actions}>
                {tab === 'pending' ? (
                  <>
                    <button className={s.approve} disabled={busy || !text.trim()} onClick={() => save(r, text, 'approved')}>
                      Approve
                    </button>
                    <button disabled={busy} onClick={() => save(r, text, 'pending')}>
                      Save draft
                    </button>
                    <button disabled={busy} onClick={() => save(r, text, 'rejected')}>
                      Reject
                    </button>
                  </>
                ) : (
                  <button disabled={busy} onClick={() => save(r, text, 'pending')}>
                    Reopen
                  </button>
                )}
                {text.trim() && (
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(text)
                        setNotice('Copied to clipboard.')
                      } catch {
                        setNotice('Copy unavailable. Select the text manually.')
                      }
                    }}
                  >
                    Copy
                  </button>
                )}
              </div>
            </section>
          </article>
        )
      })}
    </main>
  )
}
