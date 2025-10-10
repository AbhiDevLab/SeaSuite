"use client"

import { ProtectedRoute } from "@/components/protected-route"
import InventoryManager from "@/components/admin/inventory-manager"

export default function AdminInventoryPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="p-4">
        <InventoryManager />
      </div>
    </ProtectedRoute>
  )
}


