"use client"

import { useEffect, useMemo, useState } from "react"
import { collection, onSnapshot, query, where, orderBy, updateDoc, doc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { useAuth } from "@/contexts/auth-context"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"

type Notif = { id: string; title: string; body: string; createdAt?: Date; read?: boolean }

export default function NotificationsBell() {
  const { user } = useAuth()
  const [notifs, setNotifs] = useState<Notif[]>([])

  useEffect(() => {
    if (!user) return
    const qRole = query(
      collection(db, "notifications"),
      where("toRole", "==", user.role),
      orderBy("createdAt", "desc")
    )
    const qUser = query(
      collection(db, "notifications"),
      where("toUserId", "==", user.id),
      orderBy("createdAt", "desc")
    )
    const unsubRole = onSnapshot(qRole, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toDate?.() })) as any
      setNotifs((prev) => mergeNotifs(prev, items))
    })
    const unsubUser = onSnapshot(qUser, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toDate?.() })) as any
      setNotifs((prev) => mergeNotifs(prev, items))
    })
    return () => {
      unsubRole && unsubRole()
      unsubUser && unsubUser()
    }
  }, [user])

  const unreadCount = useMemo(() => notifs.filter((n) => !n.read).length, [notifs])

  const markAllRead = async () => {
    await Promise.all(
      notifs.filter((n) => !n.read).map((n) => updateDoc(doc(db, "notifications", n.id), { read: true }))
    )
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <div className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge className="absolute -right-2 -top-2 h-5 min-w-[20px] px-1 text-[10px]" variant="secondary">
                {unreadCount}
              </Badge>
            )}
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Notifications</span>
          <Button size="sm" variant="outline" onClick={markAllRead}>
            Mark all read
          </Button>
        </div>
        <div className="max-h-80 space-y-2 overflow-y-auto">
          {notifs.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">No notifications</div>
          ) : (
            notifs.map((n) => (
              <div key={n.id} className="rounded-md border p-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{n.title}</span>
                  {!n.read && <span className="text-xs text-secondary">new</span>}
                </div>
                <div className="text-xs text-muted-foreground">{n.body}</div>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

function mergeNotifs(prev: Notif[], incoming: Notif[]) {
  const map = new Map<string, Notif>()
  ;[...incoming, ...prev].forEach((n) => map.set(n.id, n))
  return Array.from(map.values()).sort(
    (a, b) => (b.createdAt?.getTime?.() || 0) - (a.createdAt?.getTime?.() || 0)
  )
}


