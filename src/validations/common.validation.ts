import { z } from "zod";

// Example of common validation schema
export const paginationSchema = z.object({
  query: z.object({
    page: z.string().regex(/^\\d+$/).optional(),
    limit: z.string().regex(/^\\d+$/).optional(),
  }),
});
