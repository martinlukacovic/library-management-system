/*
  Warnings:

  - You are about to drop the column `id` on the `Reader` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[IDCardNumber]` on the table `Reader` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `IDCardNumber` to the `Reader` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Borrow" DROP CONSTRAINT "Borrow_readerId_fkey";

-- DropIndex
DROP INDEX "Reader_id_key";

-- AlterTable
ALTER TABLE "Reader" DROP COLUMN "id",
ADD COLUMN     "IDCardNumber" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Reader_IDCardNumber_key" ON "Reader"("IDCardNumber");

-- AddForeignKey
ALTER TABLE "Borrow" ADD CONSTRAINT "Borrow_readerId_fkey" FOREIGN KEY ("readerId") REFERENCES "Reader"("IDCardNumber") ON DELETE RESTRICT ON UPDATE CASCADE;
