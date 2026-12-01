import { PROJECTS } from '../data/portfolioContent'
import {
  BotanicalBranch,
  GeometricHeart,
  MinimalFlower,
  RibbonLoop,
  SubtleSparkle,
} from './BotanicalOrnaments'
import { ProjectItem } from './ProjectItem'
import { RevealOnScroll } from './RevealOnScroll'

/**
 * Bloco 02 (Projetos): painel com sombra forte, desenhos transparentes espalhados por todo o fundo e cartões com Tilt 3D.
 */
export function ProjectsSection() {
  return (
    <div className="perspective-stage md:sticky md:top-24 md:z-20">
      <RevealOnScroll>
        <section
          id="projetos"
          aria-labelledby="titulo-projetos"
          className="preserve-3d relative scroll-mt-24 overflow-hidden rounded-3xl border border-berry/20 bg-bg-surface p-6 shadow-2xl sm:p-10 lg:p-12"
        >
          {/* Desenhos espalhados pelo fundo do card todo (com transparência suave atrás dos textos) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <RibbonLoop className="animate-float-3d absolute top-7 right-8 h-12 w-20 opacity-25" />
            <MinimalFlower className="animate-float-3d absolute top-1/4 left-10 h-12 w-12 opacity-20" />
            <GeometricHeart className="animate-float-3d absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 opacity-15" />
            <BotanicalBranch className="animate-float-3d absolute top-1/3 right-1/4 h-24 w-20 opacity-15" />
            <SubtleSparkle className="animate-float-3d absolute bottom-1/3 left-1/3 h-8 w-8 opacity-20" />
            <MinimalFlower className="animate-float-3d absolute right-12 bottom-10 h-11 w-11 opacity-20" />
            <GeometricHeart className="animate-float-3d absolute bottom-8 left-12 h-8 w-8 opacity-20" />
          </div>

          <div className="relative z-10 mb-8">
            <div className="flex items-center gap-2.5">
              <p className="font-mono text-sm font-medium text-berry">
                02 / Projetos
              </p>
              <SubtleSparkle className="animate-float-3d pointer-events-none h-4 w-4" />
            </div>
            <h2
              id="titulo-projetos"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Projetos
            </h2>
          </div>

          <div className="relative z-10 space-y-8 sm:space-y-10">
            {PROJECTS.map((project, index) => (
              <ProjectItem
                key={project.id}
                project={project}
                hasTopDivider={index > 0}
              />
            ))}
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
