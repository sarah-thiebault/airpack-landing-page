export default function CollectivePage() {
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div className="bg-ink text-cream px-4 py-12 md:px-20 md:py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs md:text-sm tracking-widest uppercase text-white/70 mb-4">AirPack Collective · Limited Edition</p>
          <h1 className="text-4xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-white">
            Create your own <em className="font-medium not-italic text-white/90">custom pack</em>.
          </h1>
          <p className="text-lg md:text-xl font-italic text-white/85 border-l-2 border-white/30 pl-3 mb-6">
            Design your own, express yourself.
          </p>
          <p className="text-base md:text-lg text-white/90 leading-relaxed mb-8 max-w-xl">
            Join our Collective and design your AirPack with custom colors, patches, and personalization options. Limited to 100 units per quarter.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button className="btn-primary bg-cream text-ink text-sm md:text-base">Join Collective</button>
            <button className="btn-ghost text-sm md:text-base">Learn more</button>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div className="px-4 py-12 md:px-20 md:py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-12 text-ink">Why join the Collective?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: '01', title: 'Unlimited Customization', desc: 'Choose your colors, patterns, materials, and even add custom patches or embroidery.', cta: 'Make it truly yours' },
            { num: '02', title: 'Exclusive Access', desc: 'Be part of an elite group of 100 designers per quarter with early access to new features.', cta: 'Join a community' },
            { num: '03', title: 'Premium Quality', desc: 'Crafted by master artisans with premium materials and personalized attention to detail.', cta: 'Quality guaranteed' }
          ].map((item) => (
            <div
              key={item.num}
              className="p-6 md:p-8 border border-border rounded-lg bg-cream hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
            >
              <p className="text-xs md:text-sm tracking-widest uppercase text-muted font-semibold mb-4">{item.num}</p>
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-ink">{item.title}</h3>
              <p className="text-sm md:text-base text-ink leading-relaxed mb-4">{item.desc}</p>
              <p className="text-xs md:text-sm font-semibold text-muted">{item.cta}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* MEMBERSHIP TIERS */}
      <div className="px-4 py-12 md:px-20 md:py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-2 text-ink">Membership Tiers</h2>
        <p className="text-base md:text-lg text-ink mb-12">Choose the perfect plan for your custom AirPack journey.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* STARTER */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-slate-700 border-b border-border">
              <p className="text-xs md:text-sm tracking-widest uppercase text-white/70 mb-2">Plan</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Starter</h3>
              <p className="text-sm md:text-base mt-2 text-white/75">Perfect for first-timers</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Base Price</span>
                  <span className="font-semibold text-ink">€99</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Custom Colors</span>
                  <span className="font-semibold text-ink">3</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm md:text-base text-ink">Patches</span>
                  <span className="font-semibold text-ink">1</span>
                </div>
              </div>
              <button className="btn-primary w-full text-sm md:text-base">Get Started</button>
            </div>
          </div>

          {/* PRO */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-khaki border-b border-border">
              <p className="text-xs md:text-sm tracking-widest uppercase text-white/70 mb-2">Most Popular</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Pro</h3>
              <p className="text-sm md:text-base mt-2 text-white/75">Our most beloved choice</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Base Price</span>
                  <span className="font-semibold text-ink">€179</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Custom Colors</span>
                  <span className="font-semibold text-ink">Unlimited</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm md:text-base text-ink">Patches</span>
                  <span className="font-semibold text-ink">5</span>
                </div>
              </div>
              <button className="btn-red w-full text-sm md:text-base">Choose Pro</button>
            </div>
          </div>

          {/* PREMIUM */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-warm border-b border-border">
              <p className="text-xs md:text-sm tracking-widest uppercase text-muted mb-2">Ultimate Experience</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-ink">Premium</h3>
              <p className="text-sm md:text-base mt-2 text-muted">For the true enthusiast</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Base Price</span>
                  <span className="font-semibold text-ink">€299</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Custom Colors</span>
                  <span className="font-semibold text-ink">Unlimited</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm md:text-base text-ink">Patches</span>
                  <span className="font-semibold text-ink">Unlimited</span>
                </div>
              </div>
              <button className="btn-primary w-full text-sm md:text-base">Go Premium</button>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* PERFECT FOR */}
      <div className="px-4 py-12 md:px-20 md:py-20 bg-warm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-12 text-ink">Perfect for travelers like:</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {[
              { emoji: '✈️', text: 'Digital Nomads' },
              { emoji: '🏢', text: 'Business Travelers' },
              { emoji: '🎓', text: 'Students' },
              { emoji: '🏃', text: 'Weekend Hikers' },
              { emoji: '🎨', text: 'Style Enthusiasts' }
            ].map((item) => (
              <div
                key={item.text}
                className="bg-cream border border-border rounded-lg p-4 md:p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
              >
                <div className="text-2xl md:text-3xl mb-2">{item.emoji}</div>
                <div className="text-xs md:text-sm font-semibold text-ink">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* RESERVE FORM */}
      <div className="px-4 py-12 md:py-20 max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-3 text-ink">Reserve Your Spot</h2>
          <p className="text-base md:text-lg text-ink mb-2">Join the Collective and create your custom AirPack today.</p>
          <p className="text-sm md:text-base font-italic text-ink tracking-wide">Limited to 100 units per quarter</p>
        </div>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">First Name</label>
            <input type="text" placeholder="First Name" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Last Name</label>
            <input type="text" placeholder="Last Name" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Email Address</label>
            <input type="email" placeholder="you@example.com" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Select Your Tier</label>
            <select className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors">
              <option>Choose a tier</option>
              <option>Starter - €99</option>
              <option>Pro - €179</option>
              <option>Premium - €299</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Tell Us About Your Vision</label>
            <textarea placeholder="What's your dream AirPack design?" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors resize-none min-h-24" />
          </div>
          <div className="md:col-span-2 text-center mt-2">
            <button type="submit" className="btn-primary text-sm md:text-base mb-6">Reserve Your Spot</button>
            <p className="text-xs md:text-sm text-ink">We&apos;ll send you details about the customization process and next steps.</p>
          </div>
        </form>
      </div>
    </div>
  )
}
