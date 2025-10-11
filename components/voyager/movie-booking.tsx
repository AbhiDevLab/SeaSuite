"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, query, where, onSnapshot, orderBy } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { logger } from "@/lib/logger"
import type { MovieBooking as MovieBookingType } from "@/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Film, Clock } from "lucide-react"

const MOVIES = [
  { id: "1", title: "Ocean's Adventure", showTimes: ["14:00", "17:00", "20:00"], price: 15 },
  { id: "2", title: "Cruise Chronicles", showTimes: ["15:00", "18:00", "21:00"], price: 15 },
  { id: "3", title: "Maritime Mystery", showTimes: ["16:00", "19:00", "22:00"], price: 15 },
]

const SEATS = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4", "C1", "C2", "C3", "C4"]

export function MovieBooking() {
  const [selectedMovie, setSelectedMovie] = useState("")
  const [selectedShowTime, setSelectedShowTime] = useState("")
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const [bookings, setBookings] = useState<MovieBookingType[]>([])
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
        collection(db, "movieBookings"),
        where("voyagerId", "==", user!.id),
        orderBy("createdAt", "desc")
      )
      return onSnapshot(qy, (snap) => {
        const data = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          createdAt: d.data().createdAt?.toDate?.() || new Date(),
        })) as MovieBookingType[]
        setBookings(data)
      })
    } catch (error: any) {
      logger.error("Failed to subscribe movie bookings", { error: error.message })
      return () => {}
    }
  }

  const toggleSeat = (seat: string) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat))
    } else {
      setSelectedSeats([...selectedSeats, seat])
    }
  }

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedMovie || !selectedShowTime || selectedSeats.length === 0) {
      toast({
        title: "Incomplete booking",
        description: "Please select a movie, show time, and at least one seat",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const movie = MOVIES.find((m) => m.id === selectedMovie)!
      const bookingData = {
        voyagerId: user!.id,
        movieTitle: movie.title,
        showTime: selectedShowTime,
        seats: selectedSeats,
        totalAmount: movie.price * selectedSeats.length,
        status: "confirmed" as const,
        createdAt: new Date(),
      }

      const docRef = await addDoc(collection(db, "movieBookings"), bookingData)
      logger.logBookingMade(user!.id, "movie", docRef.id)

      toast({
        title: "Booking confirmed",
        description: `Your tickets for ${movie.title} have been booked`,
      })

      setSelectedMovie("")
      setSelectedShowTime("")
      setSelectedSeats([])

      // Notify manager role
      try {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            toRole: "manager",
            title: "New movie booking",
            body: `${user!.name || user!.email} booked ${movie.title}`,
            metadata: { bookingId: docRef.id },
          }),
        })
      } catch (e) {}
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to book tickets",
        variant: "destructive",
      })
      logger.error("Failed to book movie tickets", { error: error.message })
    } finally {
      setLoading(false)
    }
  }

  const selectedMovieData = MOVIES.find((m) => m.id === selectedMovie)
  const totalPrice = selectedMovieData ? selectedMovieData.price * selectedSeats.length : 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-bold">Movie Ticket Booking</h2>
        <p className="text-muted-foreground">Select movies and reserve your seats</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Book Your Tickets</CardTitle>
              <CardDescription>Choose your movie, show time, and seats</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-6">
                {/* Movie Selection */}
                <div className="space-y-2">
                  <Label htmlFor="movie">Select Movie</Label>
                  <Select value={selectedMovie} onValueChange={setSelectedMovie}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a movie" />
                    </SelectTrigger>
                    <SelectContent>
                      {MOVIES.map((movie) => (
                        <SelectItem key={movie.id} value={movie.id}>
                          {movie.title} - ${movie.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Show Time Selection */}
                {selectedMovie && (
                  <div className="space-y-2">
                    <Label htmlFor="showtime">Select Show Time</Label>
                    <Select value={selectedShowTime} onValueChange={setSelectedShowTime}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a show time" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedMovieData?.showTimes.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Seat Selection */}
                {selectedShowTime && (
                  <div className="space-y-2">
                    <Label>Select Seats</Label>
                    <div className="rounded-lg border p-4">
                      <div className="mb-4 text-center">
                        <div className="mx-auto h-2 w-3/4 rounded bg-secondary"></div>
                        <p className="mt-2 text-xs text-muted-foreground">Screen</p>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {SEATS.map((seat) => (
                          <Button
                            key={seat}
                            type="button"
                            variant={selectedSeats.includes(seat) ? "default" : "outline"}
                            className="h-10 bg-transparent"
                            onClick={() => toggleSeat(seat)}
                          >
                            {seat}
                          </Button>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded border"></div>
                            <span className="text-muted-foreground">Available</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded bg-secondary"></div>
                            <span className="text-muted-foreground">Selected</span>
                          </div>
                        </div>
                        <span className="font-medium">{selectedSeats.length} seats selected</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Total & Submit */}
                {selectedSeats.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                      <span className="font-medium">Total Amount:</span>
                      <span className="text-2xl font-bold text-primary">${totalPrice.toFixed(2)}</span>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                      {loading ? "Booking..." : "Confirm Booking"}
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Bookings History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Your Bookings</CardTitle>
              <CardDescription>Recent movie tickets</CardDescription>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <p className="text-center text-sm text-muted-foreground">No bookings yet</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="rounded-lg border p-3">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Film className="h-4 w-4 text-secondary" />
                          <span className="font-medium">{booking.movieTitle}</span>
                        </div>
                        <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{booking.showTime}</span>
                        </div>
                        <div>Seats: {booking.seats.join(", ")}</div>
                        <div className="font-medium text-foreground">${booking.totalAmount.toFixed(2)}</div>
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
