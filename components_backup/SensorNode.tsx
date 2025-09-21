'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SensorNodeProps {
  className?: string
}

export default function SensorNode({ className }: SensorNodeProps) {
  return (
    <motion.div
      className={cn('absolute', className)}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: Math.random() * 2 }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main sensor node */}
        <div className="sensor-node mx-auto max-w-7xl px-6 lg:px-8" />

        {/* Pulsing rings */}
        <motion.div
          className="absolute inset-0 w-4 h-4 border border-neon-green rounded-full mx-auto max-w-7xl px-6 lg:px-8"
          animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2 }}
        />
        <motion.div
          className="absolute inset-0 w-4 h-4 border border-neon-blue rounded-full mx-auto max-w-7xl px-6 lg:px-8"
          animate={{ scale: [1, 3, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, delay: Math.random() * 2 + 1 }}
        />

        {/* Connection lines */}
        <div className="absolute top-1/2 left-1/2 w-20 h-px bg-gradient-to-r from-neon-green to-transparent -translate-y-1/2 -translate-x-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
        <div className="absolute top-1/2 left-1/2 w-px h-20 bg-gradient-to-b from-neon-blue to-transparent -translate-y-1/2 -translate-x-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
      </div>
    </motion.div>
  )
}
