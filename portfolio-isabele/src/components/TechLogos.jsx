/**
 * Logotipos vetoriais minimalistas para cada tecnologia de "O que eu sei usar".
 */
export function SkillLogo({ skill, className = 'h-5 w-5 shrink-0' }) {
  switch (skill) {
    case 'HTML5 e CSS3':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M4.5 3.5H19.5L18.1 18.2L12 20.5L5.9 18.2L4.5 3.5Z"
            fill="#FDF2F8"
            stroke="#9D174D"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L15 11H9L9.3 14L12 15L14.7 14L14.9 12.5"
            stroke="#9D174D"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'JavaScript (ES6+)':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.5"
            fill="#FDF2F8"
            stroke="#9D174D"
            strokeWidth="1.5"
          />
          <path
            d="M10.5 10.5V15.5C10.5 16.6 9.7 17.2 8.7 17.2C8 17.2 7.5 16.9 7.2 16.4"
            stroke="#9D174D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16.8 11.4C16.4 10.8 15.7 10.5 15 10.5C14 10.5 13.4 11.1 13.4 11.9C13.4 12.8 14.1 13.2 15.2 13.5C16.3 13.8 17 14.3 17 15.4C17 16.4 16.2 17.2 15 17.2C14 17.2 13.3 16.7 12.9 16"
            stroke="#9D174D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'React e Vite':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="#9D174D" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="#9D174D"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#9D174D"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#9D174D"
            strokeWidth="1.4"
          />
        </svg>
      )

    case 'Tailwind CSS':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M7.5 10.5C8.3 7.5 10.2 6 13.2 6C17.2 6 17.7 9 19.7 9.5C21 9.8 22.1 9.3 23 8C22.2 11 20.3 12.5 17.3 12.5C13.3 12.5 12.8 9.5 10.8 9.5C9.5 9.5 8.4 10 7.5 10.5Z"
            fill="#FDF2F8"
            stroke="#9D174D"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M2 16C2.8 13 4.7 11.5 7.7 11.5C11.7 11.5 12.2 14.5 14.2 15C15.5 15.3 16.6 14.8 17.5 13.5C16.7 16.5 14.8 18 11.8 18C7.8 18 7.3 15 5.3 15C4 15 2.9 15.5 2 16Z"
            fill="#FDF2F8"
            stroke="#9D174D"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Git e GitHub':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="7" cy="6" r="2.2" fill="#FDF2F8" stroke="#9D174D" strokeWidth="1.5" />
          <circle cx="7" cy="18" r="2.2" fill="#FDF2F8" stroke="#9D174D" strokeWidth="1.5" />
          <circle cx="17" cy="9" r="2.2" fill="#FDF2F8" stroke="#9D174D" strokeWidth="1.5" />
          <path
            d="M7 8.2V15.8M7 15.8C7 12.5 17 14 17 11.2"
            stroke="#9D174D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Vercel (deploy)':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 4.5L21 19.5H3L12 4.5Z"
            fill="#FDF2F8"
            stroke="#9D174D"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}
