import { NextResponse } from "next/server"

export const revalidate = 600 // 10 minutes

export async function GET() {
  // Example coords (can be configured): somewhere in the Atlantic
  const latitude = 31.5
  const longitude = -64.8
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation,wind_speed_10m&current=temperature_2m,wind_speed_10m`
  try {
    const res = await fetch(url, { next: { revalidate } })
    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch weather" }, { status: 502 })
    }
    const data = await res.json()
    return NextResponse.json({ latitude, longitude, data })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Unknown error" }, { status: 500 })
  }
}


