import { SKILLS } from '../data/portfolioContent'
import {
  BotanicalBranch,
  GeometricHeart,
  MinimalFlower,
  SubtleSparkle,
} from './BotanicalOrnaments'

function SkillLogo({ skill }) {
  const lower = skill.toLowerCase()

  if (lower.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path
          fill="#FFF"
          d="M12 6H7.5l.4 4.5H12v3l-2.5-.7-.2-1.8H6.8l.4 4L12 16.5l4.8-1.5.6-6.5H12V6z"
        />
      </svg>
    )
  }

  if (lower.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <text
          x="6.5"
          y="17.5"
          fill="#18181B"
          fontSize="10"
          fontWeight="bold"
          fontFamily="monospace"
        >
          JS
        </text>
      </svg>
    )
  }

  if (lower.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#0284C7" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0284C7" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#0284C7"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#0284C7"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  if (lower.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#06B6D4"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
        />
      </svg>
    )
  }

  if (lower.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path
          fill="#18181B"
          d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <path fill="#18181B" d="M12 4L22 20H2L12 4Z" />
    </svg>
  )
}

/**
 * Lista de tecnologias ocupando a largura total do cartão próprio, com logos e ornamentos no fundo.
 */
export function SkillsSection() {
  return (
    <section
      id="habilidades"
      aria-labelledby="titulo-habilidades"
      className="preserve-3d relative scroll-mt-28 w-full"
    >
      {/* Desenhos espalhados com transparência por todo o fundo */}
      <SubtleSparkle className="animate-float-3d pointer-events-none absolute top-1 right-6 h-6 w-6 opacity-30" />
      <GeometricHeart className="animate-float-3d pointer-events-none absolute top-1/2 left-1/4 h-9 w-9 opacity-20" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute top-1/3 right-1/3 h-10 w-10 opacity-20" />
      <BotanicalBranch className="animate-float-3d pointer-events-none absolute right-8 bottom-0 h-18 w-16 opacity-20" />

      <div className="relative z-10 flex items-center gap-2.5">
        <h2
          id="titulo-habilidades"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          O que eu sei usar
        </h2>
        <MinimalFlower className="animate-float-3d pointer-events-none h-6 w-6" />
      </div>

      <ul className="relative z-10 mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((skill, index) => (
          <li
            key={skill}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-bg-page/80 px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-berry hover:bg-accent-light/50 hover:shadow-md"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <SkillLogo skill={skill} />
              <span className="truncate font-mono text-xs font-medium text-ink transition-colors duration-200 group-hover:text-berry sm:text-sm">
                {skill}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="font-mono text-xs text-ink/50 transition-colors duration-200 group-hover:text-berry shrink-0"
            >
              0{index + 1}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
