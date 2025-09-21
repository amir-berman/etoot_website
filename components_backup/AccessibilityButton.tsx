'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Settings, Eye, Keyboard, Smartphone, Globe, X } from 'lucide-react'
import { useState } from 'react'

export function AccessibilityButton() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [fontSize, setFontSize] = useState('normal')
  const [language, setLanguage] = useState('he')

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  const toggleContrast = () => {
    setHighContrast(!highContrast)
    if (!highContrast) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
  }

  const changeFontSize = (size: string) => {
    setFontSize(size)
    const root = document.documentElement

    // Remove existing font size classes
    root.classList.remove('text-small', 'text-normal', 'text-large', 'text-xl')

    // Add new font size class
    switch (size) {
      case 'small':
        root.classList.add('text-small')
        break
      case 'large':
        root.classList.add('text-large')
        break
      case 'xl':
        root.classList.add('text-xl')
        break
      default:
        root.classList.add('text-normal')
    }
  }

  const changeLanguage = (lang: string) => {
    setLanguage(lang)
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'he' ? 'rtl' : 'ltr'
  }

  const accessibilityFeatures = [
    {
      icon: Eye,
      name: 'ניגודיות גבוהה',
      action: toggleContrast,
      active: highContrast,
      color: 'text-neon-blue',
    },
    {
      icon: Smartphone,
      name: 'גודל טקסט',
      action: () => {}, // Handled by dropdown
      active: false,
      color: 'text-neon-green',
    },
    {
      icon: Keyboard,
      name: 'ניווט מקלדת',
      action: () => console.log('Keyboard navigation enabled'),
      active: false,
      color: 'text-neon-purple',
    },
    {
      icon: Globe,
      name: 'שפה',
      action: () => {}, // Handled by dropdown
      active: false,
      color: 'text-neon-pink',
    },
  ]

  return (
    <div className="fixed top-6 right-6 z-50 mx-auto max-w-7xl px-6 lg:px-8">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-20 right-0 w-80 bg-cyber-dark/95 backdrop-blur-md border border-neon-blue/30 rounded-2xl p-6 shadow-2xl mx-auto max-w-7xl px-6 lg:px-8"
          >
            <div className="flex items-center justify-between mb-6 mx-auto max-w-7xl px-6 lg:px-8">
              <h3 className="text-xl font-bold text-white mx-auto max-w-7xl px-6 lg:px-8">הגדרות נגישות</h3>
              <button
                onClick={toggleExpanded}
                className="text-gray-400 hover:text-white transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8"
              >
                <X className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
              </button>
            </div>

            {/* High Contrast Toggle */}
            <div className="mb-6 mx-auto max-w-7xl px-6 lg:px-8">
              <div className="flex items-center justify-between mb-3 mx-auto max-w-7xl px-6 lg:px-8">
                <span className="text-white font-medium mx-auto max-w-7xl px-6 lg:px-8">ניגודיות גבוהה</span>
                <button
                  onClick={toggleContrast}
                  className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                    highContrast ? 'bg-neon-blue' : 'bg-gray-600'
                  }`}
                >
                  <motion.div
                    className="w-5 h-5 bg-white rounded-full shadow-md mx-auto max-w-7xl px-6 lg:px-8"
                    animate={{ x: highContrast ? 24 : 2 }}
                    transition={{ duration: 0.3 }}
                  />
                </button>
              </div>
              <p className="text-gray-400 text-sm mx-auto max-w-7xl px-6 lg:px-8">
                מגדיל את הניגודיות בין טקסט ורקע לשיפור הקריאות
              </p>
            </div>

            {/* Font Size Control */}
            <div className="mb-6 mx-auto max-w-7xl px-6 lg:px-8">
              <label className="block text-white font-medium mb-3 mx-auto max-w-7xl px-6 lg:px-8">גודל טקסט</label>
              <div className="grid grid-cols-4 gap-2 mx-auto max-w-7xl px-6 lg:px-8">
                {['small', 'normal', 'large', 'xl'].map((size) => (
                  <button
                    key={size}
                    onClick={() => changeFontSize(size)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      fontSize === size
                        ? 'bg-neon-green text-cyber-dark'
                        : 'bg-cyber-light/20 text-gray-300 hover:bg-cyber-light/30'
                    }`}
                  >
                    {size === 'small' && 'קטן'}
                    {size === 'normal' && 'רגיל'}
                    {size === 'large' && 'גדול'}
                    {size === 'xl' && 'ענק'}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Control */}
            <div className="mb-6 mx-auto max-w-7xl px-6 lg:px-8">
              <label className="block text-white font-medium mb-3 mx-auto max-w-7xl px-6 lg:px-8">שפה</label>
              <div className="grid grid-cols-2 gap-2 mx-auto max-w-7xl px-6 lg:px-8">
                {[
                  { code: 'he', name: 'עברית', flag: '🇮🇱' },
                  { code: 'en', name: 'English', flag: '🇺🇸' },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                      language === lang.code
                        ? 'bg-neon-blue text-cyber-dark'
                        : 'bg-cyber-light/20 text-gray-300 hover:bg-cyber-light/30'
                    }`}
                  >
                    <span className="text-lg mx-auto max-w-7xl px-6 lg:px-8">{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3 mx-auto max-w-7xl px-6 lg:px-8">
              <h4 className="text-white font-medium mb-3 mx-auto max-w-7xl px-6 lg:px-8">פעולות מהירות</h4>
              {accessibilityFeatures.map((feature, index) => (
                <button
                  key={index}
                  onClick={feature.action}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                    feature.active
                      ? 'bg-current/20 border border-current'
                      : 'bg-cyber-light/10 border border-transparent hover:border-current/30'
                  }`}
                >
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  <span className="text-gray-300 mx-auto max-w-7xl px-6 lg:px-8">{feature.name}</span>
                </button>
              ))}
            </div>

            {/* Accessibility Statement Link */}
            <div className="mt-6 pt-4 border-t border-gray-700 text-center mx-auto max-w-7xl px-6 lg:px-8">
              <a
                href="/accessibility"
                className="text-neon-blue hover:text-white transition-colors duration-300 text-sm underline mx-auto max-w-7xl px-6 lg:px-8"
              >
                הצהרת נגישות מלאה
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Accessibility Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleExpanded}
        className="w-14 h-14 bg-cyber-dark/80 backdrop-blur-md rounded-full shadow-2xl border-2 border-neon-blue/30 hover:border-neon-blue/50 transition-all duration-300 flex items-center justify-center group mx-auto max-w-7xl px-6 lg:px-8"
        aria-label="הגדרות נגישות"
      >
        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <Settings className="w-6 h-6 text-neon-blue group-hover:text-white transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8" />
        </motion.div>
      </motion.button>

      {/* Pulse Ring Effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 w-14 h-14 bg-neon-blue rounded-full -z-10 mx-auto max-w-7xl px-6 lg:px-8"
      />
    </div>
  )
}
