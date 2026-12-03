-- DropForeignKey
ALTER TABLE "Borrow" DROP CONSTRAINT "Borrow_readerId_fkey";

-- AlterTable
ALTER TABLE "Borrow" ALTER COLUMN "readerId" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "Reader" ALTER COLUMN "IDCardNumber" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "Borrow" ADD CONSTRAINT "Borrow_readerId_fkey" FOREIGN KEY ("readerId") REFERENCES "Reader"("IDCardNumber") ON DELETE RESTRICT ON UPDATE CASCADE;
