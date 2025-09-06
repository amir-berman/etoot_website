'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import { Wifi, Cpu, Satellite, Zap, Globe, Shield, TrendingUp, Rocket } from 'lucide-react'

export default function IoTEcosystemSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const controls = useAnimation()

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    }
  }, [inView, controls])

  const ecosystemComponents = [
    {
      icon: Wifi,
      title: 'חיישני טמפרטורה',
      description: 'חיישנים מדויקים עם טווח מדידה רחב ועמידות גבוהה',
      features: ['דיוק ±0.1°C', 'טווח -40°C עד +85°C', 'עמידות IP67'],
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
      delay: 0.1,
    },
    {
      icon: Cpu,
      title: 'שערי IoT',
      description: 'יחידות עיבוד מתקדמות עם חיבוריות מרובה',
      features: ['WiFi 6 + Bluetooth 5.0', 'עיבוד מקומי', 'גיבוי סוללה'],
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
      delay: 0.2,
    },
    {
      icon: Satellite,
      title: 'חיבוריות ענן',
      description: 'תשתית ענן מאובטחת עם זמינות גבוהה',
      features: ['99.99% זמינות', 'הצפנה מקצה לקצה', 'גיבוי אוטומטי'],
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/20',
      delay: 0.3,
    },
  ]

  const futureProducts = [
    {
      icon: Zap,
      title: 'חיישני לחות',
      description: 'ניטור לחות וטמפרטורה משולב',
      status: 'בפיתוח',
      color: 'text-neon-yellow',
      bgColor: 'bg-neon-yellow/20',
    },
    {
      icon: Globe,
      title: 'מערכת GPS',
      description: 'מעקב מיקום בזמן אמת',
      status: 'בתכנון',
      color: 'text-neon-pink',
      bgColor: 'bg-neon-pink/20',
    },
    {
      icon: Shield,
      title: 'אבטחה מתקדמת',
      description: 'אימות דו-שלבי וזיהוי פנים',
      status: 'במחקר',
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
    },
    {
      icon: TrendingUp,
      title: 'בינה מלאכותית',
      description: 'ניתוח תחזיות וזיהוי חריגים',
      status: 'בפיתוח',
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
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
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="neon-text">מערכת ה-IoT</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            מערכת מתקדמת של חומרה ותוכנה שמחברת את העולם הפיזי לעתיד הדיגיטלי
          </p>
        </motion.div>

        {/* Current Ecosystem */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neon-blue">
            המערכת הנוכחית
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ecosystemComponents.map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={controls}
                variants={{ visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, delay: component.delay }}
                className="holographic-card p-8 group hover:scale-105 transition-transform duration-300"
              >
                <div className={`w-16 h-16 ${component.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <component.icon className={`w-8 h-8 ${component.color}`} />
                </div>
                
                <h4 className={`text-2xl font-bold mb-4 text-center ${component.color}`}>
                  {component.title}
                </h4>
                
                <p className="text-gray-300 text-center mb-6 leading-relaxed">
                  {component.description}
                </p>
                
                <ul className="space-y-2">
                  {component.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-400">
                      <div className={`w-2 h-2 rounded-full ${component.bgColor.replace('/20', '')}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Future Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neon-purple">
            <Rocket className="inline-block w-10 h-10 mr-4" />
            העתיד שלנו
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {futureProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={controls}
                variants={{ visible: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="relative group"
              >
                <div className="holographic-card p-6 text-center h-full">
                  <div className={`w-12 h-12 ${product.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <product.icon className={`w-6 h-6 ${product.color}`} />
                  </div>
                  
                  <h4 className={`text-lg font-bold mb-2 ${product.color}`}>
                    {product.title}
                  </h4>
                  
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${product.bgColor} ${product.color}`}>
                    {product.status}
                  </div>
                </div>
                
                {/* Connection lines to next product */}
                {index < futureProducts.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-neon-purple to-transparent translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Ecosystem Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={controls}
          variants={{ visible: { opacity: 1, scale: 1 } }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <div className="relative w-full max-w-4xl mx-auto h-64 bg-cyber-light/10 rounded-2xl border border-neon-blue/30 overflow-hidden">
            {/* Animated connection lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 256">
              {/* Data flow paths */}
              <motion.path
                d="M 100 128 Q 200 50 300 128 Q 400 206 500 128 Q 600 50 700 128"
                fill="none"
                stroke="url(#neonGradient)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
              />
              
              {/* Moving data particles */}
              <motion.circle
                cx="100"
                cy="128"
                r="4"
                fill="#00f5ff"
                initial={{ cx: 100 }}
                animate={{ cx: 700 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              
              <motion.circle
                cx="100"
                cy="128"
                r="3"
                fill="#bf00ff"
                initial={{ cx: 100 }}
                animate={{ cx: 700 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
              />
              
              <motion.circle
                cx="100"
                cy="128"
                r="2"
                fill="#00ff41"
                initial={{ cx: 100 }}
                animate={{ cx: 700 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 2 }}
              />
            </svg>
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f5ff" />
                <stop offset="50%" stopColor="#bf00ff" />
                <stop offset="100%" stopColor="#00ff41" />
              </linearGradient>
            </defs>
            
            {/* Device representations */}
            <div className="absolute top-8 left-8 w-16 h-16 bg-neon-green/20 rounded-full border-2 border-neon-green flex items-center justify-center">
              <Wifi className="w-8 h-8 text-neon-green" />
            </div>
            
            <div className="absolute top-8 right-8 w-16 h-16 bg-neon-blue/20 rounded-full border-2 border-neon-blue flex items-center justify-center">
              <Cpu className="w-8 h-8 text-neon-blue" />
            </div>
            
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-neon-purple/20 rounded-full border-2 border-neon-purple flex items-center justify-center">
              <Globe className="w-8 h-8 text-neon-purple" />
            </div>
          </div>
          
          <p className="text-gray-400 mt-6 text-lg">
            מערכת מחוברת שמעבירה נתונים בזמן אמת מכל נקודה בעולם
          </p>
        </motion.div>
      </div>
    </section>
  )
}
