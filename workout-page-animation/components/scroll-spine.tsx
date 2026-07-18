/**
 * A fixed vertical "spine" running down the left edge of the viewport.
 * The fill grows and a glowing node travels downward as the page scrolls,
 * driven entirely by CSS scroll-linked animations (no JS scroll handlers).
 * Purely decorative, so it is hidden from assistive tech.
 */
export function ScrollSpine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-0 z-40 hidden h-screen w-px lg:block"
    >
      {/* Track */}
      <div className="absolute inset-0 bg-border" />
      {/* Progress fill */}
      <div className="spine-fill absolute inset-x-0 top-0 h-full bg-gradient-to-b from-primary via-primary to-transparent" />
      {/* Traveling node */}
      <div className="spine-node absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_16px_2px_var(--color-primary)]" />
    </div>
  )
}
