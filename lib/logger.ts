type LogLevel = "info" | "warn" | "error" | "debug"

interface LogEntry {
  timestamp: string
  level: LogLevel
  message: string
  userId?: string
  action?: string
  metadata?: Record<string, any>
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === "development"

  private log(level: LogLevel, message: string, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...metadata,
    }

    // In production, logs are structured for external services (e.g., Vercel Logs, Datadog, LogRocket)
    if (this.isDevelopment) {
      // Development: Pretty console logs
      const logMethod = level === "error" ? console.error : level === "warn" ? console.warn : console.log
      logMethod(`[${entry.level.toUpperCase()}] ${entry.timestamp} - ${entry.message}`, metadata || "")
    } else {
      // Production: Structured JSON logs for log aggregation services
      console.log(JSON.stringify(entry))
    }

    if (!this.isDevelopment && level === "error") {
      // Example: Send critical errors to monitoring service
      // this.sendToMonitoringService(entry)
    }
  }

  private sendToMonitoringService(entry: LogEntry) {
    // Integrate with services like:
    // - Vercel Analytics
    // - Sentry
    // - Datadog
    // - LogRocket
    // Example: fetch('/api/log', { method: 'POST', body: JSON.stringify(entry) })
  }

  info(message: string, metadata?: Record<string, any>) {
    this.log("info", message, metadata)
  }

  warn(message: string, metadata?: Record<string, any>) {
    this.log("warn", message, metadata)
  }

  error(message: string, metadata?: Record<string, any>) {
    this.log("error", message, metadata)
  }

  debug(message: string, metadata?: Record<string, any>) {
    this.log("debug", message, metadata)
  }

  // Specific action loggers
  logUserAction(userId: string, action: string, metadata?: Record<string, any>) {
    this.info(`User action: ${action}`, { userId, action, ...metadata })
  }

  logOrderPlaced(userId: string, orderType: string, orderId: string) {
    this.info("Order placed", { userId, action: "ORDER_PLACED", orderType, orderId })
  }

  logBookingMade(userId: string, bookingType: string, bookingId: string) {
    this.info("Booking made", { userId, action: "BOOKING_MADE", bookingType, bookingId })
  }

  logItemManagement(userId: string, action: string, itemId: string, itemType: string) {
    this.info("Item management", { userId, action, itemId, itemType })
  }

  logPerformance(metric: string, duration: number, metadata?: Record<string, any>) {
    this.info(`Performance: ${metric}`, { metric, duration, ...metadata })
  }

  logSecurityEvent(event: string, userId?: string, metadata?: Record<string, any>) {
    this.warn(`Security event: ${event}`, { userId, event, ...metadata })
  }
}

export const logger = new Logger()
