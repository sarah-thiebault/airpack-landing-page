export default function OriginalPage() {
  return (
    <div style={{ paddingTop: '4rem' }}>
      {/* HERO */}
      <div style={{ padding: '5rem 3rem 4rem', maxWidth: '1060px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <p className="section-tag">AirPack Original · Handmade in Nepal</p>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: '300', lineHeight: '1.15', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>
            <em style={{ fontStyle: 'normal', fontWeight: '500' }}>Ultra-light</em><br />
            backpack.
          </h1>
          <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--muted)', letterSpacing: '0.03em', marginBottom: '1.5rem', borderLeft: '2px solid var(--border)', paddingLeft: '0.85rem' }}>
            Travel Light, Go Anywhere.
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: '1.75', marginBottom: '2rem', maxWidth: '380px' }}>
            Foldable, water resistant, and MacBook-sized. Built for travel, work, gym, and day hikes.
          </p>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button className="btn-primary">Shop AirPack Original</button>
            <button className="btn-outline">See the colors</button>
          </div>
        </div>
        <div style={{ background: 'var(--warm)', borderRadius: '1.25rem', height: '380px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.25rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem', paddingLeft: '1.5rem', width: '100%' }}>
            <p style={{ fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.08em' }}>AirPack Original · 12L</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#7A8C5E', border: '1px solid var(--border)' }}></div>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#C8201A', border: '1px solid var(--border)' }}></div>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#1E2D4A', border: '1px solid var(--border)' }}></div>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#1A1815', border: '1px solid var(--border)' }}></div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', position: 'absolute', right: '1.25rem', top: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.55rem 0.85rem', borderRadius: '0.5rem', width: '148px', background: '#1E2D4A' }}>
              <span style={{ fontSize: '0.9rem' }}>💧</span>
              <div><div style={{ fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Feature</div><div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#fff', lineHeight: '1.2', marginTop: '0.15rem' }}>Water Resistant</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.55rem 0.85rem', borderRadius: '0.5rem', width: '148px', background: '#C8201A' }}>
              <span style={{ fontSize: '0.9rem' }}>🎒</span>
              <div><div style={{ fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Feature</div><div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#fff', lineHeight: '1.2', marginTop: '0.15rem' }}>Compact Foldable</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.55rem 0.85rem', borderRadius: '0.5rem', width: '148px', background: '#7A8C5E' }}>
              <span style={{ fontSize: '0.9rem' }}>📐</span>
              <div><div style={{ fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Capacity</div><div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#fff', lineHeight: '1.2', marginTop: '0.15rem' }}>12L</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.55rem 0.85rem', borderRadius: '0.5rem', width: '148px', background: '#2C2820' }}>
              <span style={{ fontSize: '0.9rem' }}>💻</span>
              <div><div style={{ fontSize: '0.62rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Fits</div><div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#fff', lineHeight: '1.2', marginTop: '0.15rem' }}>MacBook Sized</div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* USE CASES */}
      <div style={{ padding: '4rem 3rem', maxWidth: '1060px', margin: '0 auto' }}>
        <p className="section-tag">Use cases</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
          <div style={{ background: 'var(--cream)', padding: '2rem 1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em', paddingTop: '0.2rem' }}>01</span>
            <div><h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.4rem' }}>Travel</h3><p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65' }}>Keep it in your suitcase. Use it for city walks, day trips, and weekend escapes. Folds flat when not needed.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '2rem 1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em', paddingTop: '0.2rem' }}>02</span>
            <div><h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.4rem' }}>Work &amp; Study</h3><p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65' }}>Fits a 13/14-inch laptop and daily essentials without the bulk of a classic backpack.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '2rem 1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em', paddingTop: '0.2rem' }}>03</span>
            <div><h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.4rem' }}>Gym</h3><p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65' }}>Light, compact, and easy to store in a locker or gym bag. No wasted space, no unnecessary weight.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '2rem 1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em', paddingTop: '0.2rem' }}>04</span>
            <div><h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.4rem' }}>Day Hike</h3><p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65' }}>Built for full day hikes and outdoor adventures. Water resistant for changing mountain weather.</p></div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* PRODUCT DETAILS */}
      <div style={{ padding: '4rem 3rem', maxWidth: '1060px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        <div>
          <p className="section-tag">Product details</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Capacity</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>12L</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Laptop fit</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>13–14"</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Format</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Foldable</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Protection</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Water resistant</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Origin</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Nepal</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Price</span>
              <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>€30–€50</span>
            </div>
          </div>
        </div>
        <div>
          <p className="section-tag">Available colors</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#7A8C5E', border: '1px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: '0.85rem', fontWeight: '500' }}>Khaki</div><div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Natural, versatile.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#C8201A', border: '1px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: '0.85rem', fontWeight: '500' }}>Red</div><div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Bold, iconic.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#1E2D4A', border: '1px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: '0.85rem', fontWeight: '500' }}>Navy</div><div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Classic, timeless.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#1A1815', border: '1px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: '0.85rem', fontWeight: '500' }}>Black</div><div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Sleek, minimal.</div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* ORIGIN */}
      <div style={{ background: 'var(--warm)', padding: '3.5rem 3rem' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.8rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '1rem' }}>Handmade in Nepal</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>Each AirPack Original is carefully crafted by skilled artisans in Nepal using premium materials. Supporting local communities and ethical manufacturing practices.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <div style={{ fontSize: '0.7rem', padding: '0.3rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--muted)' }}>Fair Trade Certified</div>
              <div style={{ fontSize: '0.7rem', padding: '0.3rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--muted)' }}>Eco-Friendly Materials</div>
              <div style={{ fontSize: '0.7rem', padding: '0.3rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--muted)' }}>Small Batch Production</div>
            </div>
          </div>
          <div style={{ background: 'var(--cream)', borderRadius: '1rem', height: '200px', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🌍</div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FINAL CTA */}
      <div style={{ padding: '6rem 3rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.85rem' }}>
          Ready to <em style={{ fontStyle: 'normal', fontWeight: '500' }}>travel light</em>?
        </h2>
        <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--muted)', letterSpacing: '0.04em', marginBottom: '2rem' }}>Join thousands of travelers who&apos;ve made AirPack their go-to backpack.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary">Shop AirPack Original</button>
          <button className="btn-outline">Learn more</button>
        </div>
      </div>
    </div>
  )
}
