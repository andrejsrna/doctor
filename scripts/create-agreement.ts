/**
 * Create an online artist agreement (master buyout) and print its signing URL.
 *
 *   npx tsx --env-file=.env --tsconfig tsconfig.json scripts/create-agreement.ts --artist "Zapya" --track "Promise" --fee 300 --currency gbp [--apply]
 *
 * Dry run by default. The label signature comes from LABEL_SIGNATURE_PNG (default /root/.config/andrej/podpis.png)
 * and is stored inline on the row, never in git or a public bucket.
 */
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { prisma } from "@/lib/prisma";

function arg(name: string) {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

async function main() {
  const artistName = arg("artist")?.trim();
  const trackTitle = arg("track")?.trim();
  const fee = Number(arg("fee"));
  const currency = (arg("currency") || "gbp").toLowerCase();
  if (!artistName || !trackTitle || !Number.isFinite(fee) || fee <= 0) {
    console.error(
      "Usage: --artist <name> --track <title> --fee <amount> [--currency gbp] [--apply]",
    );
    process.exit(1);
  }
  const sigPath =
    process.env.LABEL_SIGNATURE_PNG || "/root/.config/andrej/podpis.png";
  const labelSignature = `data:image/png;base64,${readFileSync(sigPath).toString("base64")}`;
  const site = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://dnbdoctor.com"
  ).replace(/\/$/, "");

  const existing = await prisma.artistAgreement.findFirst({
    where: { artistName, trackTitle, status: { not: "CANCELLED" } },
  });
  if (existing) {
    console.log(
      `Already exists (${existing.status}): ${site}/agreement/${existing.token}`,
    );
    return;
  }
  console.log(
    `Plan: ${artistName} - ${trackTitle}, ${currency.toUpperCase()} ${fee}`,
  );
  if (!process.argv.includes("--apply"))
    return console.log("Dry run, pass --apply to create.");

  const row = await prisma.artistAgreement.create({
    data: {
      token: randomBytes(24).toString("base64url"),
      artistName,
      trackTitle,
      feeCents: Math.round(fee * 100),
      currency,
      labelSignature,
    },
  });
  console.log(`Created ${row.id}: ${site}/agreement/${row.token}`);
}

main().finally(() => process.exit(0));
