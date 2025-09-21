'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'
import { Thermometer, Smartphone, BarChart3, Shield, Zap, Globe, Cpu, Wifi } from 'lucide-react'

export default function ProductsSection() {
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

  const products = [
    {
      icon: Thermometer,
      title: 'חיישני טמפרטורה מתקדמים',
      description: 'חיישנים מדויקים עם דיוק גבוה ועמידות בתנאים קשים',
      features: [
        'דיוק ±0.1°C בטווח -40°C עד +85°C',
        'עמידות IP67 למים ואבק',
        'חיי סוללה של עד 5 שנים',
        'התקנה מהירה ללא כבלים',
        'תמיכה ב-LoRaWAN ו-NB-IoT',
      ],
      specs: {
        'טווח מדידה': '-40°C עד +85°C',
        דיוק: '±0.1°C',
        עמידות: 'IP67',
        'חיי סוללה': '5 שנים',
        תקשורת: 'LoRaWAN, NB-IoT',
      },
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
      delay: 0.1,
    },
    {
      icon: Cpu,
      title: 'נתבי IoT חכמים',
      description: 'יחידות עיבוד מתקדמות עם חיבוריות מרובה ועיבוד מקומי',
      features: [
        'עיבוד מקומי עם AI מובנה',
        'חיבוריות WiFi 6 ו-Bluetooth 5.0',
        'גיבוי סוללה עם פאנל סולארי',
        'אבטחה מתקדמת עם הצפנה מקצה לקצה',
        'תמיכה ב-100+ חיישנים במקביל',
      ],
      specs: {
        עיבוד: 'ARM Cortex-A72 Quad-core',
        זיכרון: '8GB RAM, 64GB Storage',
        חיבוריות: 'WiFi 6, Bluetooth 5.0, 4G LTE',
        כוח: '12V DC + סולארי',
        חיישנים: '100+ במקביל',
      },
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
      delay: 0.2,
    },
    {
      icon: Smartphone,
      title: 'אפליקציה מתקדמת',
      description: 'אפליקציה חכמה עם התראות בזמן אמת ולוח מחוונים מתקדם',
      features: [
        'התראות מיידיות בזמן אמת',
        'לוח מחוונים אינטראקטיבי',
        'דוחות מותאמים אישית',
        'תמיכה ב-Android ו-iOS',
        'ממשק משתמש מתקדם',
      ],
      specs: {
        פלטפורמות: 'iOS 13+, Android 8+',
        התראות: 'Push, SMS, Email',
        שפות: 'עברית, אנגלית, ערבית',
        עדכונים: 'אוטומטי',
        גודל: '50MB',
      },
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/20',
      delay: 0.3,
    },
    {
      icon: BarChart3,
      title: 'מערכת דוחות מתקדמת',
      description: 'פלטפורמת ניתוח נתונים עם תובנות עמוקות ותחזיות חכמות',
      features: [
        'ניתוח נתונים בזמן אמת',
        'תחזיות מבוססות AI',
        'דוחות מותאמים אישית',
        'ייצוא ל-Excel, PDF, CSV'
      ],
      specs: {
        עיבוד: 'Real-time Analytics',
        AI: 'Machine Learning מובנה',
        ייצוא: 'Excel, PDF, CSV, JSON',
        API: 'RESTful API',
        אבטחה: 'OAuth 2.0, JWT',
      },
      color: 'text-neon-pink',
      bgColor: 'bg-neon-pink/20',
      delay: 0.4,
    },
  ]

  return (
<section className="pt-2 pb-4 bg-gradient-to-b from-cyber-light to-cyber-dark relative overflow-hidden py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
powershell -Command (Get-Content C:\etoot_website\components\ProductsSection.tsx) -replace className=py-10, className=\py-10 bg-gradient-to-b from-cyber-light to-cyber-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 cyber-grid-bg opacity-10 mx-auto max-w-7xl px-6 lg:px-8" />

      <div className="container mx-auto relative z-10 max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1 }}
          className="text-center mb-10 mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 mx-auto max-w-7xl px-6 lg:px-8">
            <span className="neon-text mx-auto max-w-7xl px-6 lg:px-8">המוצרים שלנו</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mx-auto leading-relaxed max-w-7xl px-6 lg:px-8">
            פתרונות IoT מתקדמים שמגנים על המוצרים שלך ומספקים תובנות עמוקות
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8 mx-auto max-w-7xl px-6 lg:px-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              variants={{ visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8, delay: product.delay }}
              className="group mx-auto max-w-7xl px-6 lg:px-8"
            >
              <div className="holographic-card p-8 h-full hover:scale-105 transition-transform duration-500 mx-auto max-w-7xl px-6 lg:px-8">
                {/* Product Header */}
                <div className="flex items-start gap-6 mb-8 mx-auto max-w-7xl px-6 lg:px-8">
                  <div
                    className={`w-20 h-20 ${product.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <product.icon className={`w-10 h-10 ${product.color}`} />
                  </div>

                  <div className="flex-1 mx-auto max-w-7xl px-6 lg:px-8">
                    <h3 className={`text-2xl font-bold mb-3 ${product.color}`}>{product.title}</h3>
                    <p className="text-gray-300 leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">{product.description}</p>
                  </div>
                </div>

                {/* Features List */}
                <div className="mb-8 mx-auto max-w-7xl px-6 lg:px-8">
                  <h4 className="text-lg font-semibold text-white mb-4 mx-auto max-w-7xl px-6 lg:px-8">תכונות עיקריות:</h4>
                  <ul className="space-y-3 mx-auto max-w-7xl px-6 lg:px-8">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${product.bgColor.replace('/20', '')}`}
                        />
                        <span className="text-sm leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Specifications */}
                <div className="bg-cyber-dark/50 rounded-xl p-6 border border-current/20 mx-auto max-w-7xl px-6 lg:px-8">
                  <h4 className="text-lg font-semibold text-white mb-4 mx-auto max-w-7xl px-6 lg:px-8">מפרט טכני:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mx-auto max-w-7xl px-6 lg:px-8">
                    {Object.entries(product.specs).map(([key, value], specIndex) => (
                      <div
                        key={specIndex}
                        className="flex justify-between items-center py-2 border-b border-gray-700/30 mx-auto max-w-7xl px-6 lg:px-8"
                      >
                        <span className="text-gray-400 text-sm mx-auto max-w-7xl px-6 lg:px-8">{key}:</span>
                        <span className={`text-sm font-medium ${product.color}`}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-2 text-center mx-auto max-w-7xl px-6 lg:px-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`cyber-button border-current ${product.color} hover:bg-current hover:text-cyber-dark`}
                  >
                    לפרטים נוספים
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={controls}
          variants={{ visible: { opacity: 1, scale: 1 } }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-center mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h3 className="text-3xl font-bold mb-8 text-neon-blue mx-auto max-w-7xl px-6 lg:px-8">אינטגרציה ללא תלות בתשתית קיימת</h3>

          <div className="bg-cyber-light/10 rounded-2xl border border-neon-blue/30 p-8 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 mx-auto max-w-7xl px-6 lg:px-8">
              {[
                { icon: Wifi, label: 'חיבוריות', color: 'text-neon-green' },
                { icon: Shield, label: 'אבטחה', color: 'text-neon-blue' },
                { icon: Zap, label: 'מהירות', color: 'text-neon-purple' },
                { icon: Globe, label: 'גלובליות', color: 'text-neon-pink' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={controls}
                  variants={{ visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  className="text-center group mx-auto max-w-7xl px-6 lg:px-8"
                >
                  <div
                    className={`w-16 h-16 bg-cyber-dark/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 border border-current/30`}
                  >
                    <item.icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <div className={`text-sm font-medium ${item.color}`}>{item.label}</div>
                </motion.div>
              ))}
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">
              כל המוצרים שלנו עובדים יחד כמערכת אחת מאוחדת,
              <br />
              מספקים פתרון מלא לניטור והגנה על המוצרים שלך
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



