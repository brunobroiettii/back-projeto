/*
  Warnings:

  - You are about to drop the column `image` on the `Animal` table. All the data in the column will be lost.
  - Added the required column `state` to the `Adoption` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Adoption" ADD COLUMN     "adopted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "state" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Animal" DROP COLUMN "image";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "state" TEXT NOT NULL;
