'use client'

import { useState } from 'react'
import { Menu, X, MessageCircle, Globe } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'אודות' },
  { href: '#products', label: 'מוצרים' },
  { href: '#app', label: 'אפליקציה' },
  { href: '#ecosystem', label: 'מערכת IoT' },
  { href: '#customers', label: 'לקוחות' },
  { href: '#contact', label: 'צור קשר' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const languageHref = '#'
  const whatsappHref =
    'https://wa.me/97231234567?text=%D7%94%D7%99%D7%99%2C%20%D7%9E%D7%A2%D7%95%D7%A0%D7%99%D7%99%D7%9F%20%D7%91%E2%80%8FEtoot'

  return (
    <header dir="rtl" className="fixed top-0 left-0 right-0 z-50 bg-transparent mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto h-16 flex items-center justify-end max-w-7xl px-6 lg:px-8">
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 mx-auto max-w-7xl px-6 lg:px-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-gray-300 hover:text-white transition-colors mx-auto max-w-7xl px-6 lg:px-8"
            >
              {l.label}
            </a>
          ))}

          <a
            href={languageHref}
            className="inline-flex items-center gap-2 py-1.5 rounded-lg text-gray-200 hover:text-white transition-colors mx-auto max-w-7xl px-6 lg:px-8"
            aria-label="Change language"
            title="Change language"
          >
            <Globe className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
            EN
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2 rounded-xl bg-[#25D366] text-black font-semibold hover:opacity-90 transition mx-auto max-w-7xl px-6 lg:px-8"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />
            וואטסאפ
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-200 mx-auto max-w-7xl px-6 lg:px-8"
          onClick={() => setOpen((v) => !v)}
          aria-label="פתח תפריט"
        >
          {open ? <X className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" /> : <Menu className="w-5 h-5 mx-auto max-w-7xl px-6 lg:px-8" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-cyber-darker/95 backdrop-blur border-t border-white/10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="py-3 flex flex-col gap-4 mx-auto max-w-7xl px-6 lg:px-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-200 py-1 mx-auto max-w-7xl px-6 lg:px-8"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}

            <div className="flex gap-3 pt-2 mx-auto max-w-7xl px-6 lg:px-8">
              <a
                href={languageHref}
                className="inline-flex items-center gap-2 py-1.5 rounded-lg text-gray-200 mx-auto max-w-7xl px-6 lg:px-8"
                onClick={() => setOpen(false)}
              >
                <Globe className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                EN
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1.5 rounded-lg bg-[#25D366] text-black font-semibold mx-auto max-w-7xl px-6 lg:px-8"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="w-4 h-4 mx-auto max-w-7xl px-6 lg:px-8" />
                וואטסאפ
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
