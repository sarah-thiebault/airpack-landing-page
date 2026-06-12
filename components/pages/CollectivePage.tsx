export default function CollectivePage() {
  return (
    <div>
      {/* HERO */}
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '5rem 3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginBottom: '1.5rem' }}>AirPack Collective · Limited Edition</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: '300', lineHeight: '1.12', letterSpacing: '-0.02em', marginBottom: '0.85rem' }}>
              Create your own <em style={{ fontStyle: 'normal', fontWeight: '500', color: 'rgba(255,255,255,0.5)' }}>custom pack</em>.
            </h1>
            <p style={{ fontSize: '0.85rem', fontStyle: 'italic', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.4)', borderLeft: '2px solid rgba(255,255,255,0.15)', paddingLeft: '0.85rem', marginBottom: '1.5rem' }}>Design your own, express yourself.</p>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.75', marginBottom: '2.25rem', maxWidth: '400px' }}>Join our Collective and design your AirPack with custom colors, patches, and personalization options. Limited to 100 units per quarter.</p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ background: 'var(--cream)', color: 'var(--ink)' }}>Join Collective</button>
              <button className="btn-ghost">Learn more</button>
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1.25rem', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', padding: '2rem' }}>
            <div style={{ fontSize: '1.05rem', fontWeight: '300', color: 'rgba(255,255,255,0.45)', textAlign: 'center', lineHeight: '1.6' }}>
              <strong style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '500', display: 'block', fontSize: '1.35rem' }}>100% Custom</strong>
              Design Your Perfect Backpack
            </div>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div style={{ padding: '5rem 3rem', maxWidth: '1060px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '3rem' }}>Why join the Collective?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--muted)', marginBottom: '1.25rem' }}>01</p>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.6rem' }}>Unlimited Customization</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Choose your colors, patterns, materials, and even add custom patches or embroidery.</p>
            <p style={{ fontSize: '0.78rem', fontWeight: '500', color: 'var(--ink)' }}>Make it truly yours</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--muted)', marginBottom: '1.25rem' }}>02</p>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.6rem' }}>Exclusive Access</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Be part of an elite group of 100 designers per quarter with early access to new features.</p>
            <p style={{ fontSize: '0.78rem', fontWeight: '500', color: 'var(--ink)' }}>Join a community</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--muted)', marginBottom: '1.25rem' }}>03</p>
            <h3 style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '0.6rem' }}>Premium Quality</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Crafted by master artisans with premium materials and personalized attention to detail.</p>
            <p style={{ fontSize: '0.78rem', fontWeight: '500', color: 'var(--ink)' }}>Quality guaranteed</p>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* OFFERS */}
      <div style={{ padding: '4rem 3rem', maxWidth: '1060px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>Membership Tiers</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '3rem' }}>Choose the perfect plan for your custom AirPack journey.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
          {/* STARTER */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.75rem 1.5rem 1.25rem', borderBottom: '1px solid var(--border)', background: '#1E2D4A' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.5)' }}>Plan</p>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '500', color: '#fff' }}>Starter</h3>
              <p style={{ fontSize: '0.72rem', marginTop: '0.5rem', color: 'rgba(255,255,255,0.55)' }}>Perfect for first-timers</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Base Price</span>
                  <span style={{ fontWeight: '500' }}>€99</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '500' }}>3</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Patches</span>
                  <span style={{ fontWeight: '500' }}>1</span>
                </div>
              </div>
              <button className="btn-primary" style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }}>Get Started</button>
            </div>
          </div>

          {/* PRO */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.75rem 1.5rem 1.25rem', borderBottom: '1px solid var(--border)', background: '#7A8C5E' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.5)' }}>Most Popular</p>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '500', color: '#fff' }}>Pro</h3>
              <p style={{ fontSize: '0.72rem', marginTop: '0.5rem', color: 'rgba(255,255,255,0.55)' }}>Our most beloved choice</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Base Price</span>
                  <span style={{ fontWeight: '500' }}>€179</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '500' }}>Unlimited</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Patches</span>
                  <span style={{ fontWeight: '500' }}>5</span>
                </div>
              </div>
              <button className="btn-red" style={{ width: '100%', textAlign: 'center', justifyContent: 'center' }}>Choose Pro</button>
            </div>
          </div>

          {/* PREMIUM */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.75rem 1.5rem 1.25rem', borderBottom: '1px solid var(--border)', background: 'var(--warm)' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--muted)' }}>Ultimate Experience</p>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '500', color: 'var(--ink)' }}>Premium</h3>
              <p style={{ fontSize: '0.72rem', marginTop: '0.5rem', color: 'var(--muted)' }}>For the true enthusiast</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Base Price</span>
                  <span style={{ fontWeight: '500' }}>€299</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '500' }}>Unlimited</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.82rem', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>Patches</span>
                  <span style={{ fontWeight: '500' }}>Unlimited</span>
                </div>
              </div>
              <button className="btn-primary">Go Premium</button>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* WHO */}
      <div style={{ padding: '4rem 3rem', background: 'var(--warm)' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.8rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '2.5rem' }}>Perfect for travelers like:</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 0.85rem', fontSize: '0.78rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.4' }}>
              <span style={{ display: 'block', fontSize: '1rem', marginBottom: '0.4rem' }}>✈️</span>Digital Nomads
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 0.85rem', fontSize: '0.78rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.4' }}>
              <span style={{ display: 'block', fontSize: '1rem', marginBottom: '0.4rem' }}>🏢</span>Business Travelers
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 0.85rem', fontSize: '0.78rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.4' }}>
              <span style={{ display: 'block', fontSize: '1rem', marginBottom: '0.4rem' }}>🎓</span>Students
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 0.85rem', fontSize: '0.78rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.4' }}>
              <span style={{ display: 'block', fontSize: '1rem', marginBottom: '0.4rem' }}>🏃</span>Weekend Hikers
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1rem 0.85rem', fontSize: '0.78rem', fontWeight: '500', textAlign: 'center', lineHeight: '1.4' }}>
              <span style={{ display: 'block', fontSize: '1rem', marginBottom: '0.4rem' }}>🎨</span>Style Enthusiasts
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FORM */}
      <div style={{ padding: '5rem 3rem', maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Reserve Your Spot</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Join the Collective and create your custom AirPack today.</p>
          <p style={{ fontSize: '0.82rem', fontStyle: 'italic', color: 'var(--muted)', marginTop: '0.4rem', letterSpacing: '0.04em' }}>Limited to 100 units per quarter</p>
        </div>
        <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>First Name</label>
            <input type="text" placeholder="First Name" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Last Name</label>
            <input type="text" placeholder="Last Name" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: 'span 2' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Email Address</label>
            <input type="email" placeholder="you@example.com" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: 'span 2' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Select Your Tier</label>
            <select style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }}>
              <option>Choose a tier</option>
              <option>Starter - €99</option>
              <option>Pro - €179</option>
              <option>Premium - €299</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: 'span 2' }}>
            <label style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>Tell Us About Your Vision</label>
            <textarea placeholder="What's your dream AirPack design?" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%', resize: 'vertical', minHeight: '90px' }}></textarea>
          </div>
          <div style={{ gridColumn: 'span 2', textAlign: 'center', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-primary">Reserve Your Spot</button>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '1rem', textAlign: 'center' }}>We&apos;ll send you details about the customization process and next steps.</p>
          </div>
        </form>
      </div>
    </div>
  )
}
