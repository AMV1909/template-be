/*
  Warnings:

  - You are about to drop the column `isCompleted` on the `todos` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "todoStatus" AS ENUM ('TODO', 'IN_PROGRESS', 'COMPLETED');

-- AlterTable
ALTER TABLE "todos" DROP COLUMN "isCompleted",
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "status" "todoStatus" NOT NULL DEFAULT 'TODO';
