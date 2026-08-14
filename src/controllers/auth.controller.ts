import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service.js";
import { ApiResponse } from "../utils/api-response.js";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const data = await authService.loginAdmin(email, password);
    res.status(200).json(new ApiResponse("Login successful", data));
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const admin = req.admin!;
    const safeAdmin = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      status: admin.status,
      lastLoginAt: admin.lastLoginAt,
    };
    res.status(200).json(new ApiResponse("Admin profile fetched successfully", { admin: safeAdmin }));
  } catch (error) {
    next(error);
  }
};
