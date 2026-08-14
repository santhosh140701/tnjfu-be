import { prisma } from "../src/config/database.js";
import { logger } from "../src/utils/logger.js";
import { env } from "../src/config/env.js";
import { hashPassword } from "../src/utils/password.js";

async function main() {
  logger.info("Seeding database...");
  
  const adminEmail = env.ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await hashPassword(env.ADMIN_PASSWORD);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      name: env.ADMIN_NAME,
      passwordHash: passwordHash,
      status: "ACTIVE",
    },
    create: {
      name: env.ADMIN_NAME,
      email: adminEmail,
      passwordHash: passwordHash,
      status: "ACTIVE",
    },
  });

  logger.info("Admin seed completed successfully");
}

main()
  .catch((e) => {
    logger.error(e, "Error during seeding");
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
