"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function WeatherWidget() {
  const { data, error, isLoading } = useSWR("/api/weather", fetcher, { refreshInterval: 10 * 60 * 1000 })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && <div className="text-sm text-muted-foreground">Loading weather...</div>}
        {error && <div className="text-sm text-destructive">Failed to load weather</div>}
        {data && (
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-muted-foreground">Latitude</div>
            <div>{data.latitude}</div>
            <div className="text-muted-foreground">Longitude</div>
            <div>{data.longitude}</div>
            <div className="text-muted-foreground">Temp</div>
            <div>{data.data?.current?.temperature_2m ?? "-"}°C</div>
            <div className="text-muted-foreground">Wind</div>
            <div>{data.data?.current?.wind_speed_10m ?? "-"} km/h</div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}


