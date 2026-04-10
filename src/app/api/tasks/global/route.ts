import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/lib/auth/getUser";
import { TaskService } from "@/services/task.service";

export async function GET(req: NextRequest) {
  try {
    const user = await getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const filterParam = searchParams.get("filter")?.toUpperCase();
    const filter =
      filterParam === "TODAY"
        ? "TODAY"
        : filterParam === "UPCOMING"
          ? "UPCOMING"
          : "ALL_ACTIVE";
    
    const localStartDate = searchParams.get("localStartDate") || undefined;
    const localEndDate = searchParams.get("localEndDate") || undefined;
    const showCompleted = searchParams.get("showCompleted") === "true";

    const tasks = await TaskService.getGlobalTasks(
      user.id,
      filter,
      localStartDate,
      localEndDate,
      showCompleted
    );

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("[GLOBAL_TASKS_GET]", error);
    return new NextResponse("Internal server error", { status: 500 });
  }
}
