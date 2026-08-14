import { prisma } from "../config/database.js";
import { logger } from "../utils/logger.js";
import { ApiError } from "../utils/api-error.js";

export const checkHealth = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return {
      status: "healthy",
      database: "connected",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    logger.error(error, "Database health check failed:");
    throw new ApiError(503, "Service Unavailable - Database connection failed");
  }
};
