import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import { verifyToken, JwtPayload } from "../utils/jwt.js";
import { findAdminById } from "../repositories/admin.repository.js";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication token is missing or invalid");
    }

    const token = authHeader.split(" ")[1];
    
    let payload: JwtPayload;
    try {
      payload = verifyToken(token);
    } catch (error) {
      throw new ApiError(401, "Invalid or expired token");
    }

    if (payload.type !== "admin") {
      throw new ApiError(401, "Unauthorized token type");
    }

    const admin = await findAdminById(payload.sub);
    if (!admin) {
      throw new ApiError(401, "Invalid token - Admin no longer exists");
    }

    if (admin.status !== "ACTIVE") {
      throw new ApiError(403, "Account is disabled");
    }

    req.admin = admin;
    next();
  } catch (error) {
    next(error);
  }
};
