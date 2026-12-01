import { useEffect, useRef, useState } from 'react'
import { CONTACT } from '../data/portfolioContent'
import {
  BotanicalBranch,
  GeometricHeart,
  MinimalFlower,
  SubtleSparkle,
} from './BotanicalOrnaments'

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Segue para o fallback abaixo
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  textarea.setSelectionRange(0, text.length)
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    document.body.removeChild(textarea)
  }
}

/**
 * Seção de contato em cartão próprio ocupando a largura total.
 */
export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  async function handleCopyEmail() {
    await copyText(CONTACT.email)
    setCopied(true)
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="preserve-3d relative w-full scroll-mt-28 overflow-hidden rounded-2xl border border-berry/20 bg-bg-page/70 p-6 shadow-md sm:p-8"
    >
      {/* Desenhos espalhados com transparência por todo o fundo */}
      <GeometricHeart className="animate-float-3d pointer-events-none absolute top-5 right-8 h-7 w-7 opacity-25" />
      <MinimalFlower className="animate-float-3d pointer-events-none absolute top-1/2 left-1/3 h-11 w-11 opacity-20" />
      <SubtleSparkle className="animate-float-3d pointer-events-none absolute top-8 left-1/2 h-6 w-6 opacity-25" />
      <BotanicalBranch className="animate-float-3d pointer-events-none absolute right-6 -bottom-4 h-20 w-16 opacity-20" />

      <h2
        id="titulo-contato"
        className="relative z-10 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
      >
        Contato
      </h2>

      <dl className="relative z-10 mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div className="rounded-2xl border border-berry/15 bg-bg-surface/80 p-5 shadow-sm">
          <dt className="font-mono text-xs font-medium text-ink/70">
            E-mail:
          </dt>
          <dd className="mt-2 space-y-3.5">
            <a
              href={`mailto:${CONTACT.email}`}
              className="block break-all font-mono text-sm font-semibold text-berry underline decoration-berry/40 hover:opacity-80 sm:break-normal"
            >
              {CONTACT.email}
            </a>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-berry px-5 py-2.5 font-mono text-xs font-medium text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-berry/90"
              >
                <span aria-live="polite">
                  {copied ? 'E-mail copiado!' : 'Copiar e-mail'}
                </span>
              </button>
            </div>
          </dd>
        </div>

        <div className="rounded-2xl border border-berry/15 bg-bg-surface/80 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <dt className="font-mono text-xs font-medium text-ink/70">
              GitHub:
            </dt>
            <dd className="mt-3">
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de Isabele no GitHub (abre em nova aba)"
                className="group/btn inline-flex max-w-full items-center gap-2 rounded-full bg-berry px-5 py-2.5 font-mono text-xs font-medium text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-berry/90 no-underline"
              >
                <span className="truncate">{CONTACT.github}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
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
            </dd>
          </div>
        </div>
      </dl>
    </section>
  )
}
