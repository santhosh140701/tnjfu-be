import { findAdminByEmail, updateAdminLastLogin } from "../repositories/admin.repository.js";
import { comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";
import { ApiError } from "../utils/api-error.js";
import { env } from "../config/env.js";

export const loginAdmin = async (email: string, password: string) => {
  // Normalize email
  const normalizedEmail = email.trim().toLowerCase();

  // Find admin
  const admin = await findAdminByEmail(normalizedEmail);
  
  // Generic authentication failure message
  const genericError = new ApiError(401, "Invalid email or password");

  if (!admin) {
    throw genericError;
  }

  if (admin.status !== "ACTIVE") {
    // If inactive, it's safer to return the generic error or a specific one.
    // The requirement says "For inactive admin, either use a safe generic auth response or a deliberately controlled account-disabled message. Be consistent."
    // Let's use generic error for complete opacity, or 403 Account Disabled. I'll use 403 to clearly distinguish from bad password.
    throw new ApiError(403, "Account is disabled");
  }

  // Compare password
  const isValidPassword = await comparePassword(password, admin.passwordHash);
  if (!isValidPassword) {
    throw genericError;
  }

  // Update last login
  await updateAdminLastLogin(admin.id, new Date());

  // Generate Token
  const token = generateToken({
    sub: admin.id,
    email: admin.email,
    type: "admin",
  });

  return {
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      status: admin.status,
      lastLoginAt: new Date().toISOString(),
    },
    accessToken: token,
    expiresIn: env.JWT_EXPIRES_IN,
  };
};
