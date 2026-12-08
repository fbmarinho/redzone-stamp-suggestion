CREATE TYPE "VoteValue" AS ENUM ('UP', 'DOWN');

CREATE TABLE "Suggestion" (
    "id" UUID NOT NULL,
    "text" VARCHAR(180) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Suggestion_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Vote" (
    "id" UUID NOT NULL,
    "suggestionId" UUID NOT NULL,
    "voterKey" CHAR(64) NOT NULL,
    "value" "VoteValue" NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Vote_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Suggestion_createdAt_idx" ON "Suggestion"("createdAt");

CREATE UNIQUE INDEX "Vote_suggestionId_voterKey_key"
ON "Vote"("suggestionId", "voterKey");

CREATE INDEX "Vote_suggestionId_value_idx"
ON "Vote"("suggestionId", "value");

ALTER TABLE "Vote"
ADD CONSTRAINT "Vote_suggestionId_fkey"
FOREIGN KEY ("suggestionId") REFERENCES "Suggestion"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
