import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";
import {
  agreementText,
  type AgreementDetails,
  type AgreementInput,
} from "./masterBuyout";

export const hashAgreement = (a: AgreementInput) =>
  createHash("sha256").update(agreementText(a)).digest("hex");

export type AgreementFile = {
  name: string;
  size: number;
  type: string;
  key: string;
};

export async function loadAgreement(token: string) {
  if (!/^[A-Za-z0-9_-]{20,80}$/.test(token)) return null;
  return prisma.artistAgreement.findUnique({ where: { token } });
}

export type AgreementRow = NonNullable<
  Awaited<ReturnType<typeof loadAgreement>>
>;

export function toInput(row: AgreementRow): AgreementInput {
  return {
    artistName: row.artistName,
    trackTitle: row.trackTitle,
    feeCents: row.feeCents,
    currency: row.currency,
    labelSignedAt: row.labelSignedAt,
    signedAt: row.signedAt,
    details: (row.details as Partial<AgreementDetails> | null) ?? null,
  };
}

export const filesOf = (row: AgreementRow) =>
  Array.isArray(row.files) ? (row.files as AgreementFile[]) : [];
