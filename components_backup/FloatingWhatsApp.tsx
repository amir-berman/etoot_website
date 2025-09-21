'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { useState } from 'react'

export function FloatingWhatsApp() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleWhatsAppClick = () => {
    const phoneNumber = '97231234567' // Replace with actual phone number
    const message = encodeURIComponent('שלום! אני מעוניין במידע נוסף על פתרונות IoT של Etoot')
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 mx-auto max-w-7xl px-6 lg:px-8">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-20 left-0 w-80 bg-cyber-dark/95 backdrop-blur-md border border-neon-green/30 rounded-2xl p-6 shadow-2xl mx-auto max-w-7xl px-6 lg:px-8"
          >
            <div className="flex items-center justify-between mb-4 mx-auto max-w-7xl px-6 lg:px-8">
              <h3 className="text-lg font-bold text-white mx-auto max-w-7xl px-6 lg:px-8">צור קשר ב-WhatsApp</h3>
              <button
                onClick={toggleExpanded}
                className="text-gray-400 hover:text-white transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
              >
                <X className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
              </button>
            </div>

            <p className="text-gray-300 text-sm mb-6 leading-relaxed mx-auto max-w-7xl px-6 lg:px-8">
              קבל תשובות מהירות לשאלות שלך על פתרונות IoT שלנו. הצוות שלנו זמין 24/7 לעזור לך.
            </p>

            <div className="space-y-3 mb-6 mx-auto max-w-7xl px-6 lg:px-8">
              <div className="flex items-center gap-3 text-sm text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="w-2 h-2 bg-neon-green rounded-full mx-auto max-w-7xl px-6 lg:px-8"></div>
                <span>תמיכה טכנית מיידית</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="w-2 h-2 bg-neon-green rounded-full mx-auto max-w-7xl px-6 lg:px-8"></div>
                <span>הצעת מחיר מהירה</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="w-2 h-2 bg-neon-green rounded-full mx-auto max-w-7xl px-6 lg:px-8"></div>
                <span>הדגמה חיה של המערכת</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWhatsAppClick}
              className="w-full bg-neon-green text-cyber-dark font-bold py-3 rounded-xl hover:bg-neon-green/90 transition-colors duration-300 flex items-center justify-center gap-2 mx-auto max-w-7xl px-6 lg:px-8"
            >
              <MessageCircle className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
              פתח צ'אט ב-WhatsApp
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleExpanded}
        className="w-16 h-16 bg-neon-green rounded-full shadow-2xl border-2 border-white/20 hover:border-neon-green/50 transition-all duration-300 flex items-center justify-center group mx-auto max-w-7xl px-6 lg:px-8"
      >
        <motion.div animate={{ rotate: isExpanded ? 45 : 0 }} transition={{ duration: 0.3 }}>
          {isExpanded ? (
            <X className="w-8 h-8 text-cyber-dark mx-auto max-w-7xl px-6 lg:px-8" />
          ) : (
            <MessageCircle className="w-8 h-8 text-cyber-dark mx-auto max-w-7xl px-6 lg:px-8" />
          )}
        </motion.div>
      </motion.button>

      {/* Pulse Ring Effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-16 h-16 bg-neon-green rounded-full -z-10 mx-auto max-w-7xl px-6 lg:px-8"
      />
    </div>
  )
}


