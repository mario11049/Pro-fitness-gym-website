"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, MousePointer2 } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (imageRef.current) {
          imageRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.05)`
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`
          contentRef.current.style.opacity = `${Math.max(0, 1 - y / 600)}`
        }
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Parallax background image */}
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <img
          src="/images/hero-athlete.png"
          alt="Athlete performing a heavy barbell deadlift"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-32 will-change-transform sm:px-6 lg:px-8"
      >
        <p className="reveal mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary backdrop-blur">
          Strength · Conditioning · Community
        </p>

        <h1 className="reveal max-w-3xl font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
          Train beyond
          <span className="block text-primary">your limits</span>
        </h1>

        <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Coaching, programming, and a community engineered to push you further
          than you thought possible. No shortcuts. Just results you can measure.
        </p>

        <div className="reveal mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#pricing"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group h-12 rounded-full px-7 font-heading text-base uppercase tracking-wider",
            )}
          >
            Start Training
            <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#programs"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-12 rounded-full border-border bg-transparent px-7 font-heading text-base uppercase tracking-wider hover:bg-secondary",
            )}
          >
            Explore Programs
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground sm:flex">
        <MousePointer2 className="h-4 w-4 animate-bounce" aria-hidden="true" />
        Scroll to explore
      </div>
    </section>
  )
}
