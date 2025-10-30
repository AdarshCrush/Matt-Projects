-- CreateTable
CREATE TABLE "MeiliSync" (
    "id" SERIAL NOT NULL,
    "topicId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "tries" INTEGER NOT NULL DEFAULT 0,
    "lastError" TEXT,
    "processed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MeiliSync_pkey" PRIMARY KEY ("id")
);
