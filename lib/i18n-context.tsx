'use client'

import React, { createContext, useContext } from 'react'

interface I18nContextType {
  t: (key: string, defaultValue?: string) => string
  locale: string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({
  children,
  messages,
  locale,
}: {
  children: React.ReactNode
  messages: Record<string, any>
  locale: string
}) {
  const t = (key: string, defaultValue: string = key) => {
    const keys = key.split('.')
    let value: any = messages

    for (const k of keys) {
      value = value?.[k]
    }

    return typeof value === 'string' ? value : defaultValue
  }

  return (
    <I18nContext.Provider value={{ t, locale }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslations() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useTranslations must be used within I18nProvider')
  }
  return context.t
}

export function useLocale() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useLocale must be used within I18nProvider')
  }
  return context.locale
}
