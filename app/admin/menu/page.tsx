"use client"

import { ProtectedRoute } from "@/components/protected-route"
import CateringItemsManager from "@/components/admin/catering-items-manager"
import StationeryItemsManager from "@/components/admin/stationery-items-manager"

export default function AdminMenuPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-8 p-4">
        <CateringItemsManager />
        <StationeryItemsManager />
      </div>
    </ProtectedRoute>
  )
}


