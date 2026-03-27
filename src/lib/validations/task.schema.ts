import { z } from "zod";
import { TaskStatus, TaskPriority } from "@prisma/client";

// Naya task create karne ke liye validation
export const CreateTaskSchema = z.object({
  title: z.string().min(1, "Task title is required").max(255),
  description: z.string().optional().nullable(),
  status: z.nativeEnum(TaskStatus).default(TaskStatus.TODO),
  priority: z.nativeEnum(TaskPriority).default(TaskPriority.MEDIUM),
  spaceId: z.string().min(1, "Workspace ID is required"),
  subjectId: z.string().optional().nullable(),
  dueDate: z.string().datetime().optional().nullable(), // ISO string date handle karne ke liye
});

// Existing task ko update karne ke liye (Sab kuch optional hai)
export const UpdateTaskSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().optional().nullable(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(TaskPriority).optional(),
  position: z.number().optional(),
  subjectId: z.string().optional().nullable(),
  dueDate: z.string().datetime().optional().nullable(),
});

// Kanban board me drag & drop ke baad bulk reorder ke liye
export const ReorderTaskSchema = z.array(
  z.object({
    id: z.string(),
    position: z.number(),
    status: z.nativeEnum(TaskStatus),
  })
);

// Types export kar rahe hain taaki TypeScript unhe properly samajh sake
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type ReorderTaskInput = z.infer<typeof ReorderTaskSchema>;