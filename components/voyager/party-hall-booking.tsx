"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, query, where, onSnapshot, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { logger } from "@/lib/logger"
import type { PartyHallBooking as PartyHallBookingType } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { PartyPopper, Calendar, Users } from "lucide-react"

const HALL_TYPES = [
  { id: "birthday", name: "Birthday Party", capacity: 50, price: 200 },
  { id: "wedding", name: "Wedding Party", capacity: 150, price: 500 },
  { id: "engagement", name: "Engagement Party", capacity: 100, price: 350 },
  { id: "business", name: "Business Event", capacity: 80, price: 300 },
  { id: "get-together", name: "Get-Together", capacity: 60, price: 250 },
  { id: "other", name: "Other Event", capacity: 70, price: 280 },
]

export function PartyHallBooking() {
  const [hallType, setHallType] = useState("")
  const [eventDate, setEventDate] = useState("")
  const [guestCount, setGuestCount] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")
  const [bookings, setBookings] = useState<PartyHallBookingType[]>([])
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
        collection(db, "partyHallBookings"),
        where("voyagerId", "==", user!.id),
        orderBy("createdAt", "desc")
      )
      return onSnapshot(qy, (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          eventDate: d.data().eventDate?.toDate?.() || new Date(),
          createdAt: d.data().createdAt?.toDate?.() || new Date(),
        })) as PartyHallBookingType[]
        setBookings(data)
      })
    } catch (error: any) {
      logger.error("Failed to subscribe party hall bookings", { error: error.message })
      return () => {}
    }
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!hallType || !eventDate || !guestCount) {
      toast({
        title: "Incomplete booking",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    const selectedHall = HALL_TYPES.find((h) => h.id === hallType)!
    const guests = Number.parseInt(guestCount)

    if (guests > selectedHall.capacity) {
      toast({
        title: "Guest count exceeds capacity",
        description: `Maximum capacity for ${selectedHall.name} is ${selectedHall.capacity} guests`,
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const bookingData = {
        voyagerId: user!.id,
        hallType: hallType as PartyHallBookingType["hallType"],
        eventDate: new Date(eventDate),
        guestCount: guests,
        specialRequests: specialRequests || undefined,
        status: "confirmed" as const,
        createdAt: new Date(),
      }

      const docRef = await addDoc(collection(db, "partyHallBookings"), bookingData)
      logger.logBookingMade(user!.id, "party-hall", docRef.id)

      toast({
        title: "Booking confirmed",
        description: `Your ${selectedHall.name} has been reserved`,
      })

      setHallType("")
      setEventDate("")
      setGuestCount("")
      setSpecialRequests("")

      // Notify manager role
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toRole: "manager",
            title: "New party hall reservation",
            body: `${user!.name || user!.email} reserved a hall`,
            metadata: { bookingId: docRef.id },
          }),
        })
      } catch (e) {}
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to book party hall",
        variant: "destructive",
      })
      logger.error("Failed to book party hall", { error: error.message })
    } finally {
      setLoading(false)
    }
  }

  const selectedHall = HALL_TYPES.find((h) => h.id === hallType)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold">Party Hall Reservation</h2>
        <p className="text-muted-foreground">Reserve party halls for your special events</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Reserve Your Hall</CardTitle>
              <CardDescription>Choose your event type and provide details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-6">
                {/* Hall Type Selection */}
                <div className="space-y-2">
                  <Label htmlFor="hallType">Event Type</Label>
                  <Select value={hallType} onValueChange={setHallType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose event type" />
                    </SelectTrigger>
                    <SelectContent>
                      {HALL_TYPES.map((hall) => (
                        <SelectItem key={hall.id} value={hall.id}>
                          {hall.name} - ${hall.price} (Capacity: {hall.capacity})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Event Date */}
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input
                    id="eventDate"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                {/* Guest Count */}
                <div className="space-y-2">
                  <Label htmlFor="guestCount">Number of Guests</Label>
                  <Input
                    id="guestCount"
                    type="number"
                    min="1"
                    max={selectedHall?.capacity || 200}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    required
                  />
                  {selectedHall && (
                    <p className="text-xs text-muted-foreground">Maximum capacity: {selectedHall.capacity} guests</p>
                  )}
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                  <Textarea
                    id="specialRequests"
                    placeholder="Any special requirements or requests..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Booking Summary */}
                {selectedHall && (
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 font-medium">Booking Summary</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Event Type:</span>
                        <span className="font-medium text-foreground">{selectedHall.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Capacity:</span>
                        <span>{selectedHall.capacity} guests</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price:</span>
                        <span className="font-medium text-foreground">${selectedHall.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Booking..." : "Confirm Reservation"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Bookings History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Your Reservations</CardTitle>
              <CardDescription>Upcoming & past events</CardDescription>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">No reservations yet</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => {
                    const hall = HALL_TYPES.find((h) => h.id === booking.hallType)
                    return (
                      <div key={booking.id} className="rounded-lg border p-3">
                        <div className="mb-2 flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <PartyPopper className="h-4 w-4 text-secondary" />
                            <span className="text-sm font-medium capitalize">{booking.hallType.replace("-", " ")}</span>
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
                            <span>{booking.eventDate.toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-3 w-3" />
                            <span>{booking.guestCount} guests</span>
                          </div>
                          {hall && <div className="font-medium text-foreground">${hall.price.toFixed(2)}</div>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
