-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "questSlug" TEXT NOT NULL DEFAULT 'protocol';
ALTER TABLE "Task" ADD COLUMN     "questOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Prediction" ADD COLUMN "stakeTotalWei" TEXT NOT NULL DEFAULT '0';
