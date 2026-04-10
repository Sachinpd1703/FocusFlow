// src/features/workspace/mutations/workspaceMutations.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { workspaceKeys } from "../../notes/workspace/queries/workspaceQueries";

// 1️ - Create Subject Hook
export function useCreateSubject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, spaceId }: { name: string; spaceId: string }) => {
      const response = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, spaceId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create subject");
      }

      return response.json();
    },
    onSuccess: () => {
      // API success hone par workspace ka cache refresh karo
      queryClient.invalidateQueries({ queryKey: workspaceKeys.all });
    },
  });
}

// 2️ - Create Chapter Hook
export function useCreateChapter() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, subjectId }: { name: string; subjectId: string }) => {
      const response = await fetch("/api/chapters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subjectId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create chapter");
      }

      return response.json();
    },
    onSuccess: () => {
      // API success hone par workspace ka cache refresh karo
      queryClient.invalidateQueries({ queryKey: workspaceKeys.all });
    },
  });
}

export function useInitDriveWorkspace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/drive/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to initialize Drive workspace");
      }

      return response.json();
    },
    onSuccess: () => {
      // Init hone ke baad workspace aur notes cache ko refresh karo
      queryClient.invalidateQueries({ queryKey: ["workspace"] });
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}