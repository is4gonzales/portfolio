/**
 * Ramo botânico delicado de linha fina com folhas sálvia e botão framboesa.
 */
export function BotanicalBranch({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 112"
      fill="none"
      className={className}
    >
      <path
        d="M16 98C28 76 42 52 72 20"
        stroke="#84A98C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 74C22 68 18 58 22 50C31 52 36 62 32 74Z"
        stroke="#84A98C"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FAF8F6"
      />
      <path
        d="M44 56C55 54 64 59 66 67C56 70 46 66 44 56Z"
        stroke="#84A98C"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FAF8F6"
      />
      <path
        d="M54 41C45 36 42 26 47 19C55 22 58 31 54 41Z"
        stroke="#84A98C"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FAF8F6"
      />
      <path
        d="M72 20C74 13 80 10 86 12C85 19 80 23 72 20Z"
        stroke="#9D174D"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FDF2F8"
      />
      <circle cx="67" cy="29" r="2.5" fill="#F472B6" />
    </svg>
  )
}

/**
 * Flor minimalista de cinco pétalas em traço fino.
 */
export function MinimalFlower({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <circle
        cx="16"
        cy="8.5"
        r="3.2"
        stroke="#9D174D"
        strokeWidth="1.5"
        fill="#FDF2F8"
      />
      <circle
        cx="23.1"
        cy="13.7"
        r="3.2"
        stroke="#9D174D"
        strokeWidth="1.5"
        fill="#FDF2F8"
      />
      <circle
        cx="20.4"
        cy="22.1"
        r="3.2"
        stroke="#9D174D"
        strokeWidth="1.5"
        fill="#FDF2F8"
      />
      <circle
        cx="11.6"
        cy="22.1"
        r="3.2"
        stroke="#9D174D"
        strokeWidth="1.5"
        fill="#FDF2F8"
      />
      <circle
        cx="8.9"
        cy="13.7"
        r="3.2"
        stroke="#9D174D"
        strokeWidth="1.5"
        fill="#FDF2F8"
      />
      <circle
        cx="16"
        cy="16"
        r="2.6"
        fill="#F472B6"
        stroke="#9D174D"
        strokeWidth="1.2"
      />
    </svg>
  )
}

/**
 * Coração geométrico delicado em traço fino.
 */
export function GeometricHeart({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <path
        d="M14 23.5L5.4 15.1C3.2 12.9 3.2 9.3 5.4 7.1C7.6 4.9 11.1 5 13.3 7.2L14 7.9L14.7 7.2C16.9 5 20.4 4.9 22.6 7.1C24.8 9.3 24.8 12.9 22.6 15.1L14 23.5Z"
        stroke="#9D174D"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FDF2F8"
      />
    </svg>
  )
}

/**
 * Estrela de quatro pontas em traço fino.
 */
export function SubtleSparkle({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2.5L14.1 9.9L21.5 12L14.1 14.1L12 21.5L9.9 14.1L2.5 12L9.9 9.9L12 2.5Z"
        stroke="#F472B6"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="#FDF2F8"
      />
    </svg>
  )
}

/**
 * Laço / arabesco fluido de linha fina para compor cantos e molduras.
 */
export function RibbonLoop({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 56"
      fill="none"
      className={className}
    >
      <path
        d="M6 42C18 42 28 14 44 14C56 14 60 32 48 34C38 35.5 34 22 44 16C56 9 72 16 82 32"
        stroke="#F472B6"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="82" cy="32" r="2.2" fill="#9D174D" />
    </svg>
  )
}

/**
 * Dinossauro rosa fofinho estilo chibi (fallback decorativo para /dino-rosa.png).
 */
export function PinkDino({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 44"
      fill="none"
      className={className}
    >
      {/* Sombra suave nos pés */}
      <ellipse cx="24" cy="40" rx="13" ry="2.2" fill="#9D174D" fillOpacity="0.16" />

      {/* Plaquinhas arredondadas nas costas */}
      <circle cx="17" cy="9" r="3.2" fill="#F472B6" stroke="#9D174D" strokeWidth="1.4" />
      <circle cx="12" cy="14" r="3" fill="#F472B6" stroke="#9D174D" strokeWidth="1.4" />
      <circle cx="9.5" cy="20.5" r="2.7" fill="#F472B6" stroke="#9D174D" strokeWidth="1.4" />
      <circle cx="8" cy="26.5" r="2.3" fill="#F472B6" stroke="#9D174D" strokeWidth="1.4" />

      {/* Corpo gordinho e cauda fofa */}
      <path
        d="M6 31.5C6 29.5 8.5 28.5 11.5 26C12 18 15 8.5 24.5 8.5C32.5 8.5 39 12.8 39 18.8C39 22.8 35.8 25.5 31.5 26C32.5 29 32.2 33 30.5 36.5C30.3 37.8 29.2 38.5 27.6 38.5C26 38.5 25 37.6 25 36.2V35.2H20.5V36.5C20.5 37.8 19.5 38.5 17.8 38.5C16.2 38.5 15.2 37.5 15.4 36.2C10.5 35.8 6 33.8 6 31.5Z"
        fill="#FBCFE8"
        stroke="#9D174D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Barriguinha creme */}
      <path
        d="M25.5 25C29 26.2 30.2 30.2 28.8 34.5C26.5 35 23.8 35 21.8 34.5C21.2 30.4 22.4 26.2 25.5 25Z"
        fill="#FFFBF9"
      />

      {/* Bracinho fofo */}
      <path
        d="M29.5 27.5C32 27.2 33.6 28.5 33 30C32.4 31.4 30.2 31.2 28.8 29.8"
        fill="#FBCFE8"
        stroke="#9D174D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Olho grande kawaii com dois brilhos */}
      <circle cx="30.5" cy="16.2" r="3" fill="#111111" />
      <circle cx="31.4" cy="15.2" r="1.05" fill="#FFFFFF" />
      <circle cx="29.6" cy="17.2" r="0.5" fill="#FFFFFF" />

      {/* Bochecha rosada e sorrisinho */}
      <ellipse cx="27" cy="20" rx="2.4" ry="1.3" fill="#F472B6" fillOpacity="0.65" />
      <path
        d="M33.2 20.5C34.4 21.5 36 21.2 36.8 20"
        stroke="#9D174D"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
