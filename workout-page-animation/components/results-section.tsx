import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    quote:
      "I added 40kg to my deadlift in three months. The programming just works — I finally know exactly what to do every session.",
    name: "Marcus T.",
    role: "Deadlift +40kg",
  },
  {
    quote:
      "The conditioning work changed my life. I dropped two dress sizes and I've never felt more capable in my body.",
    name: "Elena R.",
    role: "8-week transformation",
  },
  {
    quote:
      "As a busy parent, the 45-minute sessions are perfect. Zero wasted time, all results. Coaching keeps me honest.",
    name: "David K.",
    role: "Consistency streak: 200 days",
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Real Results
          </p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-6xl">
            Proof over promises
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-2xl border border-border bg-card p-8"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="mb-4 flex gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <blockquote className="flex-1 text-lg leading-relaxed text-pretty">
                {`"${t.quote}"`}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-heading text-lg font-bold uppercase tracking-wide">
                  {t.name}
                </div>
                <div className="text-sm text-primary">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
