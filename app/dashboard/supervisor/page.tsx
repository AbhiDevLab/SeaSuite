"use client"

import { ProtectedRoute } from "@/components/protected-route"
import dynamic from "next/dynamic"
const SupervisorDashboard = dynamic(() => import("@/components/supervisor/supervisor-dashboard").then(m => m.SupervisorDashboard), { ssr: false })

export default function SupervisorPage() {
  return (
    <ProtectedRoute allowedRoles={["supervisor"]}>
      <SupervisorDashboard />
    </ProtectedRoute>
  )
}
