"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, query, where, onSnapshot, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { logger } from "@/lib/logger"
import type { FitnessBooking as FitnessBookingType } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { Dumbbell, Calendar, Clock } from "lucide-react"

const EQUIPMENT = [
  { id: "treadmill", name: "Treadmill" },
  { id: "bike", name: "Exercise Bike" },
  { id: "weights", name: "Free Weights" },
  { id: "elliptical", name: "Elliptical Machine" },
  { id: "rowing", name: "Rowing Machine" },
  { id: "yoga", name: "Yoga Mat & Equipment" },
]

export function FitnessBooking() {
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([])
  const [sessionDate, setSessionDate] = useState("")
  const [sessionTime, setSessionTime] = useState("")
  const [duration, setDuration] = useState("60")
  const [bookings, setBookings] = useState<FitnessBookingType[]>([])
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const unsubscribe = subscribeBookings()
    return () => unsubscribe && unsubscribe()
  }, [])

  const subscribeBookings = () => {
    try {
      const qy = query(
        collection(db, "fitnessBookings"),
        where("voyagerId", "==", user!.id),
        orderBy("createdAt", "desc")
      )
      return onSnapshot(qy, (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          sessionTime: d.data().sessionTime?.toDate?.() || new Date(),
          createdAt: d.data().createdAt?.toDate?.() || new Date(),
        })) as FitnessBookingType[]
        setBookings(data)
      })
    } catch (error: any) {
      logger.error("Failed to subscribe fitness bookings", { error: error.message })
      return () => {}
    }
  }

  const toggleEquipment = (equipmentId: string) => {
    if (selectedEquipment.includes(equipmentId)) {
      setSelectedEquipment(selectedEquipment.filter((id) => id !== equipmentId))
    } else {
      setSelectedEquipment([...selectedEquipment, equipmentId])
    }
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedEquipment.length === 0 || !sessionDate || !sessionTime) {
      toast({
        title: "Incomplete booking",
        description: "Please select equipment and session time",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const sessionDateTime = new Date(`${sessionDate}T${sessionTime}`)
      const equipmentNames = selectedEquipment.map((id) => EQUIPMENT.find((e) => e.id === id)!.name)

      const bookingData = {
        voyagerId: user!.id,
        equipment: equipmentNames,
        sessionTime: sessionDateTime,
        duration: Number.parseInt(duration),
        status: "confirmed" as const,
        createdAt: new Date(),
      }

      const docRef = await addDoc(collection(db, "fitnessBookings"), bookingData)
      logger.logBookingMade(user!.id, "fitness", docRef.id)

      toast({
        title: "Booking confirmed",
        description: "Your fitness session has been booked",
      })

      setSelectedEquipment([])
      setSessionDate("")
      setSessionTime("")
      setDuration("60")

      // Notify manager role
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toRole: "manager",
            title: "New fitness booking",
            body: `${user!.name || user!.email} booked a session`,
            metadata: { bookingId: docRef.id },
          }),
        })
      } catch (e) {}
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to book session",
        variant: "destructive",
      })
      logger.error("Failed to book fitness session", { error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold">Fitness Center Booking</h2>
        <p className="text-muted-foreground">Reserve equipment and book gym sessions</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Book Your Session</CardTitle>
              <CardDescription>Select equipment and schedule your workout</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-6">
                {/* Equipment Selection */}
                <div className="space-y-2">
                  <Label>Select Equipment</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {EQUIPMENT.map((equipment) => (
                      <div key={equipment.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={equipment.id}
                          checked={selectedEquipment.includes(equipment.id)}
                          onCheckedChange={() => toggleEquipment(equipment.id)}
                        />
                        <label
                          htmlFor={equipment.id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {equipment.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <Label htmlFor="date">Session Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <Label htmlFor="time">Session Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={sessionTime}
                    onChange={(e) => setSessionTime(e.target.value)}
                    required
                  />
                </div>

                {/* Duration Selection */}
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="30"
                    max="180"
                    step="30"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </div>

                {/* Summary */}
                {selectedEquipment.length > 0 && (
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 font-medium">Booking Summary</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium text-foreground">Equipment:</span>{" "}
                        {selectedEquipment.map((id) => EQUIPMENT.find((e) => e.id === id)!.name).join(", ")}
                      </div>
                      <div>
                        <span className="font-medium text-foreground">Duration:</span> {duration} minutes
                      </div>
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Booking..." : "Confirm Booking"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Bookings History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Your Sessions</CardTitle>
              <CardDescription>Upcoming & past bookings</CardDescription>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">No sessions booked yet</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="rounded-lg border p-3">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Dumbbell className="h-4 w-4 text-secondary" />
                          <span className="text-sm font-medium">{booking.duration} min session</span>
                        </div>
                        <Badge
                          variant={
                            booking.status === "confirmed"
                              ? "default"
                              : booking.status === "completed"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>{booking.sessionTime.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{booking.sessionTime.toLocaleTimeString()}</span>
                        </div>
                        <div className="text-xs">Equipment: {booking.equipment.join(", ")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
