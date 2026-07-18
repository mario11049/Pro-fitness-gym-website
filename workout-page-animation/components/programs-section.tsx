import { Dumbbell, Flame, Waves, ArrowUpRight } from "lucide-react"

const PROGRAMS = [
  {
    title: "Raw Strength",
    tag: "Build",
    image: "/images/program-strength.png",
    description:
      "Progressive barbell training built around the big lifts. Get measurably stronger every single week.",
    icon: Dumbbell,
  },
  {
    title: "Metcon HIIT",
    tag: "Burn",
    image: "/images/program-hiit.png",
    description:
      "High-intensity conditioning that torches calories and builds an engine that never quits.",
    icon: Flame,
  },
  {
    title: "Mobility Flow",
    tag: "Restore",
    image: "/images/program-mobility.png",
    description:
      "Move better, recover faster, and bulletproof your joints with guided mobility work.",
    icon: Waves,
  },
]

export function ProgramsSection() {
  return (
    <section id="programs" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Our Programs
          </p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-6xl">
            Pick your battle
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Every program is coach-designed and adapts to your level. Start
            where you are, progress with a plan that actually works.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((program, i) => {
            const Icon = program.icon
            return (
              <article
                key={program.title}
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                    {program.tag}
                  </span>
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-heading text-2xl font-bold uppercase tracking-wide">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      {program.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {program.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
