/*
  Warnings:

  - You are about to drop the column `capcity` on the `rooms` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name,branch_id]` on the table `rooms` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `capacity` to the `rooms` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "rooms" DROP COLUMN "capcity",
ADD COLUMN     "capacity" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "rooms_name_branch_id_key" ON "rooms"("name", "branch_id");
