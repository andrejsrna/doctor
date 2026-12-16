import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getShareBucket,
  getShareS3,
  getSharePublicUrl,
} from "@/app/api/artist-lab/share/storage";
import { sendEmail } from "@/app/services/email";
import {
  DETAIL_FIELDS,
  LABEL_ENTITY,
  money,
  type AgreementDetails,
} from "@/lib/agreements/masterBuyout";
import {
  hashAgreement,
  loadAgreement,
  toInput,
  type AgreementFile,
} from "@/lib/agreements/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://dnbdoctor.com"
).replace(/\/$/, "");
const NOTIFY = process.env.AGREEMENT_NOTIFY_EMAIL || LABEL_ENTITY.email;
const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const Body = z.object({
  details: z.record(z.string(), z.unknown()),
  signerName: z.string().trim().min(2).max(120),
  signature: z
    .string()
    .max(400_000)
    .regex(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/),
  agree: z.literal(true),
  files: z
    .array(
      z.object({
        name: z.string().max(200),
        size: z.number().nonnegative(),
        type: z.string().max(120),
        key: z.string().max(400),
      }),
    )
    .max(12)
    .default([]),
});

function clientIp(request: NextRequest) {
  return (
    (
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      ""
    )
      .trim()
      .slice(0, 64) || null
  );
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const row = await loadAgreement(token);
  if (!row)
    return NextResponse.json({ error: "Agreement not found" }, { status: 404 });
  if (row.status !== "SENT")
    return NextResponse.json(
      { error: "This agreement is already signed" },
      { status: 409 },
    );

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json(
      {
        error:
          "Please fill in all required fields, draw your signature and tick the box.",
      },
      { status: 400 },
    );
  const body = parsed.data;

  const details = {} as AgreementDetails;
  for (const f of DETAIL_FIELDS) {
    const v = String(body.details[f.key] ?? "")
      .trim()
      .slice(0, f.max);
    if (f.required && !v)
      return NextResponse.json(
        { error: `${f.label} is required` },
        { status: 400 },
      );
    details[f.key] = v;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email))
    return NextResponse.json(
      { error: "Please enter a valid e-mail" },
      { status: 400 },
    );
  for (const k of ["spotifyUrl", "appleUrl", "wavLink"] as const) {
    if (details[k] && !/^https?:\/\//i.test(details[k]))
      return NextResponse.json(
        { error: "Links must start with https://" },
        { status: 400 },
      );
  }

  // Only accept files that were uploaded for this agreement and really exist.
  const files: AgreementFile[] = [];
  const s3 = getShareS3();
  const bucket = getShareBucket();
  for (const f of body.files) {
    if (!f.key.startsWith(`agreements/${row.id}/`) || f.key.includes(".."))
      continue;
    if (s3 && bucket) {
      const ok = await s3
        .send(new HeadObjectCommand({ Bucket: bucket, Key: f.key }))
        .then(
          () => true,
          () => false,
        );
      if (!ok) continue;
    }
    files.push(f);
  }

  const signedAt = new Date();
  const input = { ...toInput(row), details, signedAt };
  const contentHash = hashAgreement(input);
  const res = await prisma.artistAgreement.updateMany({
    where: { id: row.id, status: "SENT" },
    data: {
      status: "SIGNED",
      details,
      files,
      signature: body.signature,
      signerName: body.signerName,
      signedAt,
      signedIp: clientIp(request),
      signedUserAgent:
        (request.headers.get("user-agent") || "").slice(0, 300) || null,
      contentHash,
    },
  });
  if (res.count !== 1)
    return NextResponse.json(
      { error: "This agreement is already signed" },
      { status: 409 },
    );

  const url = `${SITE}/agreement/${token}`;
  const title = `${row.artistName} - ${row.trackTitle}`;
  const rows = DETAIL_FIELDS.map(
    (f) =>
      `<tr><td style="padding:4px 10px 4px 0;color:#666;vertical-align:top">${esc(f.label)}</td><td style="padding:4px 0">${esc(details[f.key] || "-").replace(/\n/g, "<br>")}</td></tr>`,
  ).join("");
  const fileList = files.length
    ? files
        .map(
          (f) =>
            `<li>${getSharePublicUrl(f.key) ? `<a href="${esc(getSharePublicUrl(f.key)!)}">${esc(f.name)}</a>` : esc(f.name)} (${(f.size / 1048576).toFixed(1)} MB)</li>`,
        )
        .join("")
    : "<li>No upload</li>";
  try {
    await sendEmail({
      to: NOTIFY,
      subject: `Agreement signed: ${title}`,
      html: `<p><b>${esc(title)}</b> signed by ${esc(body.signerName)} on ${signedAt.toISOString()}.</p><p>Fee: ${esc(money(row.feeCents, row.currency))}</p><table>${rows}</table><p>Files:</p><ul>${fileList}</ul><p><a href="${esc(url)}">Open signed agreement</a></p><p style="color:#666;font-size:12px">sha256 ${contentHash}</p>`,
      text: `${title} signed by ${body.signerName} on ${signedAt.toISOString()}.\n${DETAIL_FIELDS.map((f) => `${f.label}: ${details[f.key] || "-"}`).join("\n")}\nFiles: ${files.map((f) => f.name).join(", ") || "none"}\n${url}\nsha256 ${contentHash}`,
    });
  } catch (e) {
    console.error("agreement notify failed", e);
  }
  try {
    await sendEmail({
      to: details.email,
      subject: `Your signed agreement: ${title} / DnB Doctor`,
      html: `<p>Hi ${esc(row.artistName)},</p><p>thanks for signing the agreement for <b>${esc(title)}</b>. Your copy, signed by both parties, is here:</p><p><a href="${esc(url)}">${esc(url)}</a></p><p>The fee of ${esc(money(row.feeCents, row.currency))} will be paid within 7 days once we have the WAV files.</p><p>Andrej / DnB Doctor</p>`,
      text: `Hi ${row.artistName},\n\nthanks for signing the agreement for ${title}. Your copy, signed by both parties: ${url}\n\nThe fee of ${money(row.feeCents, row.currency)} will be paid within 7 days once we have the WAV files.\n\nAndrej / DnB Doctor`,
    });
  } catch (e) {
    console.error("agreement copy failed", e);
  }

  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}
