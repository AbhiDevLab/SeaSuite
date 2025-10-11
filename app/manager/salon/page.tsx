"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { ManagerDashboard } from "@/components/manager/manager-dashboard"

export default function ManagerSalonPage() {
  return (
    <ProtectedRoute allowedRoles={["manager"]}>
      <ManagerDashboard view="salon" />
    </ProtectedRoute>
  )
}


