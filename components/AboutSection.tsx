'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Wifi, Cloud, Smartphone, User, Shield, Zap } from 'lucide-react'

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const ecosystemSteps = [
    {
      icon: Wifi,
      title: 'חיישנים חכמים',
      description: 'חיישני טמפרטורה מתקדמים עם דיוק גבוה',
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
    },
    {
      icon: Cloud,
      title: 'שער IoT',
      description: 'העברת נתונים מאובטחת לענן',
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
    },
    {
      icon: Cloud,
      title: 'ענן מאובטח',
      description: 'עיבוד וניתוח נתונים בזמן אמת',
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/20',
    },
    {
      icon: Smartphone,
      title: 'אפליקציה',
      description: 'התראות מיידיות ודוחות מפורטים',
      color: 'text-neon-pink',
      bgColor: 'bg-neon-pink/20',
    },
    {
      icon: User,
      title: 'לקוח',
      description: 'שליטה מלאה וניטור מתמשך',
      color: 'text-neon-yellow',
      bgColor: 'bg-neon-yellow/20',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-cyber-dark to-cyber-light relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 cyber-grid-bg opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="neon-text">אודות Etoot</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            המשימה שלנו היא למנוע אובדן מוצרים באמצעות ניטור IoT מתקדם והתראות בזמן אמת.
            <br />
            אנו מאמינים שבעתיד כל מוצר יהיה מחובר ומוגן.
          </p>
        </motion.div>

        {/* IoT Ecosystem Infographic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neon-blue">
            איך זה עובד?
          </h3>
          
          <div className="relative">
            {/* Connection Lines */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue to-transparent" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
              {ecosystemSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="relative group"
                >
                  {/* Connection Arrow */}
                  {index < ecosystemSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-neon-blue to-transparent transform translate-y-1/2" />
                  )}
                  
                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${step.bgColor} border-2 border-current ${step.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-10 h-10" />
                    </div>
                    
                    <h4 className={`text-xl font-bold mb-2 ${step.color}`}>
                      {step.title}
                    </h4>
                    
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="holographic-card p-8 text-center group">
            <div className="w-16 h-16 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Shield className="w-8 h-8 text-neon-green" />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-neon-green">אבטחה מתקדמת</h4>
            <p className="text-gray-300 leading-relaxed">
              הצפנה מקצה לקצה ופרוטוקולי אבטחה מתקדמים להגנה על הנתונים שלך
            </p>
          </div>

          <div className="holographic-card p-8 text-center group">
            <div className="w-16 h-16 bg-neon-blue/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-8 h-8 text-neon-blue" />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-neon-blue">מהירות גבוהה</h4>
            <p className="text-gray-300 leading-relaxed">
              התראות בזמן אמת תוך 30 שניות עם טכנולוגיית IoT מתקדמת
            </p>
          </div>

          <div className="holographic-card p-8 text-center group">
            <div className="w-16 h-16 bg-neon-purple/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Wifi className="w-8 h-8 text-neon-purple" />
            </div>
            <h4 className="text-2xl font-bold mb-4 text-neon-purple">חיבור רציף</h4>
            <p className="text-gray-300 leading-relaxed">
              ניטור 24/7 עם חיבור יציב ומערכת גיבוי חכמה
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
