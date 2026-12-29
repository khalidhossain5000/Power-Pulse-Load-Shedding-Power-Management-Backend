-- CreateExtension
CREATE EXTENSION IF NOT EXISTS "vector";

-- CreateTable
CREATE TABLE "querys" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid(),
    "content" TEXT NOT NULL,
    "metadata" JSONB,
    "embedding" vector NOT NULL,

    CONSTRAINT "querys_pkey" PRIMARY KEY ("id")
);
