'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SensorNode from './SensorNode'
import DataStream from './DataStream'
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current || !gridRef.current) return

    // Animate the IoT grid
    gsap.to(gridRef.current, {
      y: 100,
      duration: 20,
      repeat: -1,
      ease: 'none',
    })

    // Parallax effect on scroll
    gsap.to(heroRef.current, {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyber-dark via-cyber-dark to-cyber-light"
    >
      {/* Animated IoT Grid Background */}
      <div
        ref={gridRef}
        className="absolute inset-0 cyber-grid-bg opacity-20"
      />

      {/* Floating Sensor Nodes */}
      <div className="absolute inset-0">
        <SensorNode className="top-1/4 left-1/4" />
        <SensorNode className="top-1/3 right-1/3" />
        <SensorNode className="bottom-1/4 left-1/3" />
        <SensorNode className="top-2/3 right-1/4" />
        <SensorNode className="bottom-1/3 right-1/2" />
      </div>

      {/* Data Streams */}
      <div className="absolute inset-0">
        <DataStream className="top-1/4 left-1/2" />
        <DataStream className="top-1/2 right-1/4" />
        <DataStream className="bottom-1/3 left-1/4" />
      </div>

      {/* Holographic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-neon-purple/5 to-neon-pink/5 backdrop-blur-sm" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="neon-text text-shadow-neon">Etoot</span>
            <br />
            <span className="text-white">מגן על הסחורה שלך בזמן אמת</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-4">
            <span className="text-neon-blue">IoT חכם</span> לניטור טמפרטורה
          </p>
          <p className="text-lg md:text-xl text-gray-400">
            פתרונות עתידיים עם התראות בזמן אמת
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button className="cyber-button text-lg px-10 py-5">
            צור קשר
          </button>
          <button className="cyber-button text-lg px-10 py-5 border-neon-green text-neon-green hover:bg-neon-green hover:text-cyber-dark">
            הורד אפליקציה
          </button>
        </motion.div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="holographic-card p-6 text-center">
            <div className="text-3xl font-bold text-neon-blue mb-2">99.9%</div>
            <div className="text-gray-300">דיוק ניטור</div>
          </div>
          <div className="holographic-card p-6 text-center">
            <div className="text-3xl font-bold text-neon-green mb-2">24/7</div>
            <div className="text-gray-300">ניטור רציף</div>
          </div>
          <div className="holographic-card p-6 text-center">
            <div className="text-3xl font-bold text-neon-purple mb-2">30 שניות</div>
            <div className="text-gray-300">זמן התראה</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-neon-blue rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-neon-blue rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}
