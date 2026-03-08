// src/features/workspace/queries/workspaceQueries.ts
import { useQuery } from "@tanstack/react-query";

// Types for our nested JSON
export interface Chapter {
  id: string;
  name: string;
  subjectId: string;
}

export interface Subject {
  id: string;
  name: string;
  spaceId: string;
  chapters: Chapter[];
}

export interface Space {
  id: string;
  name: string;
  type: string;
  subjects: Subject[];
}

export const workspaceKeys = {
  all: ["workspace"] as const,
};

export function useWorkspace() {
  return useQuery({
    queryKey: workspaceKeys.all,
    queryFn: async (): Promise<Space[]> => {
      const response = await fetch("/api/workspace");
      if (!response.ok) {
        throw new Error("Failed to fetch workspace");
      }
      const data = await response.json();
      return data.workspace;
    },
  });
}