export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <div style={{ fontSize: '0.9rem', fontWeight: '700', letterSpacing: '0.04em' }}>
          Air<span style={{ color: 'var(--red)' }}>Pack</span>
        </div>
        <p style={{ fontSize: '0.72rem', fontStyle: 'italic', color: 'var(--muted)', marginTop: '0.2rem' }}>Travel light, go anywhere.</p>
      </div>
      <div style={{ display: 'flex', gap: '1.75rem', fontSize: '0.78rem', color: 'var(--muted)' }}>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          Instagram
        </a>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          Contact
        </a>
        <a href="https://instagram.com/airpackbags" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--ink)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'}>
          About
        </a>
      </div>
      <p style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>© 2025 AirPack. All rights reserved.</p>
    </footer>
  )
}
