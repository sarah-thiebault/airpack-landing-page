'use client'

import React from 'react'
import Image from 'next/image'

interface NavigationProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur" style={{ background: 'rgba(245, 242, 236, 0.95)', borderBottom: '1px solid var(--border)' }}>
      <div className="flex justify-between items-center px-4 md:px-8 py-3 gap-4">
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer" onClick={() => onPageChange('original')}>
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-qbg1AMKCkccib9FI0mThhwHCFAWqhT.png"
            alt="AirPack Logo"
            width={100}
            height={40}
            style={{ objectFit: 'contain' }}
          />
        </div>
        
        {/* Navigation Buttons - Hidden on mobile, visible on md+ */}
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => onPageChange('original')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              currentPage === 'original'
                ? 'text-cream'
                : 'text-ink hover:text-ink border border-transparent'
            }`}
            style={currentPage === 'original' ? { background: 'var(--ink)', color: 'var(--cream)' } : {}}
          >
            Original
          </button>
          <button
            onClick={() => onPageChange('collective')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              currentPage === 'collective'
                ? 'text-cream'
                : 'text-ink hover:text-ink border border-transparent'
            }`}
            style={currentPage === 'collective' ? { background: 'var(--ink)', color: 'var(--cream)' } : {}}
          >
            Collective
          </button>
        </div>

        {/* Shop now button */}
        <button
          onClick={() => onPageChange('original')}
          className="ml-auto md:ml-0 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium border transition-all flex-shrink-0"
          style={{ border: '1px solid var(--ink)', color: 'var(--ink)', background: 'transparent' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--ink)'
            e.currentTarget.style.color = 'var(--cream)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = 'var(--ink)'
          }}
        >
          Shop now
        </button>
      </div>

      {/* Mobile Navigation - Visible on mobile only */}
      <div className="md:hidden flex gap-2 px-4 pb-3 border-t border-border">
        <button
          onClick={() => onPageChange('original')}
          className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all ${
            currentPage === 'original'
              ? 'text-cream'
              : 'text-ink border border-transparent'
          }`}
          style={currentPage === 'original' ? { background: 'var(--ink)', color: 'var(--cream)' } : {}}
        >
          Original
        </button>
        <button
          onClick={() => onPageChange('collective')}
          className={`flex-1 px-3 py-2 rounded-full text-xs font-medium transition-all ${
            currentPage === 'collective'
              ? 'text-cream'
              : 'text-ink border border-transparent'
          }`}
          style={currentPage === 'collective' ? { background: 'var(--ink)', color: 'var(--cream)' } : {}}
        >
          Collective
        </button>
      </div>
    </nav>
  )
}
