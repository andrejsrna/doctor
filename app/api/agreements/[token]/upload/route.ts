import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextRequest, NextResponse } from "next/server";
import {
  cleanShareFileName,
  getShareBucket,
  getShareS3,
} from "@/app/api/artist-lab/share/storage";
import { loadAgreement } from "@/lib/agreements/server";

export const dynamic = "force-dynamic";

const MAX_BYTES = 3 * 1024 * 1024 * 1024;
const ALLOWED =
  /^(audio\/|application\/zip|application\/x-zip-compressed|application\/octet-stream$)/;
const EXT = /\.(wav|wave|aif|aiff|flac|zip)$/i;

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

  const data = await request.json().catch(() => null);
  const name = String(data?.name || "")
    .trim()
    .slice(0, 200);
  const size = Number(data?.size || 0);
  const type =
    String(data?.type || "application/octet-stream").trim() ||
    "application/octet-stream";
  if (!name || !size || !Number.isFinite(size))
    return NextResponse.json(
      { error: "File name and size are required" },
      { status: 400 },
    );
  if (!EXT.test(name))
    return NextResponse.json(
      { error: `${name}: upload WAV, AIFF, FLAC or a ZIP` },
      { status: 415 },
    );
  if (!ALLOWED.test(type))
    return NextResponse.json(
      { error: `${name} has an unsupported file type` },
      { status: 415 },
    );
  if (size > MAX_BYTES)
    return NextResponse.json(
      { error: `${name} is too large (max 3 GB)` },
      { status: 413 },
    );

  const s3 = getShareS3();
  const bucket = getShareBucket();
  if (!s3 || !bucket)
    return NextResponse.json(
      { error: "Upload is not available, please use a download link instead" },
      { status: 501 },
    );

  const key = `agreements/${row.id}/${Date.now()}-${cleanShareFileName(name)}`;
  const uploadUrl = await getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: type }),
    { expiresIn: 60 * 60 * 3 },
  );
  return NextResponse.json(
    { uploadUrl, file: { name, size, type, key } },
    { headers: { "Cache-Control": "no-store" } },
  );
}
