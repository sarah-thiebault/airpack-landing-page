interface HeaderProps {
  tag: string
  headline: React.ReactNode
  tagline: string
  description: string
  buttons?: Array<{
    label: string
    className?: string
    onClick?: () => void
  }>
}

export default function Header({
  tag,
  headline,
  tagline,
  description,
  buttons = [
    { label: 'Start a Collective Project' },
    { label: 'Contact Us' }
  ]
}: HeaderProps) {
  return (
    <header className="bg-ink text-cream px-4 py-12 md:px-20 md:py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs md:text-sm tracking-widest uppercase text-black/70 mb-4">{tag}</p>
        <h1 className="text-4xl md:text-5xl font-light leading-tight -tracking-wide mb-3 text-black">
          {headline}
        </h1>
        <p className="text-lg md:text-xl font-italic text-black/85 border-l-2 border-white/30 pl-3 mb-6">
          {tagline}
        </p>
        <p className="text-base md:text-lg text-black/90 leading-relaxed mb-8 max-w-xl">
          {description}
        </p>
        {buttons && buttons.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            {buttons.map((button, index) => (
              <button
                key={index}
                onClick={button.onClick}
                className={button.className || (index === 0 ? 'btn-primary bg-cream text-ink text-sm md:text-base' : 'btn-ghost text-sm md:text-base')}
              >
                {button.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
