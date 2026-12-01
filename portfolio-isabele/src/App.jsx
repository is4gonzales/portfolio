import {
  GeometricHeart,
  MinimalFlower,
  SubtleSparkle,
} from './components/BotanicalOrnaments'
import { ContactFooter } from './components/ContactFooter'
import { Header } from './components/Header'
import { HeroAbout } from './components/HeroAbout'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { RevealOnScroll } from './components/RevealOnScroll'
import { SkillsSection } from './components/SkillsSection'

function App() {
  return (
    <div id="topo" className="min-h-screen font-sans text-ink">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:border focus:border-berry focus:bg-bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal" className="perspective-stage">
        <HeroSection />

        <div className="perspective-stage mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 md:pb-28">
          <div className="space-y-8 md:space-y-14">
            {/* 01 / Sobre mim */}
            <HeroAbout />

            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center justify-center gap-4 py-1"
            >
              <span className="h-px w-16 bg-border" />
              <SubtleSparkle className="animate-float-3d h-5 w-5" />
              <GeometricHeart className="animate-float-3d h-4 w-4" />
              <span className="h-px w-16 bg-border" />
            </div>

            {/* 02 / Projetos */}
            <ProjectsSection />

            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center justify-center gap-4 py-1"
            >
              <span className="h-px w-16 bg-border" />
              <MinimalFlower className="animate-float-3d h-5 w-5" />
              <SubtleSparkle className="animate-float-3d h-4 w-4" />
              <span className="h-px w-16 bg-border" />
            </div>

            {/* 03 / O que eu sei usar (em cartão separado com o mesmo efeito ao rolar) */}
            <div className="perspective-stage md:sticky md:top-28 md:z-30">
              <RevealOnScroll>
                <div className="preserve-3d relative overflow-hidden rounded-3xl border border-berry/20 bg-bg-surface p-6 shadow-2xl sm:p-10 lg:p-12">
                  <p className="mb-3 font-mono text-sm font-medium text-berry">
                    03 / Tecnologias
                  </p>

                  <SkillsSection />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-3xl bg-gradient-to-t from-bg-page/55 to-transparent"
                  />
                </div>
              </RevealOnScroll>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center justify-center gap-4 py-1"
            >
              <span className="h-px w-16 bg-border" />
              <GeometricHeart className="animate-float-3d h-4 w-4" />
              <MinimalFlower className="animate-float-3d h-5 w-5" />
              <span className="h-px w-16 bg-border" />
            </div>

            {/* 04 / Contato (em página/cartão separado) */}
            <div className="perspective-stage md:sticky md:top-32 md:z-40">
              <RevealOnScroll>
                <div className="preserve-3d relative overflow-hidden rounded-3xl border border-berry/20 bg-bg-surface p-6 shadow-2xl sm:p-10 lg:p-12">
                  <p className="mb-4 font-mono text-sm font-medium text-berry">
                    04 / Contato
                  </p>

                  <ContactFooter />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-8 rounded-b-3xl bg-gradient-to-t from-bg-page/55 to-transparent"
                  />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </main>

      {/* Névoa suave fixa no rodapé da tela para suavizar a passagem entre seções */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-14 bg-gradient-to-t from-bg-page via-bg-page/75 to-transparent backdrop-blur-md"
      />
    </div>
  )
}

export default App
