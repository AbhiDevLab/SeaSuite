import { create } from "zustand"

type CartItem = { id: string; name: string; price: number; quantity: number }

type CartState = {
  items: CartItem[]
  add: (item: Omit<CartItem, "quantity">) => void
  remove: (id: string) => void
  update: (id: string, quantity: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  add: (item) => {
    const exists = get().items.find((i) => i.id === item.id)
    if (exists) {
      set({ items: get().items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)) })
    } else {
      set({ items: [...get().items, { ...item, quantity: 1 }] })
    }
  },
  remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
  update: (id, quantity) => set({ items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)) }),
  clear: () => set({ items: [] }),
}))


