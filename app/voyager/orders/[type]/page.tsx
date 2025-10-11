"use client"

import { useParams } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import CateringOrdering from "@/components/voyager/catering-ordering"
import StationeryOrdering from "@/components/voyager/stationery-ordering"

export default function VoyagerOrdersByTypePage() {
  const params = useParams<{ type: string }>()
  const type = (params?.type || "").toString()

  return (
    <ProtectedRoute allowedRoles={["voyager"]}>
      {type === "catering" && <CateringOrdering />}
      {type === "stationery" && <StationeryOrdering />}
      {type !== "catering" && type !== "stationery" && (
        <div className="p-6 text-muted-foreground">Unsupported order type.</div>
      )}
    </ProtectedRoute>
  )
}


