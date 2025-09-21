'use client'

import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface ContactFormData {
  name: string
  email: string
  company: string
  phone: string
  message: string
  subject: string
}

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  const controls = useAnimation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>()

  useEffect(() => {
    if (inView) controls.start('visible')
  }, [inView, controls])

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      await new Promise((r) => setTimeout(r, 2000))
      console.log('Contact form data:', data)
      setIsSubmitted(true)
      reset()
      toast.success('ההודעה נשלחה בהצלחה! נחזור אליך בקרוב.')
    } catch (error) {
      toast.error('אירעה שגיאה בשליחת ההודעה. נסה שוב מאוחר יותר.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'אימייל',
      value: 'info@etoot.com',
      link: 'mailto:info@etoot.com',
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/20',
    },
    {
      icon: Phone,
      title: 'טלפון',
      value: '+972-3-123-4567',
      link: 'tel:+972-3-123-4567',
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/20',
    },
    {
      icon: MapPin,
      title: 'כתובת',
      value: 'תל אביב, ישראל',
      link: '#',
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/20',
    },
  ]

  if (isSubmitted) {
    return (
      <section className="bg-gradient-to-b from-cyber-light to-cyber-dark relative overflow-hidden py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
        <div className="container mx-auto text-center max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-7xl px-6 lg:px-8"
          >
            <div className="w-24 h-24 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-4 max-w-7xl px-6 lg:px-8">
              <CheckCircle className="w-12 h-12 text-neon-green mx-auto max-w-7xl px-6 lg:px-8" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-neון-green mx-auto max-w-7xl px-6 lg:px-8">תודה לך!</h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-4 leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">
              ההודעה שלך נשלחה בהצלחה. נציג שלנו יצור איתך קשר תוך 24 שעות.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSubmitted(false)}
              className="cyber-button text-lg py-5 mx-auto max-w-7xl px-6 lg:px-8"
            >
              שלח הודעה נוספת
            </motion.button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-gradient-to-b from-cyber-light to-cyber-dark relative overflow-hidden py-24 sm:py-32 mt-0 mb-0 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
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
            <span className="neon-text mx-auto max-w-7xl px-6 lg:px-8">צור קשר</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mx-auto leading-relaxed max-w-7xl px-6 lg:px-8">
            מוכנים להתחיל? צור איתנו קשר וקבל פתרון IoT מתקדם למוצרים שלך
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mx-auto max-w-7xl px-6 lg:px-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold mb-4 text-neon-blue mx-auto max-w-7xl px-6 lg:px-8">שלח לנו הודעה</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mx-auto max-w-7xl px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-auto max-w-7xl px-6 lg:px-8">
                <div>
                  <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">שם מלא *</label>
                  <input
                    {...register('name', { required: 'שם הוא שדה חובה' })}
                    type="text"
                    className="w-full py-3 bg-cyber-dark/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
                    placeholder="הכנס את שמך המלא"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1 flex items-center gap-1 mx-auto max-w-7xl px-6 lg:px-8">
                      <AlertCircle className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">אימייל *</label>
                  <input
                    {...register('email', {
                      required: 'אימייל הוא שדה חובה',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'כתובת אימייל לא תקינה',
                      },
                    })}
                    type="email"
                    className="w-full py-3 bg-cyber-dark/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
                    placeholder="הכנס את כתובת האימייל שלך"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1 flex items-center gap-1 mx-auto max-w-7xl px-6 lg:px-8">
                      <AlertCircle className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-auto max-w-7xl px-6 lg:px-8">
                <div>
                  <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">חברה</label>
                  <input
                    {...register('company')}
                    type="text"
                    className="w-full py-3 bg-cyber-dark/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
                    placeholder="שם החברה שלך"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">טלפון</label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full py-3 bg-cyber-dark/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
                    placeholder="מספר הטלפון שלך"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">נושא *</label>
                <select
                  {...register('subject', { required: 'נושא הוא שדה חובה' })}
                  className="w-full py-3 bg-cyבר-dark/50 border border-neon-blue/30 rounded-lg text-white focus:border-neon-blue focus:outline-none transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
                >
                  <option value="">בחר נושא</option>
                  <option value="sales">מכירות ומידע</option>
                  <option value="support">תמיכה טכנית</option>
                  <option value="partnership">שותפות עסקית</option>
                  <option value="demo">בקשת הדגמה</option>
                  <option value="other">אחר</option>
                </select>
                {errors.subject && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1 mx-auto max-w-7xl px-6 lg:px-8">
                    <AlertCircle className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-white font-medium mb-2 mx-auto max-w-7xl px-6 lg:px-8">הודעה *</label>
                <textarea
                  {...register('message', { required: 'הודעה היא שדה חובה' })}
                  rows={5}
                  className="w-full py-3 bg-cyבר-dark/50 border border-neon-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-colors duration-300 resize-none mx-auto max-w-7xl px-6 lg:px-8"
                  placeholder="תאר את הצרכים שלך ומה שאתה מחפש..."
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1 mx-auto max-w-7xl px-6 lg:px-8">
                    <AlertCircle className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full cyber-button text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed mx-auto max-w-7xl px-6 lg:px-8"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2 mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mx-auto max-w-7xl px-6 lg:px-8" />
                    שולח...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 mx-auto max-w-7xl px-6 lg:px-8">
                    <Send className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
                    שלח הודעה
                  </div>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={controls}
            variants={{ visible: { opacity: 1, x: 0 } }}
            transition={{ duration: 1, delay: 0.6 }}
            className="space-y-8 mx-auto max-w-7xl px-6 lg:px-8"
          >
            <div>
              <h3 className="text-3xl font-bold mb-4 text-neon-purple mx-auto max-w-7xl px-6 lg:px-8">פרטי קשר</h3>

              <div className="space-y-6 mx-auto max-w-7xl px-6 lg:px-8">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    initial={{ opacity: 0, y: 20 }}
                    animate={controls}
                    variants={{ visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-cyבר-light/10 border border-current/20 hover:border-current/40 transition-all duration-300 group mx-auto max-w-7xl px-6 lg:px-8"
                  >
                    <div
                      className={`w-12 h-12 ${info.bgColor} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <info.icon className={`w-6 h-6 ${info.color}`} />
                    </div>

                    <div>
                      <div className="text-white font-medium mb-1 mx-auto max-w-7xl px-6 lg:px-8">{info.title}</div>
                      <div
                        className={`${info.color} group-hover:text-white transition-colors duration-300`}
                      >
                        {info.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              variants={{ visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="holographic-card p-6 mx-auto max-w-7xl px-6 lg:px-8"
            >
              <h4 className="text-xl font-bold text-neon-yellow mb-4 mx-auto max-w-7xl px-6 lg:px-8">שעות פעילות</h4>

              <div className="space-y-2 text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex justify-between mx-auto max-w-7xl px-6 lg:px-8">
                  <span>ראשון - חמישי:</span>
                  <span>09:00 - 18:00</span>
                </div>
                <div className="flex justify-between mx-auto max-w-7xl px-6 lg:px-8">
                  <span>שישי:</span>
                  <span>09:00 - 14:00</span>
                </div>
                <div className="flex justify-between mx-auto max-w-7xl px-6 lg:px-8">
                  <span>שבת:</span>
                  <span>סגור</span>
                </div>
              </div>

              <div className="mt-2 p-3 bg-neon-yellow/10 rounded-lg border border-neon-yellow/30 mx-auto max-w-7xl px-6 lg:px-8">
                <p className="text-sm text-neon-yellow mx-auto max-w-7xl px-6 lg:px-8">
                  <strong>תמיכה טכנית 24/7</strong> זמינה לכל הלקוחות שלנו
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


