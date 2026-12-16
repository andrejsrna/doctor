-- CreateTable
CREATE TABLE "ArtistAgreement" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'MASTER_BUYOUT',
    "status" TEXT NOT NULL DEFAULT 'SENT',
    "artistName" TEXT NOT NULL,
    "trackTitle" TEXT NOT NULL,
    "feeCents" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'gbp',
    "labelSignature" TEXT,
    "labelSignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "details" JSONB,
    "files" JSONB,
    "signature" TEXT,
    "signerName" TEXT,
    "signedAt" TIMESTAMP(3),
    "signedIp" TEXT,
    "signedUserAgent" TEXT,
    "contentHash" TEXT,
    "paidAt" TIMESTAMP(3),
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ArtistAgreement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ArtistAgreement_token_key" ON "ArtistAgreement"("token");

-- CreateIndex
CREATE INDEX "ArtistAgreement_status_idx" ON "ArtistAgreement"("status");
