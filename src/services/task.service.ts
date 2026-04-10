// src/services/task.service.ts
import { getPrismaClient } from "@/lib/prisma";
import { CreateTaskInput, UpdateTaskInput, ReorderTaskInput } from "@/lib/validations/task.schema";

// Function call karke prisma instance le rahe hain, taaki har baar naye instance na banayein aur connection pool ka fayda uthayein
const prisma = getPrismaClient();

export class TaskService {
  
  // 1. Fetch tasks for a workspace (and optionally subject)
  static async getTasks(userId: string, spaceId: string, subjectId?: string) {
    return await prisma.task.findMany({
      where: {
        userId,
        spaceId,
        ...(subjectId ? { subjectId } : {}),
        deletedAt: null, // Sirf non-deleted tasks fetch karein
      },
      include: {
        subject: {
          select: { id: true, name: true },
        },
      },
      orderBy: {
        position: "asc", // Drag and drop ka order maintain karne ke liye
      },
    });
  }

  // 1.5. Fetch Global Tasks (Across all workspaces)
  static async getGlobalTasks(
    userId: string,
    filter?: "TODAY" | "UPCOMING" | "ALL_ACTIVE",
    localStartDate?: string,
    localEndDate?: string,
    showCompleted: boolean = false
  ) {
    const hasDateWindow =
      (filter === "TODAY" || filter === "UPCOMING") && localStartDate && localEndDate;

    return await prisma.task.findMany({
      where: {
        userId,
        deletedAt: null,
        ...(showCompleted ? {} : { status: { not: "DONE" } }),
        ...(hasDateWindow
          ? {
              dueDate: {
                gte: new Date(localStartDate),
                lte: new Date(localEndDate),
              },
            }
          : {}),
      },
      include: {
        space: {
          select: { id: true, name: true, type: true },
        },
        subject: {
          select: { id: true, name: true },
        },
      },
      orderBy: [
        { dueDate: "asc" },
        { priority: "desc" },
        { position: "asc" }
      ],
    });
  }

  // 2. Create a new task and calculate its position dynamically
  static async createTask(userId: string, data: CreateTaskInput) {
    const lastTask = await prisma.task.findFirst({
      where: {
        userId,
        spaceId: data.spaceId,
        status: data.status,
        deletedAt: null,
      },
      orderBy: {
        position: "desc",
      },
      select: { position: true },
    });

    // Pehla task hai toh 1024, warna last + 1024
    const newPosition = lastTask ? lastTask.position + 1024 : 1024;

    return await prisma.task.create({
      data: {
        ...data,
        userId,
        position: newPosition,
      },
    });
  }

  // 3. Update task (Status, priority, title, etc.)
  static async updateTask(id: string, userId: string, data: UpdateTaskInput) {
    const task = await prisma.task.findFirst({
      where: { id, userId, deletedAt: null },
    });

    if (!task) throw new Error("Task not found or unauthorized");

    return await prisma.task.update({
      where: { id },
      data,
    });
  }

  // 4. Bulk update positions after drag-and-drop
  static async reorderTasks(userId: string, updates: ReorderTaskInput) {
    const transactions = updates.map((update) =>
      prisma.task.update({
        where: { 
          id: update.id,
          userId 
        },
        data: {
          position: update.position,
          status: update.status,
        },
      })
    );

    return await prisma.$transaction(transactions);
  }

  // 5. Soft delete task
  static async deleteTask(id: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) throw new Error("Task not found or unauthorized");

    return await prisma.task.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
