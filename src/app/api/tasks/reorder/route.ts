import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/lib/auth/getUser";
import { TaskService } from "@/services/task.service";
import { ReorderTaskSchema } from "@/lib/validations/task.schema";

export async function PATCH(req: NextRequest) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsedData = ReorderTaskSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsedData.error.format() },
        { status: 400 }
      );
    }

    const tasks = await TaskService.reorderTasks(user.id, parsedData.data);
    return NextResponse.json(tasks);
  } catch (error) {
    console.error("[TASKS_REORDER_PATCH]", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
