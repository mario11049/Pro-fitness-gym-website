const STEPS = [
  {
    number: "01",
    title: "Assess",
    description:
      "We benchmark your strength, mobility, and conditioning to build a baseline that's uniquely yours.",
  },
  {
    number: "02",
    title: "Program",
    description:
      "A coach designs a periodized plan around your goals, schedule, and equipment. It adapts as you grow.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Follow guided sessions with form cues and progressions. Log every set and watch the numbers climb.",
  },
  {
    number: "04",
    title: "Evolve",
    description:
      "Weekly check-ins keep you accountable. We tune the plan so progress never stalls.",
  },
]

export function MethodSection() {
  return (
    <section
      id="method"
      className="border-y border-border bg-card py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            The Method
          </p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-6xl">
            A system, not guesswork
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="reveal group bg-card p-8 transition-colors hover:bg-secondary"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="font-heading text-5xl font-bold text-primary/30 transition-colors group-hover:text-primary">
                {step.number}
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold uppercase tracking-wide">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
