export default function CollectivePage() {
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '2rem 1rem md:5rem md:3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem md:gap-4rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 'clamp(0.65rem, 2vw, 0.75rem)', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem' }}>AirPack Collective · Limited Edition</p>
            <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', fontWeight: '300', lineHeight: '1.12', letterSpacing: '-0.02em', marginBottom: '0.85rem', color: '#fff' }}>
              Create your own <em style={{ fontStyle: 'normal', fontWeight: '600', color: 'rgba(255,255,255,0.85)' }}>custom pack</em>.
            </h1>
            <p style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', fontStyle: 'italic', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.8)', borderLeft: '2px solid rgba(255,255,255,0.3)', paddingLeft: '0.85rem', marginBottom: '1.5rem' }}>Design your own, express yourself.</p>
            <p style={{ fontSize: 'clamp(0.8rem, 2vw, 0.95rem)', color: 'rgba(255,255,255,0.85)', lineHeight: '1.75', marginBottom: '2rem', maxWidth: '450px' }}>Join our Collective and design your AirPack with custom colors, patches, and personalization options. Limited to 100 units per quarter.</p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', flexDirection: 'column', mdFlexDirection: 'row' }}>
              <button className="btn-primary" style={{ background: 'var(--cream)', color: 'var(--ink)', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', mdWidth: 'auto' }}>Join Collective</button>
              <button className="btn-ghost" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', mdWidth: 'auto' }}>Learn more</button>
            </div>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div style={{ padding: '3rem 1rem md:5rem md:3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '2.5rem', color: 'var(--ink)' }}>Why join the Collective?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', mdGridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.12em', color: 'var(--ink)', fontWeight: '600', marginBottom: '1rem' }}>01</p>
            <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', marginBottom: '0.6rem', color: 'var(--ink)' }}>Unlimited Customization</h3>
            <p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Choose your colors, patterns, materials, and even add custom patches or embroidery.</p>
            <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', color: 'var(--ink)' }}>Make it truly yours</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.12em', color: 'var(--ink)', fontWeight: '600', marginBottom: '1rem' }}>02</p>
            <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', marginBottom: '0.6rem', color: 'var(--ink)' }}>Exclusive Access</h3>
            <p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Be part of an elite group of 100 designers per quarter with early access to new features.</p>
            <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', color: 'var(--ink)' }}>Join a community</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem', background: 'var(--cream)' }}>
            <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.12em', color: 'var(--ink)', fontWeight: '600', marginBottom: '1rem' }}>03</p>
            <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', fontWeight: '600', marginBottom: '0.6rem', color: 'var(--ink)' }}>Premium Quality</h3>
            <p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', color: 'var(--ink)', lineHeight: '1.65', marginBottom: '0.85rem' }}>Crafted by master artisans with premium materials and personalized attention to detail.</p>
            <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', color: 'var(--ink)' }}>Quality guaranteed</p>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* OFFERS */}
      <div style={{ padding: '3rem 1rem md:4rem md:3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.5rem', color: 'var(--ink)' }}>Membership Tiers</h2>
        <p style={{ fontSize: 'clamp(0.8rem, 2vw, 0.95rem)', color: 'var(--ink)', marginBottom: '2.5rem' }}>Choose the perfect plan for your custom AirPack journey.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', mdGridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {/* STARTER */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', background: '#1E2D4A' }}>
              <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)' }}>Plan</p>
              <h3 style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', fontWeight: '600', color: '#fff' }}>Starter</h3>
              <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', marginTop: '0.5rem', color: 'rgba(255,255,255,0.75)' }}>Perfect for first-timers</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Base Price</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>€99</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>3</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Patches</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>1</span>
                </div>
              </div>
              <button className="btn-primary" style={{ width: '100%', textAlign: 'center', justifyContent: 'center', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)' }}>Get Started</button>
            </div>
          </div>

          {/* PRO */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', background: '#7A8C5E' }}>
              <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'rgba(255,255,255,0.7)' }}>Most Popular</p>
              <h3 style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', fontWeight: '600', color: '#fff' }}>Pro</h3>
              <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', marginTop: '0.5rem', color: 'rgba(255,255,255,0.75)' }}>Our most beloved choice</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Base Price</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>€179</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>Unlimited</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Patches</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>5</span>
                </div>
              </div>
              <button className="btn-red" style={{ width: '100%', textAlign: 'center', justifyContent: 'center', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)' }}>Choose Pro</button>
            </div>
          </div>

          {/* PREMIUM */}
          <div style={{ border: '1px solid var(--border)', borderRadius: '1.1rem', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--warm)' }}>
              <p style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem', color: 'var(--ink)' }}>Ultimate Experience</p>
              <h3 style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', fontWeight: '600', color: 'var(--ink)' }}>Premium</h3>
              <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', marginTop: '0.5rem', color: 'var(--ink)' }}>For the true enthusiast</p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--cream)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Base Price</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>€299</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Custom Colors</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>Unlimited</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', paddingBottom: '0.65rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--ink)' }}>Patches</span>
                  <span style={{ fontWeight: '600', color: 'var(--ink)' }}>Unlimited</span>
                </div>
              </div>
              <button className="btn-primary" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', textAlign: 'center' }}>Go Premium</button>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* WHO */}
      <div style={{ padding: '3rem 1rem md:4rem md:3rem', background: 'var(--warm)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.8rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '2.5rem', color: 'var(--ink)' }}>Perfect for travelers like:</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1.25rem 1rem', fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', textAlign: 'center', lineHeight: '1.4', color: 'var(--ink)' }}>
              <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', marginBottom: '0.5rem' }}>✈️</span>Digital Nomads
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1.25rem 1rem', fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', textAlign: 'center', lineHeight: '1.4', color: 'var(--ink)' }}>
              <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', marginBottom: '0.5rem' }}>🏢</span>Business Travelers
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1.25rem 1rem', fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', textAlign: 'center', lineHeight: '1.4', color: 'var(--ink)' }}>
              <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', marginBottom: '0.5rem' }}>🎓</span>Students
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1.25rem 1rem', fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', textAlign: 'center', lineHeight: '1.4', color: 'var(--ink)' }}>
              <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', marginBottom: '0.5rem' }}>🏃</span>Weekend Hikers
            </div>
            <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '0.75rem', padding: '1.25rem 1rem', fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', fontWeight: '600', textAlign: 'center', lineHeight: '1.4', color: 'var(--ink)' }}>
              <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', marginBottom: '0.5rem' }}>🎨</span>Style Enthusiasts
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FORM */}
      <div style={{ padding: '3rem 1rem md:5rem md:3rem', maxWidth: '700px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 2.2rem)', fontWeight: '300', letterSpacing: '-0.02em', marginBottom: '0.75rem', color: 'var(--ink)' }}>Reserve Your Spot</h2>
          <p style={{ fontSize: 'clamp(0.8rem, 2vw, 0.95rem)', color: 'var(--ink)' }}>Join the Collective and create your custom AirPack today.</p>
          <p style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', fontStyle: 'italic', color: 'var(--ink)', marginTop: '0.4rem', letterSpacing: '0.04em' }}>Limited to 100 units per quarter</p>
        </div>
        <form style={{ display: 'grid', gridTemplateColumns: '1fr', mdGridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>First Name</label>
            <input type="text" placeholder="First Name" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Last Name</label>
            <input type="text" placeholder="Last Name" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: '1 / -1' }}>
            <label style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Email Address</label>
            <input type="email" placeholder="you@example.com" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: '1 / -1' }}>
            <label style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Select Your Tier</label>
            <select style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%' }}>
              <option>Choose a tier</option>
              <option>Starter - €99</option>
              <option>Pro - €179</option>
              <option>Premium - €299</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', gridColumn: '1 / -1' }}>
            <label style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: '600' }}>Tell Us About Your Vision</label>
            <textarea placeholder="What's your dream AirPack design?" style={{ padding: '0.7rem 0.9rem', border: '1px solid var(--border)', borderRadius: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)', background: 'var(--cream)', color: 'var(--ink)', outline: 'none', transition: 'border-color 0.2s', width: '100%', resize: 'vertical', minHeight: '90px' }}></textarea>
          </div>
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '0.5rem' }}>
            <button type="submit" className="btn-primary" style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', width: '100%', mdWidth: 'auto' }}>Reserve Your Spot</button>
            <p style={{ fontSize: 'clamp(0.7rem, 1.6vw, 0.85rem)', color: 'var(--ink)', marginTop: '1rem', textAlign: 'center' }}>We&apos;ll send you details about the customization process and next steps.</p>
          </div>
        </form>
      </div>
    </div>
  )
}
