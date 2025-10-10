import { NextResponse } from "next/server"
import { sendNotification } from "@/lib/firestore"
import { z } from "zod"

const schema = z.object({
  toUserId: z.string().optional(),
  toRole: z.string().optional(),
  title: z.string().min(1),
  body: z.string().min(1),
  metadata: z.record(z.any()).optional(),
})

export async function POST(req: Request) {
  try {
    const json = await req.json()
    const data = schema.parse(json)
    const id = await sendNotification(data)
    return NextResponse.json({ id })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Invalid payload" }, { status: 400 })
  }
}


