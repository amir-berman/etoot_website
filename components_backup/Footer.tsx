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
    <footer className="bg-cyber-darker relative overflow-hidden mx-auto max-w-7xl px-6 lg:px-8">
      <div className="absolute inset-0 cyber-grid-bg opacity-5 mx-auto max-w-7xl px-6 lg:px-8" />

      <div className="container mx-auto py-16 relative z-10 max-w-7xl px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-4 mx-auto max-w-7xl px-6 lg:px-8">
          {/* Company Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="lg:col-span-2 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-6 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
              <h3 className="text-3xl font-bold neon-text mb-4 mx-auto max-w-7xl px-6 lg:px-8">Etoot</h3>
              <p className="text-gray-400 leading-relaxed mb-6 mx-auto max-w-7xl px-6 lg:px-8">
                מגנים על המוצרים שלך בזמן אמת עם פתרונות IoT מתקדמים.
                חיישנים חכמים, התראות מיידיות, וניטור רציף 24/7.
              </p>

              <div className="flex items-center gap-4 text-gray-400 mx-auto max-w-7xl px-6 lg:px-8">
                <Mail className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
                <span>info@etoot.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400 mt-2 mx-auto max-w-7xl px-6 lg:px-8">
                <Phone className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
                <span>+972-3-123-4567</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4 mx-auto max-w-7xl px-6 lg:px-8">קישורים מהירים</h4>
            <ul className="space-y-2 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-neon-blue transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4 mx-auto max-w-7xl px-6 lg:px-8">שירותים</h4>
            <ul className="space-y-2 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="text-gray-400 hover:text-neon-green transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}>
            <h4 className="text-lg font-bold text-white mb-4 mx-auto max-w-7xl px-6 lg:px-8">תמיכה</h4>
            <ul className="space-y-2 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
              {support.map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="text-gray-400 hover:text-neon-purple transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Download buttons moved here */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} viewport={{ once: true }} className="mb-4 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-4 mx-auto max-w-7xl px-6 lg:px-8" dir="rtl">
            <h4 className="text-xl font-bold text-white mx-auto max-w-7xl px-6 lg:px-8">הורידו את האפליקציה</h4>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mx-auto max-w-7xl px-6 lg:px-8">
            <a
              href="#"
              aria-label="הורדה ל־App Store"
              className="flex items-center gap-3 bg-black text-white py-4 rounded-2xl border-2 border-white/20 hover:border-neon-blue transition-all duration-300 mx-auto max-w-7xl px-6 lg:px-8"
            >
              <Apple className="w-6 h-6 mx-auto max-w-7xl px-6 lg:px-8" />
              <div className="text-right mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-xs text-gray-400 mx-auto max-w-7xl px-6 lg:px-8">הורד ב־</div>
                <div className="text-lg font-bold mx-auto max-w-7xl px-6 lg:px-8">App Store</div>
              </div>
            </a>

            <a
              href="#"
              aria-label="הורדה ל־Google Play"
              className="flex items-center gap-3 bg-black text-white py-4 rounded-2xl border-2 border-white/20 hover:border-neon-green transition-all duration-300 mx-auto max-w-7xl px-6 lg:px-8"
            >
              <Play className="w-6 h-6 mx-auto max-w-7xl px-6 lg:px-8" />
              <div className="text-right mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-xs text-gray-400 mx-auto max-w-7xl px-6 lg:px-8">הורד ב־</div>
                <div className="text-lg font-bold mx-auto max-w-7xl px-6 lg:px-8">Google Play</div>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Accessibility */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }} className="mb-4 p-6 bg-cyber-light/10 rounded-2xl border border-neon-blue/20 mx-auto max-w-7xl px-6 lg:px-8">
          <h4 className="text-xl font-bold text-neon-blue mb-4 text-center mx-auto max-w-7xl px-6 lg:px-8">נגישות</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto max-w-7xl px-6 lg:px-8">
            {accessibilityFeatures.map((feature, index) => (
              <button
                key={index}
                onClick={() => console.log(`Accessibility: ${feature.action}`)}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-cyber-dark/50 border border-current/20 hover:border-neon-blue/40 transition-all duration-300 group mx-auto max-w-7xl px-6 lg:px-8"
              >
                <feature.icon className="w-6 h-6 text-neon-blue group-hover:scale-110 transition-transform duration-300 mx-auto max-w-7xl px-6 lg:px-8" />
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">
                  {feature.name}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-2 text-center mx-auto max-w-7xl px-6 lg:px-8">
            <a href="/accessibility" className="text-neon-blue hover:text-white transition-colors duration-300 text-sm underline mx-auto max-w-7xl px-6 lg:px-8">
              הצהרת נגישות מלאה
            </a>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} viewport={{ once: true }} className="pt-8 border-t border-gray-800 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-gray-400 text-sm text-center md:text-right mx-auto max-w-7xl px-6 lg:px-8">
              © {currentYear} Etoot. כל הזכויות שמורות.
            </div>
            <div className="flex items-center gap-6 text-sm mx-auto max-w-7xl px-6 lg:px-8">
              <a href="/privacy" className="text-gray-400 hover:text-neon-blue transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">מדיניות פרטיות</a>
              <a href="/terms" className="text-gray-400 hover:text-neon-blue transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">תנאי שימוש</a>
              <a href="/cookies" className="text-gray-400 hover:text-neon-blue transition-colors duration-300 mx-auto max-w-7xl px-6 lg:px-8">מדיניות עוגיות</a>
            </div>
          </div>
          <div className="mt-2 text-center text-gray-500 text-xs mx-auto max-w-7xl px-6 lg:px-8">
            <p className="mb-2 mx-auto max-w-7xl px-6 lg:px-8">
              נבנה עם <Heart className="inline-block w-4 h-4 text-red-500 mx-auto max-w-7xl px-6 lg:px-8" /> בישראל
            </p>
            <p className="flex items-center justify-center gap-2 mx-auto max-w-7xl px-6 lg:px-8">
              <Shield className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
              מאובטח עם הצפנה מתקדמת
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}


