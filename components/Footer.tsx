'use client'

import { motion } from 'framer-motion'
import { Heart, Shield, Eye, Keyboard, Smartphone, Globe, Mail, Phone, Apple, Play } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'אודות', href: '#about' },
    { name: 'מוצרים', href: '#products' },
    { name: 'אפליקציה', href: '#app' },
    { name: 'צור קשר', href: '#contact' },
  ]

  const services = [
    { name: 'חיישני טמפרטורה', href: '#sensors' },
    { name: 'שערי IoT', href: '#gateways' },
    { name: 'ניטור ענן', href: '#cloud' },
    { name: 'אפליקציה', href: '#app' },
  ]

  const support = [
    { name: 'תמיכה טכנית', href: '#support' },
    { name: 'מדריכים', href: '#guides' },
    { name: 'שאלות נפוצות', href: '#faq' },
    { name: 'צור קשר', href: '#contact' },
  ]

  const accessibilityFeatures = [
    { icon: Eye, name: 'ניגודיות גבוהה', action: 'toggleContrast' },
    { icon: Keyboard, name: 'ניווט מקלדת', action: 'enableKeyboardNav' },
    { icon: Smartphone, name: 'גודל טקסט', action: 'toggleFontSize' },
    { icon: Globe, name: 'שפה', action: 'toggleLanguage' },
  ]

  return (
    <footer className="bg-cyber-darker relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid-bg opacity-5" />

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-4">
          {/* Company Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-2">
            <div className="mb-6" dir="rtl">
              <h3 className="text-3xl font-bold neon-text mb-4">Etoot</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                מגנים על המוצרים שלך בזמן אמת עם פתרונות IoT מתקדמים.
                חיישנים חכמים, התראות מיידיות, וניטור רציף 24/7.
              </p>

              <div className="flex items-center gap-4 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>info@etoot.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400 mt-2">
                <Phone className="w-5 h-5" />
                <span>+972-3-123-4567</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4">קישורים מהירים</h4>
            <ul className="space-y-2" dir="rtl">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-neon-blue transition-colors duration-300">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4">שירותים</h4>
            <ul className="space-y-2" dir="rtl">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="text-gray-400 hover:text-neon-green transition-colors duration-300">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4">תמיכה</h4>
            <ul className="space-y-2" dir="rtl">
              {support.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="text-gray-400 hover:text-neon-purple transition-colors duration-300">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Download buttons moved here */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} viewport={{ once: true }} className="mb-4">
          <div className="text-center mb-4" dir="rtl">
            <h4 className="text-xl font-bold text-white">הורידו את האפליקציה</h4>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#"
              aria-label="הורדה ל־App Store"
              className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl border-2 border-white/20 hover:border-neon-blue transition-all duration-300"
            >
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-gray-400">הורד ב־</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </a>

            <a
              href="#"
              aria-label="הורדה ל־Google Play"
              className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl border-2 border-white/20 hover:border-neon-green transition-all duration-300"
            >
              <Play className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-gray-400">הורד ב־</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Accessibility */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }} className="mb-4 p-6 bg-cyber-light/10 rounded-2xl border border-neon-blue/20">
          <h4 className="text-xl font-bold text-neon-blue mb-4 text-center">נגישות</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {accessibilityFeatures.map((feature, index) => (
              <button
                key={index}
                onClick={() => console.log(`Accessibility: ${feature.action}`)}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-cyber-dark/50 border border-current/20 hover:border-neon-blue/40 transition-all duration-300 group"
              >
                <feature.icon className="w-6 h-6 text-neon-blue group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                  {feature.name}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-2 text-center">
            <a href="/accessibility" className="text-neon-blue hover:text-white transition-colors duration-300 text-sm underline">
              הצהרת נגישות מלאה
            </a>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} viewport={{ once: true }} className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Etoot. כל הזכויות שמורות.
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="/privacy" className="text-gray-400 hover:text-neon-blue transition-colors duration-300">מדיניות פרטיות</a>
              <a href="/terms" className="text-gray-400 hover:text-neon-blue transition-colors duration-300">תנאי שימוש</a>
              <a href="/cookies" className="text-gray-400 hover:text-neon-blue transition-colors duration-300">מדיניות עוגיות</a>
            </div>
          </div>
          <div className="mt-2 text-center text-gray-500 text-xs">
            <p className="mb-2">
              נבנה עם <Heart className="inline-block w-4 h-4 text-red-500" /> בישראל
            </p>
            <p className="flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              מאובטח עם הצפנה מתקדמת
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}


