"use client"

import { motion } from "framer-motion"

export default function DeckMap() {
  return (
    <div className="rounded-xl border bg-card p-4">
      <h3 className="mb-3 text-sm font-medium">Interactive Deck Map</h3>
      <div className="relative mx-auto aspect-[3/1] w-full max-w-4xl overflow-hidden rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-cyan-900">
        {/* Simplified ship silhouette */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-6 rounded-xl border-2 border-white/40 bg-white/30 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
        >
          <div className="grid h-full grid-cols-6 gap-2 p-3">
            {Array.from({ length: 18 }).map((_, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="rounded-md border border-white/40 bg-white/40 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}


