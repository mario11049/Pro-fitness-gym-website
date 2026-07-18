import { Activity, ArrowRight, Camera, Send, Play } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CtaFooter() {
  return (
    <>
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0">
          <img
            src="/images/hero-athlete.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background" />
        </div>

        <div className="reveal relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Your strongest self is
            <span className="block text-primary">waiting</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Join thousands of athletes training smarter with PULSE. Your first
            two weeks are on us.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href="#pricing"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 rounded-full px-7 font-heading text-base uppercase tracking-wider",
              )}
            >
              Claim Your Free Trial
              <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <a
              href="#top"
              className="flex items-center gap-2 font-heading text-2xl font-bold uppercase tracking-widest"
            >
              <Activity className="h-6 w-6 text-primary" aria-hidden="true" />
              Pulse
            </a>

            <nav
              className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm uppercase tracking-wide text-muted-foreground"
              aria-label="Footer"
            >
              <a href="#programs" className="hover:text-foreground">
                Programs
              </a>
              <a href="#method" className="hover:text-foreground">
                Method
              </a>
              <a href="#results" className="hover:text-foreground">
                Results
              </a>
              <a href="#pricing" className="hover:text-foreground">
                Pricing
              </a>
            </nav>

            <div className="flex items-center gap-4">
              {[
                { Icon: Camera, label: "Instagram" },
                { Icon: Send, label: "Twitter" },
                { Icon: Play, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Pulse Training Co. Built to push limits.
          </div>
        </div>
      </footer>
    </>
  )
}
