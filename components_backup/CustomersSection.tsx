'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

export default function CustomersSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const controls = useAnimation()
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: 'דוד כהן',
      company: 'מנכ"ל, חברת מזון ישראל',
      content:
        'Etoot שינתה את הדרך שבה אנחנו מנהלים את המחסנים שלנו. התראות בזמן אמת חוסכות לנו אלפי שקלים בחודש.',
      rating: 5,
      language: 'he',
    },
    {
      name: 'Sarah Johnson',
      company: 'Operations Manager, Global Pharma',
      content:
        'The real-time monitoring system from Etoot has revolutionized our cold chain logistics. We can now track every shipment with precision.',
      rating: 5,
      language: 'en',
    },
    {
      name: 'אחמד אל-סעדי',
      company: 'מנהל לוגיסטיקה, רשת סופרמרקטים',
      content:
        'המערכת של Etoot עובדת בצורה מושלמת. אנחנו מקבלים התראות מיידיות על כל בעיה בטמפרטורה.',
      rating: 5,
      language: 'he',
    },
    {
      name: 'Michael Chen',
      company: 'CTO, Tech Startup',
      content:
        "Etoot's IoT solution is exactly what we needed. The app is intuitive and the data accuracy is impressive.",
      rating: 5,
      language: 'en',
    },
    {
      name: 'רחל לוי',
      company: 'מנהלת איכות, חברת תרופות',
      content: 'הדיוק של החיישנים והמהירות של ההתראות עזרו לנו לעמוד בתקנים הבינלאומיים.',
      rating: 5,
      language: 'he',
    },
  ]

  const clients = [
    { name: 'חברת מזון ישראל', logo: '🍽️', industry: 'מזון' },
    { name: 'Global Pharma', logo: '💊', industry: 'תרופות' },
    { name: 'רשת סופרמרקטים', logo: '🛒', industry: 'קמעונאות' },
    { name: 'Tech Startup', logo: '🚀', industry: 'טכנולוגיה' },
    { name: 'חברת תרופות', logo: '🏥', industry: 'בריאות' },
    { name: 'Logistics Corp', logo: '📦', industry: 'לוגיסטיקה' },
    { name: 'Food Chain Ltd', logo: '🍕', industry: 'מזון מהיר' },
    { name: 'Cold Storage Inc', logo: '❄️', industry: 'אחסון קר' },
  ]

  useEffect(() => {
    if (inView) {
      controls.start('visible')
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [inView, controls, testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-gradient-to-b from-cyber-dark to-cyber-light relative overflow-hidden py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
      {/* Background Elements */}
      <div className="absolute inset-0 cyber-grid-bg opacity-10 mx-auto max-w-7xl px-6 lg:px-8" />

      <div className="container mx-auto relative z-10 max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1 }}
          className="text-center mb-4 mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 mx-auto max-w-7xl px-6 lg:px-8">
            <span className="neon-text mx-auto max-w-7xl px-6 lg:px-8">הלקוחות שלנו</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mx-auto leading-relaxed max-w-7xl px-6 lg:px-8">
            חברות מובילות בישראל ובעולם בוחרות ב-Etoot לפתרונות IoT מתקדמים
          </p>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-4 mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h3 className="text-2xl font-bold text-center mb-4 text-neon-blue mx-auto max-w-7xl px-6 lg:px-8">
            חברות שסומכות עלינו
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mx-auto max-w-7xl px-6 lg:px-8">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={controls}
                variants={{ visible: { opacity: 1, scale: 1 } }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="text-center group mx-auto max-w-7xl px-6 lg:px-8"
              >
                <div className="holographic-card p-6 hover:scale-110 transition-transform duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                    {client.logo}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 mx-auto max-w-7xl px-6 lg:px-8">{client.name}</h4>
                  <p className="text-sm text-neon-blue mx-auto max-w-7xl px-6 lg:px-8">{client.industry}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <h3 className="text-2xl font-bold text-center mb-4 text-neon-purple mx-auto max-w-7xl px-6 lg:px-8">
            מה הלקוחות אומרים
          </h3>

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="holographic-card p-12 text-center relative mx-auto max-w-7xl px-6 lg:px-8"
            >
              <div className="absolute top-6 left-6 text-neon-blue/30 mx-auto max-w-7xl px-6 lg:px-8">
                <Quote className="w-12 h-12 mx-auto max-w-7xl px-6 lg:px-8" />
              </div>

              <div className="flex justify-center gap-1 mb-6 mx-auto max-w-7xl px-6 lg:px-8">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, index) => (
                  <Star key={index} className="w-6 h-6 fill-neon-yellow text-neon-yellow mx-auto max-w-7xl px-6 lg:px-8" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-gray-200 mb-4 leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              <div className="text-center mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-lg font-bold text-white mb-1 mx-auto max-w-7xl px-6 lg:px-8">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-neon-blue mx-auto max-w-7xl px-6 lg:px-8">{testimonials[currentTestimonial].company}</div>
              </div>
            </motion.div>

            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-cyber-dark/80 rounded-full border border-neon-blue/30 text-neon-blue hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300 flex items-center justify-center mx-auto max-w-7xl px-6 lg:px-8"
            >
              <ChevronLeft className="w-6 h-6 mx-auto max-w-7xl px-6 lg:px-8" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-cyבר-dark/80 rounded-full border border-neon-blue/30 text-neon-blue hover:bg-neon-blue hover:text-cyבר-dark transition-all duration-300 flex items-center justify-center mx-auto max-w-7xl px-6 lg:px-8"
            >
              <ChevronRight className="w-6 h-6 mx-auto max-w-7xl px-6 lg:px-8" />
            </button>

            <div className="flex justify-center gap-2 mt-2 mx-auto max-w-7xl px-6 lg:px-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-neon-blue scale-125'
                      : 'bg-gray-600 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-2 grid grid-cols-1 md:grid-cols-4 gap-8 mx-auto max-w-7xl px-6 lg:px-8"
        >
          {[
            { number: '500+', label: 'לקוחות מרוצים', color: 'text-neon-green' },
            { number: '99.9%', label: 'זמינות מערכת', color: 'text-neon-blue' },
            { number: '24/7', label: 'תמיכה טכנית', color: 'text-neon-purple' },
            { number: '50+', label: 'מדינות', color: 'text-neon-pink' },
          ].map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={controls}
              variants={{ visible: { opacity: 1, scale: 1 } }}
              transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              className="text-center mx-auto max-w-7xl px-6 lg:px-8"
            >
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${metric.color}`}>
                {metric.number}
              </div>
              <div className="text-gray-300 text-lg mx-auto max-w-7xl px-6 lg:px-8">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}


