ALTER TABLE "User" ADD COLUMN "name" TEXT;

UPDATE "User"
SET "name" = 'Dmytro'
WHERE "id" = 'user-1';

ALTER TABLE "User"
  ALTER COLUMN "name" SET NOT NULL;
