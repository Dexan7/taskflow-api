import "dotenv/config";

import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const password = await bcrypt.hash("123456", 12);

  await prisma.user.upsert({
    where: {
      id: "user-1",
    },
    update: {
      name: "Dmytro",
      email: "test@example.com",
      password,
    },
    create: {
      id: "user-1",
      name: "Dmytro",
      email: "test@example.com",
      password,
    },
  });

  console.log("Seed completed");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
