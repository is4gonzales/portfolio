import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/portfolioContent'
import { PinkDino } from './BotanicalOrnaments'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [dinoError, setDinoError] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? 'border-berry/20 bg-bg-page/75 backdrop-blur-md shadow-sm'
          : 'border-berry/15 bg-bg-page'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <a
          href="#topo"
          className="font-display text-xl font-extrabold tracking-tight text-ink no-underline transition-opacity duration-200 hover:opacity-75"
        >
          Isabele
        </a>

        <a
          href="#contato"
          className="rounded-full bg-berry px-4 py-2 font-mono text-xs font-medium text-white shadow-sm hover:bg-berry/90 md:order-3 sm:px-5 no-underline"
        >
          Entrar em contato
        </a>

        <nav aria-label="Navegação principal" className="w-full md:order-2 md:w-auto">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 md:justify-center md:gap-x-12">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="border-b-2 border-dashed border-berry/60 pb-1 text-sm font-semibold text-berry transition-all duration-200 hover:border-solid hover:border-berry hover:opacity-80 no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative h-11 w-full overflow-hidden">
        <div className="dino-runner">
          <div className="dino-waddle">
            {!dinoError ? (
              <img
                src="/dino-rosa.png"
                alt=""
                onError={() => setDinoError(true)}
                className="h-10 w-auto object-contain select-none"
              />
            ) : (
              <PinkDino className="h-10 w-12" />
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
