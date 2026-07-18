import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const PLANS = [
  {
    name: "Starter",
    price: "0",
    period: "/mo",
    description: "Get moving with the essentials.",
    features: [
      "Access to 3 base programs",
      "Session logging & history",
      "Community forum access",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Athlete",
    price: "29",
    period: "/mo",
    description: "For serious, consistent progress.",
    features: [
      "All programs & progressions",
      "Weekly coach check-ins",
      "Adaptive programming",
      "Mobility & recovery library",
      "Priority support",
    ],
    cta: "Join as Athlete",
    featured: true,
  },
  {
    name: "Elite",
    price: "89",
    period: "/mo",
    description: "1-on-1 coaching, fully bespoke.",
    features: [
      "Everything in Athlete",
      "Dedicated personal coach",
      "Custom nutrition guidance",
      "Video form reviews",
    ],
    cta: "Go Elite",
    featured: false,
  },
]

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-t border-border bg-card py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Membership
          </p>
          <h2 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-6xl">
            Commit to yourself
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            No contracts. Cancel anytime. Every plan comes with a 14-day
            money-back guarantee.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal relative flex flex-col rounded-2xl border p-8 ${
                plan.featured
                  ? "border-primary bg-secondary shadow-[0_0_60px_-15px] shadow-primary/40 lg:-mt-4 lg:mb-4"
                  : "border-border bg-background"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading text-2xl font-bold uppercase tracking-wide">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.description}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-heading text-5xl font-bold">
                  ${plan.price}
                </span>
                <span className="mb-1 text-muted-foreground">
                  {plan.period}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`mt-8 w-full rounded-full font-heading uppercase tracking-wider ${
                  plan.featured
                    ? ""
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
