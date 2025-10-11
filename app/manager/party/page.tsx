"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { ManagerDashboard } from "@/components/manager/manager-dashboard"

export default function ManagerPartyPage() {
  return (
    <ProtectedRoute allowedRoles={["manager"]}>
      <ManagerDashboard view="party" />
    </ProtectedRoute>
  )
}


