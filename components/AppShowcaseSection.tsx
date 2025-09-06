'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { Bell, BarChart3, Smartphone } from 'lucide-react'

export default function AppShowcaseSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const controls = useAnimation()
  const [currentDemo, setCurrentDemo] = useState(0)

  const demos = [
    {
      title: 'התראות בזמן אמת',
      description: 'התראה לנייד באמצעות אפליקציה',
      icon: Bell,
      color: 'text-neon-red',
      bgColor: 'bg-neon-red/20',
      animation: 'alert',
    },
    {
      title: 'גרפים חכמים',
      description: 'גרפים ודוחות מהאפליקציה בלחיצה.',
      icon: BarChart3,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
      animation: 'chart',
    },
    {
      title: 'חותמת טמפרטורה וגיבוי',
      description: 'חותמת טמפרטורה אוטומטית וגיבוי נתונים רציף.',
      icon: Smartphone,
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
      animation: 'dashboard',
    },
  ] as const

  useEffect(() => {
    if (inView) {
      controls.start('visible')
      const interval = setInterval(() => {
        setCurrentDemo((prev) => (prev + 1) % demos.length)
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [inView, controls, demos.length])

  const renderDemoAnimation = (demo: typeof demos[number]) => {
    switch (demo.animation) {
      case 'alert':
        return (
          <div className="relative w-64 h-64 bg-cyber-light/20 rounded-2xl border border-neon-red/30 p-6">
            <div className="w-32 h-56 bg-transparent rounded-xl mx-auto border-2 border-neon-red/50 relative overflow-hidden">
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                className="absolute top-4 left-2 right-2 bg-neon-red/90 rounded-lg p-3 text-white text-xs"
              >
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <span>התראה: טמפרטורה גבוהה!</span>
                </div>
                <div className="mt-1 text-neon-yellow">25°C → 28°C</div>
              </motion.div>
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                <div className="text-2xl font-bold text-neon-red">28°C</div>
                <div className="text-xs text-gray-400">טמפרטורה נוכחית</div>
              </div>
            </div>
          </div>
        )

      case 'chart':
        return (
          <div className="relative w-64 h-64 bg-cyber-light/20 rounded-2xl border border-neon-green/30 p-6">
            <div className="w-full h-32 bg-transparent rounded-lg p-4 relative overflow-hidden">
              <div className="flex items-end justify-between h-20 gap-1">
                {[20, 35, 28, 42, 38, 45, 32].map((height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1, repeat: Infinity, repeatType: 'mirror', repeatDelay: 0.6 }}
                    className="w-6 bg-gradient-to-t from-neon-green to-neon-blue rounded-t"
                  />
                ))}
              </div>
              <motion.button
                initial={{ scale: 0.8 }}
                animate={{ scale: [0.8, 1.1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-2 right-2 bg-neon-green text-cyber-dark px-3 py-1 rounded text-xs font-bold"
              >
                ייצא נתונים
              </motion.button>
            </div>
          </div>
        )

      case 'dashboard':
        return (
          <div className="relative w-64 h-64 bg-cyber-light/20 rounded-2xl border border-neon-blue/30 p-6">
            <div className="w-full h-40 bg-transparent rounded-lg p-4">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-neon-blue mb-2">לוח מחוונים</div>
                <div className="relative w-24 h-24 mx-auto">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1a1a" strokeWidth="8" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#00f5ff"
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: '0 251.2' }}
                      animate={{ strokeDasharray: ['40 251.2', '200 251.2', '140 251.2'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-xl font-bold text-neon-blue"
                    >
                      22°C
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <section id="app" className="bg-transparent relative overflow-hidden pt-6 pb-10">
      <div className="absolute inset-0 cyber-grid-bg opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* כרטיסי דמו (משמאל) — יישור לימין */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-8 order-1"
            dir="rtl"
          >
            {demos.map((demo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={controls}
                variants={{ visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer text-right ${
                  currentDemo === index
                    ? `${demo.bgColor} border-current ${demo.color}`
                    : 'bg-cyber-light/10 border-transparent hover:border-current/30'
                }`}
                onClick={() => setCurrentDemo(index)}
              >
                <div className="flex items-center gap-4 flex-row-reverse">
                  <div className={`w-12 h-12 rounded-full ${demo.bgColor} flex items-center justify-center ${demo.color}`}>
                    <demo.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-xl font-bold mb-2 ${currentDemo === index ? demo.color : 'text-white'}`}>
                      {demo.title}
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {demo.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* אנימציה (מימין) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex justify-center order-2"
          >
            {renderDemoAnimation(demos[currentDemo])}
          </motion.div>
        </div>
      </div>
    </section>
  )
}


