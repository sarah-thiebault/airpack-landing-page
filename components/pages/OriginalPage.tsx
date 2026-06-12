'use client'

import Image from 'next/image'
import { useTranslations } from '@/lib/i18n-context'

export default function OriginalPage() {
  const t = useTranslations()

  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="section-tag text-muted text-xs md:text-sm mb-4">AirPack Original · {t('hero.tagline')}</p>
            <h1 className="text-3xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-ink">
              <em className="font-medium not-italic">Ultra-light</em><br />
              backpack.
            </h1>
            <p className="text-lg md:text-xl font-italic text-ink tracking-wide mb-6 border-l-2 border-border pl-3 inline-block">
              {t('hero.tagline')}
            </p>
            <p className="text-base md:text-lg text-ink leading-relaxed mb-8 max-w-md">
              {t('hero.description')}
            </p>
            <div className="flex gap-3 flex-wrap justify-center md:justify-start">
              <button className="btn-primary text-sm md:text-base">{t('hero.cta')}</button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 md:order-2 w-full rounded-lg overflow-hidden border border-border">
            <div className="relative w-full" style={{ paddingBottom: '60%' }}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-12%20at%2010.45.47.png-JuzaanZ1urbwigEvEKQwvF8cmPNDWU.jpeg"
                alt="AirPack Backpack in mountain landscape with multiple colors"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* USE CASES */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto">
        <p className="section-tag text-muted text-xs md:text-sm mb-8">{t('useCases.title')}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {[
            { key: 'travel', icon: '✈️' },
            { key: 'work', icon: '💼' },
            { key: 'gym', icon: '🏋️' },
            { key: 'hike', icon: '🥾' }
          ].map((item, idx) => (
            <div
              key={item.key}
              className="bg-cream p-6 md:p-8 grid grid-cols-[auto_1fr] gap-4 items-start hover:bg-warm transition-colors cursor-pointer text-ink"
            >
              <span className="text-xs text-muted tracking-wider font-semibold pt-1 text-black">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-ink">{t(`useCases.${item.key}`)}</h3>
                <p className="text-sm md:text-base text-ink leading-relaxed mb-3">
                  {t(`useCases.${item.key}Desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* FEATURES */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto">
        <p className="section-tag text-muted text-xs md:text-sm mb-8">{t('features.title')}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {[
            { icon: '💧', key: 'waterResistant' },
            { icon: '🎒', key: 'compactFoldable' },
            { icon: '📐', key: 'capacity' },
            { icon: '💻', key: 'macbookSized' }
          ].map((feature) => (
            <div
              key={feature.key}
              className="bg-cream p-6 md:p-8 flex flex-col gap-4 hover:bg-warm transition-colors cursor-pointer"
            >
              <span className="text-2xl">{feature.icon}</span>
              <h3 className="text-lg md:text-xl font-semibold text-ink">{t(`features.${feature.key}`)}</h3>
              <p className="text-sm md:text-base text-ink leading-relaxed">{t(`features.${feature.key}Desc`)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* ORIGIN */}
      <div className="bg-warm px-4 py-12 md:px-20 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-4 text-ink">{t('origin.title')}</h2>
            <p className="text-base md:text-lg text-ink leading-relaxed mb-6">
              {t('origin.description')}
            </p>
            <div className="flex flex-wrap gap-3">
              {[t('origin.fairTrade'), t('origin.ecoFriendly'), t('origin.smallBatch')].map((badge) => (
                <div
                  key={badge}
                  className="text-xs md:text-sm px-4 py-2 border border-border rounded-full text-ink font-semibold bg-white/40"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
          <div className="w-full h-80 rounded-lg overflow-hidden border border-border bg-cream">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-06-12%20at%2010.45.47.png-JuzaanZ1urbwigEvEKQwvF8cmPNDWU.jpeg"
              alt="Handmade in Nepal - AirPack production"
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FINAL CTA */}
      <div className="px-4 py-12 md:py-20 text-center max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-ink">
          Ready to <em className="font-medium not-italic">travel light</em>?
        </h2>
        <p className="text-base md:text-lg font-italic text-ink tracking-wide mb-8">
          Join thousands of travelers who&apos;ve made AirPack their go-to backpack.
        </p>
        <div className="flex gap-3 justify-center flex-wrap md:flex-row">
          <button className="btn-primary text-sm md:text-base">{t('hero.cta')}</button>
          <button className="btn-outline text-sm md:text-base">{t('hero.secondary')}</button>
        </div>
      </div>
    </div>
  )
}
