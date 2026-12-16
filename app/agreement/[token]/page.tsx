import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  agreementTitle,
  clauses,
  DETAIL_FIELDS,
  LABEL_ENTITY,
  longDate,
  money,
  parties,
} from "@/lib/agreements/masterBuyout";
import { filesOf, loadAgreement, toInput } from "@/lib/agreements/server";
import PrintButton from "./PrintButton";
import SignForm from "./SignForm";
import s from "./agreement.module.css";

export const dynamic = "force-dynamic";

// Cloudflare email obfuscation rewrites plain e-mails in the HTML, which breaks hydration.
// Splitting the address across elements keeps it readable without matching its pattern.
function NoObfuscate({ text }: { text: string }) {
  const parts = text.split(/([^\s,;()]+@[^\s,;()]+)/);
  return (
    <>
      {parts.map((part, i) => {
        const at = part.indexOf("@");
        if (i % 2 === 0 || at < 0) return part;
        return (
          <span key={i}>
            {part.slice(0, at)}
            <span>@</span>
            {part.slice(at + 1)}
          </span>
        );
      })}
    </>
  );
}

export const metadata: Metadata = {
  title: { absolute: "Agreement | DnB Doctor" },
  robots: { index: false, follow: false, nocache: true },
};

export default async function AgreementPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const row = await loadAgreement(token).catch(() => null);
  if (!row || row.status === "CANCELLED") notFound();

  const input = toInput(row);
  const signed = row.status !== "SENT";
  const p = parties(input);
  const files = filesOf(row);
  const details = input.details || {};

  return (
    <main className={s.root}>
      <div className={s.wrap}>
        <header className={s.head}>
          <p className={s.label}>DnB Doctor · artist agreement</p>
          <h1 className={s.h1}>
            {row.artistName} – {row.trackTitle}
          </h1>
          {signed ? (
            <p className={s.lead}>
              Signed by both parties on {longDate(row.signedAt!)}. This page is
              your copy of the agreement; you can save it as a PDF.
            </p>
          ) : (
            <p className={s.lead}>
              Read the agreement, fill in your details, upload the WAV and sign
              at the bottom. It takes about 5 minutes. The label has already
              signed. Questions? Message Andrej before signing.
            </p>
          )}
          <div className={s.summary}>
            <span>
              <b>Fee</b> {money(row.feeCents, row.currency)} one-off, paid
              upfront
            </span>
            <span>
              <b>Credit</b> {row.artistName}, linked to your artist profiles
            </span>
            <span>
              <b>Rights</b> master to DnB Doctor, you keep the writer&apos;s PRS
              share
            </span>
          </div>
          {signed ? (
            <PrintButton className={s.btnGhost} />
          ) : (
            <a href="#sign" className={s.btnGhost}>
              Skip to the form
            </a>
          )}
        </header>

        <article className={s.doc} id="agreement">
          <h2 className={s.docTitle}>{agreementTitle()}</h2>
          <p className={s.docSub}>(one-off buyout of a sound recording)</p>
          <p>
            This Agreement is made on{" "}
            <b>
              {row.signedAt
                ? longDate(row.signedAt)
                : "the date the Artist signs below"}
            </b>{" "}
            (the &quot;Effective Date&quot;) between:
          </p>
          <p>
            <b>(1) Label:</b> <NoObfuscate text={p.label} />; and
          </p>
          <p>
            <b>(2) Artist:</b> <NoObfuscate text={p.artist} />.
          </p>

          {clauses(input).map((c) => (
            <section key={c.heading}>
              <h3>{c.heading}</h3>
              {c.table && (
                <table className={s.table}>
                  <tbody>
                    {c.table.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>
                          <NoObfuscate text={v} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {c.intro && (
                <p>
                  <NoObfuscate text={c.intro} />
                </p>
              )}
              {c.items && (
                <ol>
                  {c.items.map((t) => (
                    <li key={t.slice(0, 48)}>
                      <NoObfuscate text={t} />
                    </li>
                  ))}
                </ol>
              )}
              {c.outro && (
                <p>
                  <NoObfuscate text={c.outro} />
                </p>
              )}
            </section>
          ))}

          <div className={s.sigs}>
            <div>
              {row.labelSignature ? (
                <img
                  src={row.labelSignature}
                  alt="Label signature"
                  className={s.sigImg}
                />
              ) : (
                <div className={s.sigImg} />
              )}
              <div className={s.sigLine}>
                For the Label: {LABEL_ENTITY.name} (DnB Doctor)
                <br />
                {LABEL_ENTITY.representative}, {LABEL_ENTITY.role}
                <br />
                Date: {longDate(row.labelSignedAt)}
              </div>
            </div>
            <div>
              {row.signature ? (
                <img
                  src={row.signature}
                  alt="Artist signature"
                  className={s.sigImg}
                />
              ) : (
                <div className={s.sigImg} />
              )}
              <div className={s.sigLine}>
                Artist: {row.signerName || "________________"} ({row.artistName}
                )
                <br />
                Date:{" "}
                {row.signedAt ? longDate(row.signedAt) : "________________"}
              </div>
            </div>
          </div>

          {signed && (
            <section className={s.schedule}>
              <h3>Schedule A – Artist details</h3>
              <table className={s.table}>
                <tbody>
                  {DETAIL_FIELDS.filter((f) => f.key !== "payment").map((f) => (
                    <tr key={f.key}>
                      <th scope="row">{f.label}</th>
                      <td>
                        <NoObfuscate text={details[f.key] || "–"} />
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Payment details</th>
                    <td>Provided (kept private)</td>
                  </tr>
                  <tr>
                    <th scope="row">Files delivered</th>
                    <td>
                      {files.length ? files.map((f) => f.name).join(", ") : "–"}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className={s.meta}>
                Electronic signature record: signed{" "}
                {row.signedAt?.toISOString()} · document sha256{" "}
                {row.contentHash}
              </p>
            </section>
          )}
        </article>

        {!signed && <SignForm token={token} />}
      </div>
    </main>
  );
}
