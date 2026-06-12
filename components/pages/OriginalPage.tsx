import Image from 'next/image'

export default function OriginalPage() {
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div style={{ padding: '2rem 1rem md:5rem md:3rem md:4rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', alignItems: 'center' }}>
          {/* Text content - Mobile first */}
          <div style={{ order: 2, gridColumn: '1', textAlign: 'center', mdTextAlign: 'left' }}>
            <p className="section-tag" style={{ color: 'var(--muted)', fontSize: 'clamp(0.65rem, 2vw, 0.75rem)' }}>AirPack Original · Handmade in Nepal</p>
            <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 3.2rem)', fontWeight: '300', lineHeight: '1.15', letterSpacing: '-0.02em', marginBottom: '0.75rem', color: 'var(--ink)' }}>
              <em style={{ fontStyle: 'normal', fontWeight: '600' }}>Ultra-light</em><br />
              backpack.
            </h1>
            <p style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', fontStyle: 'italic', color: 'var(--ink)', letterSpacing: '0.03em', marginBottom: '1.5rem', borderLeft: '2px solid var(--border)', paddingLeft: '0.85rem', display: 'inline-block' }}>
              Travel Light, Go Anywhere.
            </p>
            <p style={{ fontSize: 'clamp(0.8rem, 2.2vw, 0.95rem)', color: 'var(--ink)', lineHeight: '1.75', marginBottom: '2rem', maxWidth: '450px', margin: '0 auto md:ml-0' }}>
              Foldable, water resistant, and MacBook-sized. Built for travel, work, gym, and day hikes.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center', mdJustifyContent: 'flex-start' }}>
              <button className="btn-primary" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)' }}>Shop AirPack Original</button>
              <button className="btn-outline" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)' }}>See the colors</button>
            </div>
          </div>

          {/* Hero Image */}
          <div style={{ order: 1, gridColumn: '1', width: '100%', height: 'auto', borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bag-image.png-gDEEbJVg0mJNJAnsT9Ia7EbYeRz5fC.jpeg"
                alt="AirPack Backpack in mountain landscape"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                priority
              />
            </div>
          </div>
        </div>

        {/* Desktop Grid for larger screens */}
        <style>{`
          @media (min-width: 768px) {
            .hero-grid {
              display: grid !important;
              grid-template-columns: 1fr 1fr;
              gap: 3rem;
              align-items: center;
            }
            .hero-text {
              order: 1 !important;
              text-align: left !important;
              grid-column: auto !important;
              justify-self: auto !important;
            }
            .hero-image {
              order: 2 !important;
              grid-column: auto !important;
              margin: 0 !important;
            }
          }
        `}</style>
      </div>

      <div className="divider"></div>

      {/* USE CASES */}
      <div style={{ padding: '3rem 1rem md:4rem md:3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-tag" style={{ color: 'var(--muted)', fontSize: 'clamp(0.65rem, 2vw, 0.75rem)' }}>Use cases</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
          <div style={{ background: 'var(--cream)', padding: '1.5rem 1.25rem md:2rem md:1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem md:1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.75rem)', color: 'var(--ink)', letterSpacing: '0.1em', paddingTop: '0.2rem', fontWeight: '600' }}>01</span>
            <div><h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--ink)' }}>Travel</h3><p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65' }}>Keep it in your suitcase. Use it for city walks, day trips, and weekend escapes. Folds flat when not needed.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '1.5rem 1.25rem md:2rem md:1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem md:1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.75rem)', color: 'var(--ink)', letterSpacing: '0.1em', paddingTop: '0.2rem', fontWeight: '600' }}>02</span>
            <div><h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--ink)' }}>Work &amp; Study</h3><p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65' }}>Fits a 13/14-inch laptop and daily essentials without the bulk of a classic backpack.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '1.5rem 1.25rem md:2rem md:1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem md:1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.75rem)', color: 'var(--ink)', letterSpacing: '0.1em', paddingTop: '0.2rem', fontWeight: '600' }}>03</span>
            <div><h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--ink)' }}>Gym</h3><p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65' }}>Light, compact, and easy to store in a locker or gym bag. No wasted space, no unnecessary weight.</p></div>
          </div>
          <div style={{ background: 'var(--cream)', padding: '1.5rem 1.25rem md:2rem md:1.75rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem md:1.25rem', alignItems: 'start', transition: 'background 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--warm)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--cream)'}>
            <span style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.75rem)', color: 'var(--ink)', letterSpacing: '0.1em', paddingTop: '0.2rem', fontWeight: '600' }}>04</span>
            <div><h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: '600', marginBottom: '0.4rem', color: 'var(--ink)' }}>Day Hike</h3><p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65' }}>Built for full day hikes and outdoor adventures. Water resistant for changing mountain weather.</p></div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* PRODUCT DETAILS */}
      <div style={{ padding: '3rem 1rem md:4rem md:3rem', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', alignItems: 'start' }}>
        <div>
          <p className="section-tag" style={{ color: 'var(--muted)', fontSize: 'clamp(0.65rem, 2vw, 0.75rem)' }}>Product details</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)', borderRadius: '1rem', overflow: 'hidden' }}>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Capacity</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>12L</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Laptop fit</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>13–14"</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Format</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>Foldable</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Protection</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>Water resistant</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Origin</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>Nepal</span>
            </div>
            <div style={{ background: 'var(--cream)', padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <span style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Price</span>
              <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--ink)' }}>€30–€50</span>
            </div>
          </div>
        </div>
        <div>
          <p className="section-tag" style={{ color: 'var(--muted)', fontSize: 'clamp(0.65rem, 2vw, 0.75rem)' }}>Available colors</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#7A8C5E', border: '2px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: 'clamp(0.85rem, 2vw, 1rem)', fontWeight: '600', color: 'var(--ink)' }}>Khaki</div><div style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)', color: 'var(--ink)' }}>Natural, versatile.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#C8201A', border: '2px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: 'clamp(0.85rem, 2vw, 1rem)', fontWeight: '600', color: 'var(--ink)' }}>Red</div><div style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)', color: 'var(--ink)' }}>Bold, iconic.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#1E2D4A', border: '2px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: 'clamp(0.85rem, 2vw, 1rem)', fontWeight: '600', color: 'var(--ink)' }}>Navy</div><div style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)', color: 'var(--ink)' }}>Classic, timeless.</div></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#1A1815', border: '2px solid var(--border)', flexShrink: 0 }}></div>
              <div><div style={{ fontSize: 'clamp(0.85rem, 2vw, 1rem)', fontWeight: '600', color: 'var(--ink)' }}>Black</div><div style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)', color: 'var(--ink)' }}>Sleek, minimal.</div></div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* ORIGIN */}
      <div style={{ background: 'var(--warm)', padding: '2.5rem 1rem md:3.5rem md:3rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.8rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '1rem', color: 'var(--ink)' }}>Handmade in Nepal</h2>
            <p style={{ fontSize: 'clamp(0.8rem, 2.2vw, 0.95rem)', color: 'var(--ink)', lineHeight: '1.8', marginBottom: '1.5rem' }}>Each AirPack Original is carefully crafted by skilled artisans in Nepal using premium materials. Supporting local communities and ethical manufacturing practices.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <div style={{ fontSize: 'clamp(0.65rem, 1.6vw, 0.8rem)', padding: '0.5rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--ink)' }}>Fair Trade Certified</div>
              <div style={{ fontSize: 'clamp(0.65rem, 1.6vw, 0.8rem)', padding: '0.5rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--ink)' }}>Eco-Friendly Materials</div>
              <div style={{ fontSize: 'clamp(0.65rem, 1.6vw, 0.8rem)', padding: '0.5rem 0.85rem', border: '1px solid var(--border)', borderRadius: '2rem', color: 'var(--ink)' }}>Small Batch Production</div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FINAL CTA */}
      <div style={{ padding: '3rem 1rem md:6rem md:3rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.85rem', color: 'var(--ink)' }}>
          Ready to <em style={{ fontStyle: 'normal', fontWeight: '600' }}>travel light</em>?
        </h2>
        <p style={{ fontSize: 'clamp(0.8rem, 2.2vw, 0.95rem)', fontStyle: 'italic', color: 'var(--ink)', letterSpacing: '0.04em', marginBottom: '2rem' }}>Join thousands of travelers who&apos;ve made AirPack their go-to backpack.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', flexDirection: 'column', mdFlexDirection: 'row' }}>
          <button className="btn-primary" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', mdWidth: 'auto' }}>Shop AirPack Original</button>
          <button className="btn-outline" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', mdWidth: 'auto' }}>Learn more</button>
        </div>
      </div>
    </div>
  )
}
