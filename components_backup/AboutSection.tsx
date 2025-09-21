'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import Image from 'next/image'
import EcosystemBridge from '@/components/EcosystemBridge'
import { Activity, Plug, BellRing, Smartphone } from 'lucide-react'

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const controls = useAnimation()
  useEffect(() => { if (inView) controls.start('visible') }, [inView, controls])

  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-cyber-dark to-cyber-light overflow-hidden pt-2 pb-6 md:pt-2 md:mt-0 py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
      <div className="absolute inset-0 cyber-grid-bg opacity-10 mx-auto max-w-7xl px-6 lg:px-8" />

      <div className="container mx-auto relative z-10 max-w-7xl px-6 lg:px-8">
        <EcosystemBridge />
        {/* Title above the two columns */}
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl md:text-5xl font-bold mb-6 mx-auto max-w-7xl px-6 lg:px-8"
          dir="rtl"
        >
          <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent mx-auto max-w-7xl px-6 lg:px-8">
            מתקדמים לאיתות
          </span>
        </motion.h2>

        {/* Keep grid LTR so first column is left; control RTL per card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mx-auto max-w-7xl px-6 lg:px-8" dir="ltr">
          {/* LEFT: Logo + text card — centered and slightly raised */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={controls}
            variants={{ visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8 }}
            className="lg:-mt-4 mx-auto max-w-7xl px-6 lg:px-8"
          >
            <div
              className="holographic-card rounded-2xl border border-neon-blue/30 bg-cyber-light/10 py-8 text-center mx-auto max-w-7xl px-6 lg:px-8"
              dir="rtl"
            >
              <h3 className="sr-only mx-auto max-w-7xl px-6 lg:px-8">איתות — ניטור טמפרטורה</h3>

              <div className="mb-4 flex justify-center mx-auto max-w-7xl px-6 lg:px-8">
                <Image
                  src="/logo.png"
                  alt="איתות — לוגו"
                  width={260}
                  height={72}
                  priority
                  className="h-auto w-[200px] md:w-[260px] object-contain mx-auto max-w-7xl px-6 lg:px-8"
                />
              </div>

              <div className="text-[#008AFC] text-[18px] font-semibold mb-6 text-center mx-auto max-w-7xl px-6 lg:px-8">
                ניטור טמפרטורה
              </div>

              <p className="text-gray-300 text-[14px] leading-relaxed text-center mx-auto max-w-7xl px-6 lg:px-8">
                פתרון ה-IoT שלנו מאפשר לך לנטר בקלות את הטמפרטורה ולשמור על תנאים אופטימליים לעסק שלך.
                עם הנתב המאובטח שלנו, חיישנים אמינים ואפליקציית ניהול מותאמת, תוכלו להבטיח את
                הפעילות היום-יומית.
              </p>
            </div>
          </motion.div>

          {/* RIGHT: 4 cubes — fully right-aligned (icon on the right, text right) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={controls}
            variants={{ visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, delay: 0.1 }}
            dir="rtl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mx-auto max-w-7xl px-6 lg:px-8">
              {[
                {
                  title: 'חיזוי דעיכה בביצועים',
                  text:
                    'איתות משתמשת בבינה מלאכותית כדי ללמוד את מערכות הקירור שלכם ותתאים עצמה כדי למנוע התראות שווא בשגרה — טעינת סחורות, מצבי הפשרה ועוד.',
                  Icon: Activity,
                },
                {
                  title: 'ניטור רשת החשמל',
                  text:
                    'המערכת מתחברת לרשת החשמל ומתריעה על ניתוקים בזמן אמת. פתרון אלחוטי לניטור חיישנים מרחוק.',
                  Icon: Plug,
                },
                {
                  title: 'מערכת התראות חכמה',
                  text:
                    'התראות ממוקדות, משלבות פרוטוקול אסקלציה בעל התאמה אישית ואפשרויות הגדרה גמישות.',
                  Icon: BellRing,
                },
                {
                  title: 'אפליקציה לניהול וגיבוי נתונים',
                  text:
                    'ממשק נוח לניהול והגדרת כל חיישן בנפרד, גיבוי מידע והיסטוריית נתונים בכל זמן. מעקב אחר בקר וחיישני טמפרטורה.',
                  Icon: Smartphone,
                },
              ].map(({ title, text, Icon }, i) => (
                <div
                  key={i}
                  className="holographic-card p-6 rounded-2xl border border-neon-blue/30 bg-cyber-light/10 hover:-translate-y-0.5 transition-transform duration-300 text-right mx-auto max-w-7xl px-6 lg:px-8"
                >
                  <div className="flex items-start gap-3 flex-row-reverse mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="w-10 h-10 rounded-xl bg-[#008AFC]/15 flex items-center justify-center flex-shrink-0 mx-auto max-w-7xl px-6 lg:px-8">
                      <Icon className="w-5 h-5 text-[#008AFC] mx-auto max-w-7xl px-6 lg:px-8" />
                    </div>
                    <div className="flex-1 mx-auto max-w-7xl px-6 lg:px-8">
                      <h4 className="text-[18px] font-bold text-[#008AFC] mb-2 mx-auto max-w-7xl px-6 lg:px-8">{title}</h4>
                      <p className="text-[14px] text-gray-300 leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">{text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}





