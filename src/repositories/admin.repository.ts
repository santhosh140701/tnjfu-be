import { prisma } from "../config/database.js";
import { Admin, AdminStatus } from "../generated/prisma/client.js";

export const findAdminByEmail = async (email: string): Promise<Admin | null> => {
  return prisma.admin.findUnique({
    where: { email },
  });
};

export const findAdminById = async (id: string): Promise<Admin | null> => {
  return prisma.admin.findUnique({
    where: { id },
  });
};

export const updateAdminLastLogin = async (id: string, lastLoginAt: Date): Promise<void> => {
  await prisma.admin.update({
    where: { id },
    data: { lastLoginAt },
  });
};
