'use client'

import { motion, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SensorNode from './SensorNode'
import DataStream from './DataStream'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Counter שמתחיל מיד בטעינת הדף ורץ עד היעד
// Counter שרץ מ-0 אל היעד כשנכנס לוויופורט, עם תמיכה בעשרוניות/קידומת/סיומת
function Counter({
  to,
  duration = 2.5,
  decimals = 0,
  prefix = '',
  suffix = '',
}: {
  to: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
}) {
  const [ref, setRef] = useState<HTMLSpanElement | null>(null)
  const [started, setStarted] = useState(false)
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!ref) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            setStarted(true)
            const controls = animate(0, to, {
              duration,
              ease: 'easeOut',
              onUpdate: (v) => setVal(v),
            })
            // ניקוי
            const cleanup = () => controls.stop()
            // כשהאלמנט יוצא — לא מריצים שוב (triggerOnce)
            observer.disconnect()
            return cleanup
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref, started, to, duration])

  const shown = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString()

  return (
    <span ref={setRef}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current || !gridRef.current) return
    gsap.to(gridRef.current, { y: 100, duration: 20, repeat: -1, ease: 'none' })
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
  id="home"
  className="relative pt-72 md:pt-80 lg:pt-96 pb-2 flex items-start justify-center overflow-hidden bg-gradient-to-br from-cyber-dark via-cyber-dark to-cyber-light pb-0 md:pb-0 lg:pb-0 md:mb-0 lg:mb-0 py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">

      {/* Animated IoT Grid Background */}
      <div ref={gridRef} className="absolute inset-0 cyber-grid-bg opacity-20 mx-auto max-w-7xl px-6 lg:px-8" />

      {/* Floating Sensor Nodes */}
      <div className="absolute inset-0 mx-auto max-w-7xl px-6 lg:px-8">
        <SensorNode className="top-1/4 left-1/4 mx-auto max-w-7xl px-6 lg:px-8" />
        <SensorNode className="top-1/3 right-1/3 mx-auto max-w-7xl px-6 lg:px-8" />
        <SensorNode className="bottom-1/4 left-1/3 mx-auto max-w-7xl px-6 lg:px-8" />
        <SensorNode className="top-2/3 right-1/4 mx-auto max-w-7xl px-6 lg:px-8" />
        <SensorNode className="bottom-1/3 right-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
      </div>

      {/* Data Streams */}
      <div className="absolute inset-0 mx-auto max-w-7xl px-6 lg:px-8">
        <DataStream className="top-1/4 left-1/2 mx-auto max-w-7xl px-6 lg:px-8" />
        <DataStream className="top-1/2 right-1/4 mx-auto max-w-7xl px-6 lg:px-8" />
        <DataStream className="bottom-1/3 left-1/4 mx-auto max-w-7xl px-6 lg:px-8" />
      </div>

      {/* Holographic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-neon-purple/5 to-neon-pink/5 backdrop-blur-sm mx-auto max-w-7xl px-6 lg:px-8" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8" dir="rtl">
        {/* Headline (ימינה, שלוש שורות) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4 text-right mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight tracking-tight mx-auto max-w-7xl px-6 lg:px-8">
            <span className="block bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent mt-2 mx-auto max-w-7xl px-6 lg:px-8">
              בינה,
            </span>
            <span className="block bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent mt-2 mx-auto max-w-7xl px-6 lg:px-8">
              שקיפות
            </span>
            <span className="block bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent mt-2 mx-auto max-w-7xl px-6 lg:px-8">
              ובקרה
            </span>
          </h1>
        </motion.div>

        {/* Paragraph (ימינה) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-4 text-right mx-auto max-w-7xl px-6 lg:px-8"
        >
          <p className="text-lg md:text-xl text-gray-300 ml-auto leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">
            איתות חוסכת לעסק זמן וכסף על ידי ניטור והתראה בזיהוי אנומליה בזמן אמת. איתות עוזרת למנוע נזקים
            ומפחיתה את הסיכון לפגיעה בסחורה. המערכת שלנו קלה להתקנה, לשימוש ולשילוב עם התשתיות הקיימות.
            אנו מפתחים ומשווקים מגוון פתרונות חישה ויודעים להתאים את השירות למידות העסק שלך.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mx-auto max-w-7xl px-6 lg:px-8"
        >
          <a href="#contact" className="cyber-button text-lg py-5 mx-auto max-w-7xl px-6 lg:px-8" aria-label="צור קשר">
            צור קשר
          </a>
          <a
            href="#app"
            className="cyber-button text-lg py-5 border-neon-green text-neon-green hover:bg-neon-green hover:text-cyber-dark mx-auto max-w-7xl px-6 lg:px-8"
            aria-label="Whatsapp"
          >
            הורד אפליקציה
          </a>
        </motion.div>

        {/* Stats (עם ספירה עולה) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-8 mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="holographic-card p-6 text-center mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-3xl font-bold text-neon-blue mb-2 mx-auto max-w-7xl px-6 lg:px-8">
              <Counter to={99.9} decimals={1} suffix="%" />
            </div>
            <div className="text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">דיוק ניטור</div>
          </div>

          <div className="holographic-card p-6 text-center mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-3xl font-bold text-neon-green mb-2 mx-auto max-w-7xl px-6 lg:px-8">
              <Counter to={24} />
              <span className="text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">/7</span>
            </div>
            <div className="text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">ניטור רציף</div>
          </div>

          <div className="holographic-card p-6 text-center mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-3xl font-bold text-neon-purple mb-2 mx-auto max-w-7xl px-6 lg:px-8">
              <Counter to={10} prefix="≤" suffix=" דק׳" />
            </div>
            <div className="text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">זמן התקנה ממוצע</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 mx-auto max-w-7xl px-6 lg:px-8"
        aria-hidden="true"
      >
        <div className="w-6 h-10 border-2 border-neon-blue rounded-full flex justify-center mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-neon-blue rounded-full mt-2 mx-auto max-w-7xl px-6 lg:px-8"
          />
        </div>
      </motion.div>
    </section>
  )
}





