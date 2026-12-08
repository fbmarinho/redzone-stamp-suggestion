CREATE TYPE "ContactMethod" AS ENUM ('EMAIL', 'PHONE');

CREATE TABLE "SuggestionContact" (
    "id" UUID NOT NULL,
    "suggestionId" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "method" "ContactMethod" NOT NULL,
    "value" VARCHAR(254) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SuggestionContact_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SuggestionContact_suggestionId_key"
ON "SuggestionContact"("suggestionId");

ALTER TABLE "SuggestionContact"
ADD CONSTRAINT "SuggestionContact_suggestionId_fkey"
FOREIGN KEY ("suggestionId") REFERENCES "Suggestion"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
