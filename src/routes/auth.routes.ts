import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, getProfile } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { loginSchema } from "../validations/auth.validation.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: {
    success: false,
    message: "Too many login attempts from this IP, please try again after 15 minutes",
    errors: [],
  },
});

router.post("/admin/login", loginLimiter, validate(loginSchema), login);
router.get("/admin/me", authMiddleware, getProfile);

export const authRoutes = router;
