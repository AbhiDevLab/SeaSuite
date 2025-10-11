import { z } from "zod"

export const orderItemSchema = z.object({
  itemId: z.string().min(1),
  name: z.string().min(1),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
})

export const createOrderSchema = z.object({
  userId: z.string().min(1),
  type: z.enum(["catering", "stationery"]),
  items: z.array(orderItemSchema).min(1),
  notes: z.string().max(500).optional(),
  total: z.number().nonnegative(),
})

export const createBookingSchema = z.object({
  userId: z.string().min(1),
  kind: z.enum(["movie", "salon", "fitness", "party"]),
  details: z.record(z.any()),
  schedule: z.record(z.any()).optional(),
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type CreateBookingInput = z.infer<typeof createBookingSchema>


