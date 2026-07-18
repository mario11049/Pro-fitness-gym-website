const WORDS = [
  "Strength",
  "Endurance",
  "Power",
  "Discipline",
  "Mobility",
  "Grit",
  "Speed",
  "Focus",
]

export function MarqueeStrip() {
  const items = [...WORDS, ...WORDS]
  return (
    <div className="border-y border-border bg-primary py-4">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
          {items.map((word, i) => (
            <span
              key={i}
              className="mx-8 font-heading text-2xl font-bold uppercase tracking-wider text-primary-foreground/90"
            >
              {word}
              <span className="ml-8 text-primary-foreground/50">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
