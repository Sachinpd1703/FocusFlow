// src/validators/noteValidator.ts

// Hum Zod use karenge taaki request body ekdum clean aur safe rahe
import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().optional(),
});