import { db } from "@/lib/firebase"
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore"

export const collections = {
  users: "users",
  menu: "menu",
  inventory: "inventory",
  orders: "orders",
  bookings: "bookings",
  notifications: "notifications",
  analytics: "analytics",
} as const

export async function createOrder(data: any) {
  const ref = await addDoc(collection(db, collections.orders), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: data?.status || "pending",
  })
  return ref.id
}

export async function updateOrderStatus(orderId: string, status: string) {
  await updateDoc(doc(db, collections.orders, orderId), {
    status,
    updatedAt: serverTimestamp(),
  })
}

export async function createBooking(data: any) {
  const ref = await addDoc(collection(db, collections.bookings), {
    ...data,
    createdAt: serverTimestamp(),
    status: data?.status || "confirmed",
  })
  return ref.id
}

export async function getUserOrders(userId: string) {
  const q = query(
    collection(db, collections.orders),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  )
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getUserBookings(userId: string) {
  const q = query(
    collection(db, collections.bookings),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  )
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function sendNotification(payload: {
  toUserId?: string
  toRole?: string
  title: string
  body: string
  metadata?: Record<string, any>
}) {
  const ref = await addDoc(collection(db, collections.notifications), {
    ...payload,
    read: false,
    createdAt: serverTimestamp(),
  })
  return ref.id
}


