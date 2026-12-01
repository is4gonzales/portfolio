import { HERO_CONTENT } from '../data/portfolioContent'
import {
  BotanicalBranch,
  GeometricHeart,
  MinimalFlower,
  RibbonLoop,
  SubtleSparkle,
} from './BotanicalOrnaments'
import { RevealOnScroll } from './RevealOnScroll'

export function HeroSection() {
  const handleScrollDown = (e) => {
    e.preventDefault()
    const target = document.getElementById('sobre')
    if (target) {
      const headerOffset = 110
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }
  }

  return (
    <section
      aria-labelledby="titulo-principal"
      className="perspective-stage relative flex h-screen min-h-[600px] w-full flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      <BotanicalBranch className="animate-float-3d pointer-events-none absolute top-24 left-4 h-24 w-20 -rotate-12 opacity-80 sm:left-14" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute top-28 right-6 h-11 w-11 opacity-85 sm:right-16" />
      <SubtleSparkle className="animate-float-3d pointer-events-none absolute top-[22%] left-[24%] h-7 w-7 opacity-80" />
      <GeometricHeart className="animate-float-3d pointer-events-none absolute top-[20%] right-[26%] h-7 w-7 opacity-80" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute top-[36%] left-[10%] h-9 w-9 opacity-75" />
      <SubtleSparkle className="animate-float-3d pointer-events-none absolute top-[38%] right-[12%] h-8 w-8 opacity-75" />
      <GeometricHeart className="animate-float-3d pointer-events-none absolute top-[40%] left-[40%] h-12 w-12 opacity-20" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute bottom-[36%] right-[36%] h-14 w-14 opacity-20" />
      <GeometricHeart className="animate-float-3d pointer-events-none absolute top-1/2 left-8 h-9 w-9 opacity-85 sm:left-16" />
      <RibbonLoop className="animate-float-3d pointer-events-none absolute top-1/2 right-8 h-16 w-24 opacity-80 sm:right-16" />
      <RibbonLoop className="animate-float-3d pointer-events-none absolute bottom-28 left-12 h-12 w-20 rotate-12 opacity-80" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute bottom-[24%] left-[28%] h-8 w-8 opacity-75" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute bottom-[26%] right-[24%] h-8 w-8 opacity-80" />
      <GeometricHeart className="animate-float-3d pointer-events-none absolute bottom-16 left-1/3 h-6 w-6 opacity-75" />
      <BotanicalBranch className="animate-float-3d pointer-events-none absolute right-8 bottom-24 h-24 w-20 rotate-12 opacity-80 sm:right-16" />

      <RevealOnScroll initialVisible className="relative z-10 mx-auto max-w-4xl px-2">
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest uppercase text-berry sm:text-sm">
          {HERO_CONTENT.location}
        </p>

        <h1
          id="titulo-principal"
          className="font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          Portfólio de <span className="text-berry">Isabele</span>
        </h1>

        <div aria-hidden="true" className="mx-auto mt-6 h-px w-24 bg-berry/40" />

        <div className="mt-10 flex justify-center">
          <a
            href="#sobre"
            onClick={handleScrollDown}
            aria-label="Ir para baixo ver o portfólio"
            className="group inline-flex flex-col items-center gap-2.5 font-mono text-xs font-semibold tracking-wider uppercase text-berry no-underline sm:text-sm"
          >
            <span>{HERO_CONTENT.scrollLabel || 'Ver portfólio'}</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-berry text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:translate-y-1">
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-5 w-5 animate-bounce">
                <path
                  d="M8 3V13M8 13L4 9M8 13L12 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </RevealOnScroll>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-bg-page via-bg-page/80 to-transparent backdrop-blur-md"
      />
    </section>
  )
}
