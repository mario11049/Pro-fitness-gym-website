import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrollSpine } from "@/components/scroll-spine"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { MarqueeStrip } from "@/components/marquee-strip"
import { StatsSection } from "@/components/stats-section"
import { ProgramsSection } from "@/components/programs-section"
import { MethodSection } from "@/components/method-section"
import { ResultsSection } from "@/components/results-section"
import { PricingSection } from "@/components/pricing-section"
import { CtaFooter } from "@/components/cta-footer"

export default function Page() {
  return (
    <>
      <ScrollReveal />
      <ScrollSpine />
      <SiteHeader />
      <main className="stage-scene overflow-x-clip">
        <div className="camera-drop">
          <HeroSection />
        </div>
        <div className="stage">
          <MarqueeStrip />
        </div>
        <div className="stage">
          <StatsSection />
        </div>
        <div className="stage">
          <ProgramsSection />
        </div>
        <div className="stage">
          <MethodSection />
        </div>
        <div className="stage">
          <ResultsSection />
        </div>
        <div className="stage">
          <PricingSection />
        </div>
        <div className="stage">
          <CtaFooter />
        </div>
      </main>
    </>
  )
}
