'use client'

import { motion } from 'framer-motion'
import { Wifi, Cpu, Globe } from 'lucide-react'

export default function EcosystemBridge() {
  return (
    <section className="relative bg-transparent overflow-visible md:py-8 flex items-center justify-center py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
      <div className="container mx-auto flex items-center justify-center min-h-[420px] md:min-h-[520px] max-w-7xl px-6 lg:px-8">
        <div className="relative w-full mx-auto h-56 md:h-72 bg-cyber-light/10 rounded-2xl border border-neon-blue/30 overflow-visible max-w-7xl px-6 lg:px-8">
          {/* קווי זרימת נתונים */}
          <svg className="absolute inset-0 w-full h-full mx-auto max-w-7xl px-6 lg:px-8" viewBox="0 0 800 256" preserveAspectRatio="none">
            <motion.path
              d="M 100 128 Q 200 50 300 128 Q 400 206 500 128 Q 600 50 700 128"
              fill="none"
              stroke="url(#neonGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.6 }}
            />
            {/* חלקיקים זזים */}
            <motion.circle
              cx="100" cy="128" r="4" fill="#00f5ff"
              initial={{ cx: 100 }}
              animate={{ cx: 700 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx="100" cy="128" r="3" fill="#bf00ff"
              initial={{ cx: 100 }}
              animate={{ cx: 700 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear', delay: 0.6 }}
            />
            <motion.circle
              cx="100" cy="128" r="2" fill="#00ff41"
              initial={{ cx: 100 }}
              animate={{ cx: 700 }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'linear', delay: 1.2 }}
            />
            <defs>
              <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f5ff" />
                <stop offset="50%" stopColor="#bf00ff" />
                <stop offset="100%" stopColor="#00ff41" />
              </linearGradient>
            </defs>
          </svg>

          {/* איקונים היקפיים */}
          <div className="absolute top-6 left-6 w-14 h-14 md:w-16 md:h-16 bg-neon-green/20 rounded-full border-2 border-neon-green flex items-center justify-center mx-auto max-w-7xl px-6 lg:px-8">
            <Wifi className="w-7 h-7 md:w-8 md:h-8 text-neon-green mx-auto max-w-7xl px-6 lg:px-8" />
          </div>
          <div className="absolute top-6 right-6 w-14 h-14 md:w-16 md:h-16 bg-neon-blue/20 rounded-full border-2 border-neon-blue flex items-center justify-center mx-auto max-w-7xl px-6 lg:px-8">
            <Cpu className="w-7 h-7 md:w-8 md:h-8 text-neon-blue mx-auto max-w-7xl px-6 lg:px-8" />
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 md:w-16 md:h-16 bg-neon-purple/20 rounded-full border-2 border-neon-purple flex items-center justify-center mx-auto max-w-7xl px-6 lg:px-8">
            <Globe className="w-7 h-7 md:w-8 md:h-8 text-neon-purple mx-auto max-w-7xl px-6 lg:px-8" />
          </div>
        </div>
      </div>
    </section>
  )
}













