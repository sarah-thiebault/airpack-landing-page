import Image from 'next/image'

export default function OriginalPage() {
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Text content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="section-tag text-muted text-xs md:text-sm mb-4">AirPack Original · Handmade in Nepal</p>
            <h1 className="text-3xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-ink">
              <em className="font-medium not-italic">Ultra-light</em><br />
              backpack.
            </h1>
            <p className="text-lg md:text-xl font-italic text-ink tracking-wide mb-6 border-l-2 border-border pl-3 inline-block">
              Travel Light, Go Anywhere.
            </p>
            <p className="text-base md:text-lg text-ink leading-relaxed mb-8 max-w-md">
              Foldable, water resistant, and MacBook-sized. Built for travel, work, gym, and day hikes.
            </p>
            <div className="flex gap-3 flex-wrap justify-center md:justify-start">
              <button className="btn-primary text-sm md:text-base">Shop AirPack Original</button>
              <button className="btn-outline text-sm md:text-base">See the colors</button>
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
        <p className="section-tag text-muted text-xs md:text-sm mb-8">Use cases</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {['Travel', 'Work & Study', 'Gym', 'Day Hike'].map((title, idx) => (
            <div
              key={title}
              className="bg-cream p-6 md:p-8 grid grid-cols-[auto_1fr] gap-4 items-start hover:bg-warm transition-colors cursor-pointer"
            >
              <span className="text-xs text-muted tracking-wider font-semibold pt-1">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-ink">{title}</h3>
                <p className="text-sm md:text-base text-ink leading-relaxed mb-3">
                  {title === 'Travel' && 'Keep it in your suitcase. Use it for city walks, day trips, and weekend escapes. Folds flat when not needed.'}
                  {title === 'Work & Study' && 'Fits a 13/14-inch laptop and daily essentials without the bulk of a classic backpack.'}
                  {title === 'Gym' && 'Light, compact, and easy to store in a locker or gym bag. No wasted space, no unnecessary weight.'}
                  {title === 'Day Hike' && 'Built for full day hikes and outdoor adventures. Water resistant for changing mountain weather.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* PRODUCT DETAILS */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
        <div>
          <p className="section-tag text-muted text-xs md:text-sm mb-6">Product details</p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-lg overflow-hidden">
            {[
              { label: 'Capacity', value: '12L' },
              { label: 'Laptop fit', value: '13–14"' },
              { label: 'Format', value: 'Foldable' },
              { label: 'Protection', value: 'Water resistant' },
              { label: 'Origin', value: 'Nepal' },
              { label: 'Price', value: '€30–€50' }
            ].map((item) => (
              <div key={item.label} className="bg-cream p-4 md:p-6 flex flex-col gap-2">
                <span className="text-xs md:text-sm tracking-wide uppercase text-muted font-semibold">{item.label}</span>
                <span className="text-xl md:text-2xl font-semibold text-ink">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="section-tag text-muted text-xs md:text-sm mb-6">Available colors</p>
          <div className="flex flex-col gap-4">
            {[
              { name: 'Khaki', color: '#7A8C5E', desc: 'Natural, versatile.' },
              { name: 'Red', color: '#C8201A', desc: 'Bold, iconic.' },
              { name: 'Navy', color: '#1E2D4A', desc: 'Classic, timeless.' },
              { name: 'Black', color: '#1A1815', desc: 'Sleek, minimal.' }
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full border-2 border-border flex-shrink-0"
                  style={{ backgroundColor: c.color }}
                ></div>
                <div>
                  <div className="text-lg md:text-xl font-semibold text-ink">{c.name}</div>
                  <div className="text-sm md:text-base text-ink">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* FEATURES */}
      <div className="px-4 py-8 md:px-20 md:py-16 max-w-6xl mx-auto">
        <p className="section-tag text-muted text-xs md:text-sm mb-8">Features</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {[
            { icon: '💧', title: 'Water Resistant', desc: 'Keeps your gear dry in changing weather' },
            { icon: '🎒', title: 'Compact Foldable', desc: 'Folds flat — fits anywhere' },
            { icon: '📐', title: '12L Capacity', desc: 'Just the right size for daily essentials' },
            { icon: '💻', title: 'MacBook Sized', desc: 'Fits 13–14" laptops perfectly' }
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-cream p-6 md:p-8 flex flex-col gap-4 hover:bg-warm transition-colors cursor-pointer"
            >
              <span className="text-2xl">{feature.icon}</span>
              <h3 className="text-lg md:text-xl font-semibold text-ink">{feature.title}</h3>
              <p className="text-sm md:text-base text-ink leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* ORIGIN */}
      <div className="bg-warm px-4 py-12 md:px-20 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-4 text-ink">Made by hand. Built for movement.</h2>
            <p className="text-base md:text-lg text-ink leading-relaxed mb-6">
              Handmade in Nepal — inspired by the simplicity of mountain life and the rhythm of everyday movement. Compact, purposeful, and made to last.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Fair Trade Certified', 'Eco-Friendly Materials', 'Small Batch Production'].map((badge) => (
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
          <button className="btn-primary text-sm md:text-base">Shop AirPack Original</button>
          <button className="btn-outline text-sm md:text-base">Learn more</button>
        </div>
      </div>
    </div>
  )
}
