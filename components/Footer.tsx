'use client'

import Image from 'next/image'
import { useTranslations } from '@/lib/i18n-context'

export default function Footer() {
  const t = useTranslations()

  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 1rem md:3rem', display: 'flex', flexDirection: 'column', mdFlexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', mdGap: '0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-qbg1AMKCkccib9FI0mThhwHCFAWqhT.png"
          alt="AirPack"
          width={60}
          height={24}
          style={{ objectFit: 'contain' }}
        />
        <p style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', fontStyle: 'italic', color: 'var(--muted)', margin: '0' }}>Travel light, go anywhere.</p>
      </div>
      <div style={{ display: 'flex', gap: 'clamp(1rem, 3vw, 1.75rem)', fontSize: 'clamp(0.7rem, 1.6vw, 0.8rem)', color: 'var(--muted)' }}>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          {t('footer.about')}
        </a>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          {t('footer.contact')}
        </a>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          {t('footer.privacy')}
        </a>
      </div>
      <p style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', color: 'var(--muted)', margin: '0', textAlign: 'center', mdTextAlign: 'right' }}>{t('footer.copyright')}</p>
    </footer>
  )
}
