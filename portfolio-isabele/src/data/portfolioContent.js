export const NAV_LINKS = [
  { label: 'Sobre mim', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'O que eu sei usar', href: '#habilidades' },
  { label: 'Contato', href: '#contato' },
]

export const HERO_CONTENT = {
  title: 'Portfólio de Isabele',
  location: 'Osvaldo Cruz - SP',
  scrollLabel: 'Ver portfólio',
}

export const ABOUT_CONTENT = {
  sectionNumber: '01 / Sobre mim',
  sectionTitle: 'Sobre mim',
  initials: 'IF',
  roleLabel: 'Front-end Developer',
  location: 'Osvaldo Cruz - SP',
  photoSrc: '/isa.png',
  photoAlt: 'Retrato de Isabele, estudante de desenvolvimento front-end',
  bio: 'Olá, eu sou Isabele, estudante de desenvolvimento front-end em Osvaldo Cruz - SP. Gosto de construir interfaces limpas, rápidas e fáceis de usar no celular. Recentemente desenvolvi uma landing page de inscrições para eventos que pode ser instalada como aplicativo e participei da criação de um sistema de notificações em equipe. Busco minha primeira oportunidade para aplicar o que venho construindo na prática.',
  pillars: [
    'Foco Mobile-First',
    'Interfaces Rápidas',
    'Código Limpo',
  ],
}

export const PROJECTS = [
  {
    id: 'corrida-noturna-oc',
    number: '01',
    browserHost: 'lp-evento-isabele.vercel.app',
    title: 'Landing page de evento (Corrida Noturna OC)',
    whatIsLabel: 'O que é:',
    whatIs:
      'Página de divulgação e inscrição para um evento, configurada como PWA (Progressive Web App).',
    contributionLabel: 'O que eu fiz:',
    contribution:
      'Estruturei o layout responsivo pensado primeiro para celular, criei o formulário de inscrição e configurei o manifesto para instalação no dispositivo.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    liveUrl: 'https://lp-evento-isabele.vercel.app/',
    codeUrl: 'https://github.com/is4gonzales',
  },
  {
    id: 'sistema-de-notificacoes',
    number: '02',
    browserHost: 'github.com/is4gonzales',
    title: 'Sistema de Notificações (projeto em grupo)',
    whatIsLabel: 'O que é:',
    whatIs: 'Aplicação web para envio e gerenciamento de avisos e alertas.',
    contributionLabel: 'A minha parte:',
    contribution:
      'Criei a interface da lista de notificações e os filtros de leitura.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    codeUrl: 'https://github.com/is4gonzales',
  },
]

export const SKILLS = [
  'HTML5 e CSS3',
  'JavaScript (ES6+)',
  'React e Vite',
  'Tailwind CSS',
  'Git e GitHub',
  'Vercel (deploy)',
]

export const CONTACT = {
  email: 'isabele.firmino@aluno.senai.br',
  github: 'https://github.com/is4gonzales',
}
