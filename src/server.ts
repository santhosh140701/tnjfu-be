import { app } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";
import { prisma } from "./config/database.js";

let server: any;

const startServer = async () => {
  try {
    await prisma.$connect();
    logger.info("Database connected successfully");
    
    server = app.listen(env.PORT, () => {
      logger.info(`Server is running on port ${env.PORT} in ${env.NODE_ENV} mode`);
    });
  } catch (error) {
    logger.error(error, "Failed to connect to the database");
    process.exit(1);
  }
};

startServer();

const gracefulShutdown = async (signal: string) => {
  logger.info(`${signal} signal received: closing HTTP server`);
  
  if (server) {
    server.close(async () => {
      logger.info("HTTP server closed");
      try {
        await prisma.$disconnect();
        logger.info("Prisma disconnected");
        process.exit(0);
      } catch (err) {
        logger.error(err, "Error during graceful shutdown");
        process.exit(1);
      }
    });
  } else {
    process.exit(0);
  }
};

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("unhandledRejection", (err: any) => {
  logger.error(err, "Unhandled Rejection:");
  gracefulShutdown("UNHANDLED_REJECTION");
});
