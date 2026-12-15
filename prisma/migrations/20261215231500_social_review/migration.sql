CREATE TABLE "SocialReview" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "kind" TEXT NOT NULL, "author" TEXT NOT NULL, "excerpt" TEXT NOT NULL,
  "source" TEXT NOT NULL, "context" TEXT NOT NULL, "received" TEXT NOT NULL,
  "draft" TEXT NOT NULL, "status" TEXT NOT NULL DEFAULT 'pending',
  "revision" INTEGER NOT NULL DEFAULT 0, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
