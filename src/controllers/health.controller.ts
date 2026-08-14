import { Request, Response } from "express";
import * as healthService from "../services/health.service.js";
import { ApiResponse } from "../utils/api-response.js";

export const getHealth = async (req: Request, res: Response) => {
  const data = await healthService.checkHealth();
  res.status(200).json(new ApiResponse("TNJFU Backend API is running", data));
};
