'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
// החלפה: ב-lucide-react אין AppStore/GooglePlay. נשתמש ב-Apple וב-Play.
import { Bell, BarChart3, Smartphone, Play, Apple } from 'lucide-react'

export default function AppShowcaseSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const controls = useAnimation()
  const [currentDemo, setCurrentDemo] = useState(0)

  const demos = [
    {
      title: 'התראות בזמן אמת',
      description: 'קבל התראות מיידיות על שינויים בטמפרטורה',
      icon: Bell,
      color: 'text-neon-red',
      bgColor: 'bg-neon-red/20',
      animation: 'alert',
    },
    {
      title: 'דוחות מידיים',
      description: 'ייצא נתונים וגרפים בלחיצה אחת',
      icon: BarChart3,
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
      animation: 'chart',
    },
    {
      title: 'לוח מחוונים חי',
      description: 'צפה בטמפרטורה בזמן אמת',
      icon: Smartphone,
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
      animation: 'dashboard',
    },
  ]

  useEffect(() => {
    if (inView) {
      controls.start('visible')
      const interval = setInterval(() => {
        setCurrentDemo((prev) => (prev + 1) % demos.length)
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [inView, controls, demos.length])

  const renderDemoAnimation = (demo: typeof demos[0]) => {
    switch (demo.animation) {
      case 'alert':
        return (
          <div className="relative w-64 h-64 bg-cyber-light/20 rounded-2xl border border-neon-red/30 p-6">
            <div className="w-32 h-56 bg-cyber-dark rounded-xl mx-auto border-2 border-neon-red/50 relative overflow-hidden">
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
            <div className="w-full h-32 bg-cyber-dark rounded-lg p-4 relative overflow-hidden">
              <div className="flex items-end justify-between h-20 gap-1">
                {[20, 35, 28, 42, 38, 45, 32].map((height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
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
            <div className="w-full h-40 bg-cyber-dark rounded-lg p-4">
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
                      animate={{ strokeDasharray: '188.4 251.2' }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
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

      default:
        return null
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-cyber-light to-cyber-dark relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid-bg opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="neon-text">האפליקציה</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            חווה את העתיד של ניטור IoT עם אפליקציה מתקדמת שמחברת אותך למוצרים שלך
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center"
          >
            {renderDemoAnimation(demos[currentDemo])}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.6 }}
            className="space-y-8"
          >
            {demos.map((demo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={controls}
                variants={{ visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                  currentDemo === index
                    ? `${demo.bgColor} border-current ${demo.color}`
                    : 'bg-cyber-light/10 border-transparent hover:border-current/30'
                }`}
                onClick={() => setCurrentDemo(index)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${demo.bgColor} flex items-center justify-center ${demo.color}`}>
                    <demo.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold mb-2 ${currentDemo === index ? demo.color : 'text-white'}`}>
                      {demo.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      {demo.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold mb-8 text-neon-blue">
            הורד עכשיו וקבל שליטה מלאה
          </h3>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl border-2 border-white/20 hover:border-neon-blue transition-all duration-300"
            >
              <Apple className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xs text-gray-400">הורד ב</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl border-2 border-white/20 hover:border-neon-green transition-all duration-300"
            >
              <Play className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xs text-gray-400">הורד ב</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </motion.button>
          </div>

          <p className="text-gray-400 mt-6 text-sm">
            זמין לכל המכשירים החכמים - iOS ו-Android
          </p>
        </motion.div>
      </div>
    </section>
  )
}
