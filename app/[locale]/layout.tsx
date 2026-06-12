import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import '../globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AirPack - Ultra-light Backpack',
  description: 'Foldable, water resistant, MacBook-sized backpack. Built for travel, work, gym, and day hikes.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  let messages: any = {}
  
  try {
    const en = await import('../../public/locales/en.json')
    const fr = await import('../../public/locales/fr.json')
    messages = locale === 'fr' ? fr.default : en.default
  } catch (error) {
    console.error(`[v0] Failed to load messages for locale: ${locale}`, error)
  }

  return (
    <html lang={locale} className={`${inter.variable}`}>
      <body className="font-inter antialiased">
        <NextIntlClientProvider messages={messages} locale={locale} defaultTranslationValues={{ em: (chunks) => `${chunks}` }}>
          {children}
        </NextIntlClientProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
