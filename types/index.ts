export type UserRole = "voyager" | "admin" | "manager" | "head-cook" | "supervisor"

export interface User {
  id: string
  email: string
  role: UserRole
  name: string
  createdAt: Date
  voyagerId?: string
  locale?: string
}

export interface CateringItem {
  id: string
  name: string
  description: string
  category: "snacks" | "food" | "beverages"
  price: number
  imageUrl: string
  available: boolean
}

export interface StationeryItem {
  id: string
  name: string
  description: string
  category: "gifts" | "chocolates" | "books"
  price: number
  imageUrl: string
  available: boolean
}

export interface CateringOrder {
  id: string
  voyagerId: string
  items: Array<{ itemId: string; quantity: number; name: string; price: number }>
  totalAmount: number
  status: "pending" | "preparing" | "ready" | "delivered"
  createdAt: Date
  updatedAt: Date
}

export interface StationeryOrder {
  id: string
  voyagerId: string
  items: Array<{ itemId: string; quantity: number; name: string; price: number }>
  totalAmount: number
  status: "pending" | "inspected" | "ready" | "delivered"
  createdAt: Date
  updatedAt: Date
}

export interface MovieBooking {
  id: string
  voyagerId: string
  movieTitle: string
  showTime: string
  seats: string[]
  totalAmount: number
  status: "confirmed" | "cancelled"
  createdAt: Date
}

export interface SalonBooking {
  id: string
  voyagerId: string
  service: string
  appointmentTime: Date
  status: "confirmed" | "completed" | "cancelled"
  createdAt: Date
}

export interface FitnessBooking {
  id: string
  voyagerId: string
  equipment: string[]
  sessionTime: Date
  duration: number
  status: "confirmed" | "completed" | "cancelled"
  createdAt: Date
}

export interface PartyHallBooking {
  id: string
  voyagerId: string
  hallType: "birthday" | "wedding" | "engagement" | "business" | "get-together" | "other"
  eventDate: Date
  guestCount: number
  specialRequests?: string
  status: "confirmed" | "completed" | "cancelled"
  createdAt: Date
}
