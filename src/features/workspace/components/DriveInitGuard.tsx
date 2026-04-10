// src/features/workspace/components/DriveInitGuard.tsx
"use client";

import { useEffect } from "react";
import { useWorkspace } from "../../notes/workspace/queries/workspaceQueries";
import { useInitDriveWorkspace } from "../mutations/workspaceMutations";

export default function DriveInitGuard({ children }: { children: React.ReactNode }) {
  const { data: workspace, isLoading: isWorkspaceLoading } = useWorkspace();
  const { mutate: initDrive, isPending: isInitializing, isSuccess, isError } = useInitDriveWorkspace();

  // Agar workspace empty hai (matlab first time login), toh auto-init trigger karo
  useEffect(() => {
    if (!isWorkspaceLoading && workspace && workspace.length === 0 && !isInitializing && !isSuccess && !isError) {
      initDrive();
    }
  }, [isWorkspaceLoading, workspace, isInitializing, isSuccess, isError, initDrive]);

  // Loading Screen UI
  if (isWorkspaceLoading || isInitializing || (workspace && workspace.length === 0 && !isError)) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-gray-50/50 min-h-[60vh]">
        <div className="flex flex-col items-center max-w-sm text-center">
          <svg className="animate-spin h-10 w-10 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Setting up your Workspace</h2>
          <p className="text-sm text-gray-500">
            Please wait while we securely initialize your Google Drive folders (Academic, Project, Personal) for FocusFlow...
          </p>
        </div>
      </div>
    );
  }

  // Agar init fail ho jaye
  if (isError && workspace?.length === 0) {
    return (
      <div className="p-8 text-center text-red-500">
        <p>Failed to initialize workspace. Please try refreshing the page.</p>
        <button onClick={() => initDrive()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">
          Retry Setup
        </button>
      </div>
    );
  }

  // Agar sab theek hai, toh actual page render karo
  return <>{children}</>;
}