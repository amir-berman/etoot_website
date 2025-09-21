'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface DataStreamProps {
  className?: string
}

export default function DataStream({ className }: DataStreamProps) {
  return (
    <motion.div
      className={cn('absolute', className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: Math.random() * 2 }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main data stream */}
        <div className="data-stream mx-auto max-w-7xl px-6 lg:px-8" />

        {/* Flowing data particles */}
        <motion.div
          className="absolute w-2 h-2 bg-neon-blue rounded-full mx-auto max-w-7xl px-6 lg:px-8"
          animate={{ y: [0, -80], opacity: [1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
        />

        <motion.div
          className="absolute w-1 h-1 bg-neon-purple rounded-full mx-auto max-w-7xl px-6 lg:px-8"
          animate={{ y: [0, -80], opacity: [1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: Math.random() * 2 + 0.5 }}
        />

        <motion.div
          className="absolute w-1.5 h-1.5 bg-neon-green rounded-full mx-auto max-w-7xl px-6 lg:px-8"
          animate={{ y: [0, -80], opacity: [1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 2 + 1 }}
        />

        {/* Connection nodes */}
        <div className="absolute top-0 left-1/2 w-2 h-2 bg-neon-blue rounded-full -translate-x-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-neon-purple rounded-full -translate-x-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
      </div>
    </motion.div>
  )
}
