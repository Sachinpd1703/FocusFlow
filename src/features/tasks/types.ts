import { Task, Space as PrismaSpace, Subject as PrismaSubject } from "@prisma/client";

export type TaskSubjectSummary = Pick<PrismaSubject, "id" | "name">;
export type TaskSpaceSummary = Pick<PrismaSpace, "id" | "name" | "type">;

export type TaskWithContext = Task & {
  subject: TaskSubjectSummary | null;
  space?: TaskSpaceSummary;
};
