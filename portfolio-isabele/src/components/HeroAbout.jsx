import { useState } from 'react'
import { ABOUT_CONTENT } from '../data/portfolioContent'
import {
  BotanicalBranch,
  GeometricHeart,
  MinimalFlower,
  SubtleSparkle,
} from './BotanicalOrnaments'
import { RevealOnScroll } from './RevealOnScroll'
import { Tilt3D } from './Tilt3D'

/**
 * Bloco 01 (Sobre mim): painel com sombra forte, desenhos transparentes espalhados por todo o fundo e foto com Tilt 3D.
 */
export function HeroAbout() {
  const [photoError, setPhotoError] = useState(false)

  return (
    <div className="perspective-stage md:sticky md:top-20 md:z-10">
      <RevealOnScroll>
        <section
          id="sobre"
          aria-labelledby="titulo-sobre"
          className="preserve-3d relative scroll-mt-24 overflow-hidden rounded-3xl border border-berry/20 bg-bg-surface p-6 shadow-2xl sm:p-10 lg:p-12"
        >
          {/* Desenhos espalhados pelo fundo do card todo (com transparência para não atrapalhar a leitura) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <MinimalFlower className="animate-float-3d absolute top-6 right-12 h-11 w-11 opacity-20" />
            <GeometricHeart className="animate-float-3d absolute top-1/3 left-1/4 h-9 w-9 opacity-20" />
            <BotanicalBranch className="animate-float-3d absolute top-1/2 left-1/2 h-24 w-20 -translate-x-1/2 -translate-y-1/2 opacity-15" />
            <SubtleSparkle className="animate-float-3d absolute top-16 left-1/2 h-8 w-8 opacity-20" />
            <MinimalFlower className="animate-float-3d absolute bottom-10 left-12 h-10 w-10 opacity-20" />
            <GeometricHeart className="animate-float-3d absolute right-8 bottom-8 h-8 w-8 opacity-25" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <div className="flex items-center gap-2.5">
                <p className="font-mono text-sm font-medium text-berry">
                  {ABOUT_CONTENT.sectionNumber}
                </p>
                <MinimalFlower className="animate-float-3d pointer-events-none h-5 w-5" />
              </div>

              <h2
                id="titulo-sobre"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {ABOUT_CONTENT.sectionTitle}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-ink/85 sm:text-lg">
                {ABOUT_CONTENT.bio}
              </p>

              <div className="mt-8 border-t border-berry/15 pt-6">
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ABOUT_CONTENT.pillars.map((pillar, index) => (
                    <li
                      key={pillar}
                      className="rounded-2xl border border-berry/15 bg-bg-page/80 px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/40 hover:bg-accent-light/50"
                    >
                      <span className="block font-mono text-xs font-semibold text-berry">
                        0{index + 1}
                      </span>
                      <span className="mt-1 block font-display text-sm font-semibold text-ink">
                        {pillar}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5">
              <Tilt3D maxTilt={6} className="mx-auto max-w-sm md:ml-auto md:mr-0">
                <div className="preserve-3d relative">
                  <BotanicalBranch className="animate-float-3d pointer-events-none absolute -top-7 -right-4 z-20 h-24 w-20 sm:-top-8 sm:-right-6 sm:h-28 sm:w-24" />

                  <div className="preserve-3d rounded-3xl border-2 border-berry/25 bg-accent-light/50 p-2.5 shadow-xl">
                    <div className="preserve-3d relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-berry/25 bg-bg-page">
                      {!photoError ? (
                        <img
                          src={ABOUT_CONTENT.photoSrc}
                          alt={ABOUT_CONTENT.photoAlt}
                          onError={() => setPhotoError(true)}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                        />
                      ) : (
                        <div
                          role="img"
                          aria-label={ABOUT_CONTENT.photoAlt}
                          className="flex h-full w-full flex-col items-center justify-center bg-accent-light/60 px-6 text-center"
                        >
                          <span className="font-display text-6xl font-bold tracking-tight text-berry sm:text-7xl">
                            {ABOUT_CONTENT.initials}
                          </span>
                        </div>
                      )}

                      <span className="absolute bottom-4 left-4 rounded-full bg-berry px-4 py-1.5 font-mono text-xs font-medium text-white shadow-md">
                        {ABOUT_CONTENT.roleLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-3xl bg-gradient-to-t from-bg-page/55 to-transparent"
          />
        </section>
      </RevealOnScroll>
    </div>
  )
}
