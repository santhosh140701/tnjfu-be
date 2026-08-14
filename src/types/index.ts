import { Admin } from "../generated/prisma/client.js";

declare global {
  namespace Express {
    export interface Request {
      admin?: Admin;
    }
  }
}

export {};
