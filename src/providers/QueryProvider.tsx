// src/providers/QueryProvider.tsx
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // useState ensures that the query client is only created once per user session
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes tak data fresh rahega
            refetchOnWindowFocus: false, // Window tab change karne par baar-baar API hit nahi hogi
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <div className="fixed bottom-4 right-6 z-50">
        <ReactQueryDevtools initialIsOpen={false} buttonPosition="relative" />
      </div>
    </QueryClientProvider>
  );
}