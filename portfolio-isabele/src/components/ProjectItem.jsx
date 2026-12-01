import { MinimalFlower } from './BotanicalOrnaments'
import { Tilt3D } from './Tilt3D'

/**
 * Vitrine de projeto com Tilt 3D interativo (±5deg), mockup de janela e botões com elevação 3D.
 */
export function ProjectItem({ project, hasTopDivider }) {
  return (
    <article
      className={
        hasTopDivider
          ? 'group border-t border-border pt-8 sm:pt-10'
          : 'group'
      }
    >
      <Tilt3D
        maxTilt={5}
        className="rounded-2xl border border-transparent p-1 transition-colors duration-300 hover:border-border/70 sm:p-2"
      >
        <div className="preserve-3d grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="preserve-3d lg:col-span-7">
            <span className="font-mono text-sm font-semibold text-berry">
              {project.number}
            </span>

            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-berry sm:text-3xl">
              {project.title}
            </h3>

            <dl className="mt-4 space-y-2.5 text-base leading-relaxed text-ink-muted">
              <div>
                <dt className="inline font-semibold text-ink">
                  {project.whatIsLabel}{' '}
                </dt>
                <dd className="inline">{project.whatIs}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-ink">
                  {project.contributionLabel}{' '}
                </dt>
                <dd className="inline">{project.contribution}</dd>
              </div>
            </dl>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label={`Tecnologias de ${project.title}`}
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-berry/15 bg-petal px-3 py-1 font-mono text-xs font-medium text-berry transition-all duration-200 hover:-translate-y-0.5 hover:border-berry hover:bg-berry hover:text-bg-surface"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Acessar Projeto ${project.title} (abre em nova aba)`}
                  className="btn-curtain-solid group/btn inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 font-mono text-xs font-medium text-bg-surface"
                >
                  <span>Acessar Projeto</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              )}

              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver Código de ${project.title} no GitHub (abre em nova aba)`}
                className="btn-curtain group/btn inline-flex items-center gap-2 rounded-full border border-border bg-bg-surface px-5 py-2.5 font-mono text-xs font-medium text-ink hover:border-berry hover:text-bg-surface"
              >
                <span>Ver Código</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                >
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="preserve-3d lg:col-span-5">
            <div
              aria-hidden="true"
              className="depth-layer-sm overflow-hidden rounded-2xl border border-border bg-bg-page shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-berry/40" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <span className="truncate font-mono text-[11px] text-ink-muted">
                  {project.browserHost}
                </span>
              </div>

              <div className="relative bg-petal/70 p-5 sm:p-6">
                <MinimalFlower className="animate-float-slow pointer-events-none absolute right-3 bottom-3 h-6 w-6 opacity-80" />
                <div className="rounded-xl border border-border bg-bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-berry">
                      {project.number}
                    </span>
                    <span className="h-2 w-12 rounded-full bg-petal" />
                  </div>

                  <p className="mt-4 font-display text-base font-bold leading-snug text-ink">
                    {project.title}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-petal px-2.5 py-0.5 font-mono text-[11px] font-medium text-berry"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>
    </article>
  )
}
