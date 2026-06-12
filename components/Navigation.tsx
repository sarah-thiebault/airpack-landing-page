'use client'

import React from 'react'

interface NavigationProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 w-full z-100 flex justify-between items-center px-12 py-3 backdrop-blur" style={{ background: 'rgba(245, 242, 236, 0.95)', borderBottom: '1px solid var(--border)' }}>
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onPageChange('original')}>
        <span className="text-base font-bold tracking-wide">Air</span>
        <span style={{ color: 'var(--red)' }} className="text-base font-bold tracking-wide">Pack</span>
      </div>
      
      <div className="flex gap-1">
        <button
          onClick={() => onPageChange('original')}
          className={`px-4 py-2 rounded-full text-sm transition-all ${
            currentPage === 'original'
              ? 'bg-ink text-cream border border-ink'
              : 'text-muted hover:border-border border border-transparent'
          }`}
          style={currentPage === 'original' ? { background: 'var(--ink)', color: 'var(--cream)' } : { color: 'var(--muted)' }}
        >
          Original
        </button>
        <button
          onClick={() => onPageChange('collective')}
          className={`px-4 py-2 rounded-full text-sm transition-all ${
            currentPage === 'collective'
              ? 'bg-ink text-cream border border-ink'
              : 'text-muted hover:border-border border border-transparent'
          }`}
          style={currentPage === 'collective' ? { background: 'var(--ink)', color: 'var(--cream)' } : { color: 'var(--muted)' }}
        >
          Collective
        </button>
      </div>

      <button
        onClick={() => onPageChange('original')}
        className="px-4 py-2 rounded-full text-sm border transition-all"
        style={{ border: '1px solid var(--ink)', color: 'var(--ink)' }}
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
    </nav>
  )
}
