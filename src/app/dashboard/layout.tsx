// src/app/dashboard/layout.tsx

import type { ReactNode } from "react"
import DashboardLayout from "./_components/layout/DashboardLayout"

type Props = {
  children: ReactNode
}

export default function Layout({ children }: Props) {
  return <DashboardLayout>{children}</DashboardLayout>
}