/*
  Warnings:

  - You are about to drop the column `commentId` on the `notification` table. All the data in the column will be lost.
  - You are about to drop the column `postId` on the `notification` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `notification` DROP COLUMN `commentId`,
    DROP COLUMN `postId`;
