import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { AccessibilityButton } from '@/components/AccessibilityButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Etoot - Protecting Your Goods in Real Time | IoT Temperature Monitoring',
  description: 'Etoot provides cutting-edge IoT-based real-time temperature monitoring solutions. Smart sensors, instant alerts, and comprehensive dashboards for protecting your valuable goods.',
  keywords: 'IoT, temperature monitoring, real-time alerts, smart sensors, Israel, Etoot, temperature sensors, IoT gateway, cloud monitoring',
  authors: [{ name: 'Etoot' }],
  creator: 'Etoot',
  publisher: 'Etoot',
  robots: 'index, follow',
  openGraph: {
    title: 'Etoot - IoT Temperature Monitoring Solutions',
    description: 'Protect your goods with real-time IoT temperature monitoring. Smart sensors, instant alerts, and comprehensive dashboards.',
    url: 'https://etoot.com',
    siteName: 'Etoot',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Etoot IoT Temperature Monitoring',
      },
    ],
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Etoot - IoT Temperature Monitoring Solutions',
    description: 'Protect your goods with real-time IoT temperature monitoring. Smart sensors, instant alerts, and comprehensive dashboards.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://etoot.com',
    languages: {
      'he': 'https://etoot.com/he',
      'en': 'https://etoot.com/en',
    },
  },
  metadataBase: new URL('https://etoot.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#00f5ff" />
        <meta name="msapplication-TileColor" content="#00f5ff" />
      </head>
      <body className={`${inter.className} scrollbar-cyber`}>
        <Providers>
          <AccessibilityButton />
          {children}
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  )
}
