'use client'

import { useTranslations } from '@/lib/i18n-context'

export default function CollectivePage() {
  const t = useTranslations()
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* HERO */}
      <div className="bg-ink text-cream px-4 py-12 md:px-20 md:py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs md:text-sm tracking-widest uppercase text-black/70 mb-4">{t('collective.hero.tagline')}</p>
          <h1 className="text-4xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-black">
            <em className="font-medium not-italic text-black/90">{t('collective.hero.subtitle')}</em> {t('collective.hero.title')}
          </h1>
          <p className="text-lg md:text-xl font-italic text-black/85 border-l-2 border-white/30 pl-3 mb-6">
            {t('collective.hero.slogan')}
          </p>
          <p className="text-base md:text-lg text-black/90 leading-relaxed mb-8 max-w-xl">
            {t('collective.hero.description')}
          </p>
          <div className="flex gap-3 flex-wrap">
            <button className="btn-primary bg-cream text-ink text-sm md:text-base">Start a Collective Project</button>
            <button className="btn-ghost text-sm md:text-base">Contact Us</button>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div className="px-4 py-12 md:px-20 md:py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-12 text-ink">Why AirPack Collective</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: '01', title: 'More useful than a tote', desc: 'A tote bag is simple, but limited. AirPack is easier to carry, better for movement, and more practical for travel, sport, work, and weekends.' },
            { num: '02', title: 'Easier than a T-shirt', desc: 'T-shirts create sizing problems. AirPack is one-size, unisex, and useful for everyone — no sizing spreadsheet needed.' },
            { num: '03', title: 'Everyday visibility', desc: 'Members bring AirPack to work, class, friends, trips, weekends, and community events — your brand, carried every day.' }
          ].map((item) => (
            <div
              key={item.num}
              className="p-6 md:p-8 border border-border rounded-lg bg-cream hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
            >
              <p className="text-xs md:text-sm tracking-widest uppercase text-muted font-semibold mb-4">{item.num}</p>
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-ink">{item.title}</h3>
              <p className="text-sm md:text-base text-ink leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"></div>

      {/* COLLABORATION OPTIONS */}
      <div className="px-4 py-12 md:px-20 md:py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-2 text-ink">Three ways to collaborate.</h2>
        <p className="text-base md:text-lg text-ink mb-12">Pick the model that fits your community.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* OPTION 1 */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-[#C8201A] border-b border-border">
              <p className="text-xs md:text-sm tracking-widest uppercase text-white/70 mb-2">Best for associations & communities</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Option 1</h3>
              <p className="text-sm md:text-base mt-2 text-white/75">Pre-order</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Public price</span>
                  <span className="font-semibold text-ink">€45 / bag</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">Community gets</span>
                  <span className="font-semibold text-ink">€7 / bag</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm md:text-base text-ink">Minimum</span>
                  <span className="font-semibold text-ink">20 orders</span>
                </div>
              </div>
              <button className="btn-primary w-full text-sm md:text-base">Contact Us</button>
            </div>
          </div>

          {/* OPTION 2 */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-warm border-b border-border bg-[#7A8C5E]">
              <p className="text-xs md:text-sm tracking-widest uppercase text-muted mb-2">Best for studios, gyms & retailers</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-ink text-white">Option 2</h3>
              <p className="text-sm md:text-base mt-2 text-muted">Wholesale</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">20 bags</span>
                  <span className="font-semibold text-ink">€28 / unit</span>
                </div>
                <div className="flex justify-between items-baseline pb-3 border-b border-border">
                  <span className="text-sm md:text-base text-ink">50 bags</span>
                  <span className="font-semibold text-ink">€24 / unit</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm md:text-base text-ink">100 bags</span>
                  <span className="font-semibold text-ink">€20 / unit</span>
                </div>
              </div>
              <button className="btn-primary w-full text-sm md:text-base">Contact Us</button>
            </div>
          </div>

          {/* OPTION 3 */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6 md:p-8 bg-slate-700 border-b border-border">
              <p className="text-xs md:text-sm tracking-widest uppercase text-white/70 mb-2">Best for retreats, events & schools</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Option 3</h3>
              <p className="text-sm md:text-base mt-2 text-white/75">Member Gift</p>
            </div>
            <div className="p-6 md:p-8 bg-cream">
              <p className="text-sm md:text-base text-ink leading-relaxed mb-8">A thoughtful, practical welcome gift for any community moment.</p>
              <div className="space-y-2 mb-8">
                <p className="text-sm md:text-base text-ink">• Retreat welcome gift</p>
                <p className="text-sm md:text-base text-ink">• Student welcome pack</p>
                <p className="text-sm md:text-base text-ink">• Community event gift</p>
                <p className="text-sm md:text-base text-ink">• Yoga teacher training kit</p>
                <p className="text-sm md:text-base text-ink">• Company offsite bag</p>
              </div>
              <button className="btn-primary w-full text-sm md:text-base">Contact Us</button>
            </div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      {/* PERFECT FOR */}
      <div className="px-4 py-12 md:px-20 md:py-20 bg-warm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-12 text-ink">Built for active communities.</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {[
              { emoji: '🧘', text: 'Yoga studios' },
              { emoji: '🧗', text: 'Climbing gyms' },
              { emoji: '🎒', text: 'Travel communities' },
              { emoji: '🎓', text: 'Erasmus groups' },
              { emoji: '🏃', text: 'Fitness studios' },
              { emoji: '🏕', text: 'Retreat organizers' },
              { emoji: '🤝', text: 'Associations' },
              { emoji: '💼', text: 'Coworking spaces' },
              { emoji: '🏫', text: 'Student groups' },
              { emoji: '🌍', text: 'Hiking clubs' }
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
          <h2 className="text-3xl md:text-4xl font-light -tracking-wide mb-3 text-ink">Let&apos;s build your edition.</h2>
          <p className="text-base md:text-lg text-ink mb-2">Tell us about your community and we&apos;ll get back to you within 48h.</p>
          <p className="text-sm md:text-base font-italic text-ink tracking-wide">{t('collective.hero.slogan')}</p>
        </div>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Your name</label>
            <input type="text" placeholder="Your name" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Email</label>
            <input type="email" placeholder="Email" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Organization / Community</label>
            <input type="text" placeholder="Organization / Community" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Type of community</label>
            <select className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors">
              <option>Choose a type</option>
              <option>Yoga / Pilates studio</option>
              <option>Climbing gym</option>
              <option>Travel community</option>
              <option>Student association</option>
              <option>Erasmus group</option>
              <option>Retreat organizer</option>
              <option>Fitness studio</option>
              <option>Coworking space</option>
              <option>School / University</option>
              <option>Other</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Number of members</label>
            <input type="number" placeholder="Number of members" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">City</label>
            <input type="text" placeholder="City" className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Interested in</label>
            <select className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors">
              <option>Choose an option</option>
              <option>Pre-order collaboration</option>
              <option>Wholesale</option>
              <option>Member gift</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs md:text-sm tracking-wider uppercase text-muted font-semibold">Message (optional)</label>
            <textarea placeholder="Tell us more about your vision..." className="px-4 py-3 border border-border rounded-lg bg-cream text-ink focus:border-ink outline-none transition-colors resize-none min-h-24" />
          </div>
          <div className="md:col-span-2 text-center mt-2">
            <button type="submit" className="btn-primary text-sm md:text-base mb-6">Start a Collective Project</button>
            <p className="text-xs md:text-sm text-ink">We reply within 48 hours. No commitment required.</p>
          </div>
        </form>
      </div>
    </div>
  )
}
