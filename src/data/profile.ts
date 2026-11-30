import type { Lang } from '../i18n/ui';

const shared = {
  name: 'Nicolás Giménez',
  nickname: 'Tuty',
  email: 'nicolasgimenezgg@gmail.com',
  social: [
    { label: 'GitHub', url: 'https://github.com/NicolasG143' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nicolasgimenezgg' },
  ],
};

export const stack = [
  'TypeScript',
  'JavaScript',
  'Rust',
  'React',
  'Next.js',
  'Astro',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'Hono',
  'PostgreSQL',
  'Drizzle ORM',
  'Cloudflare',
  'NGINX',
  'Git',
];

const localized = {
  es: {
    role: 'Software Engineer full-stack',
    location: 'Buenos Aires, Argentina',
    cv: '/cv/Gustavo-Nicolas-Gimenez-CV-ES.pdf',
    skills: [
      { group: 'Tecnologías', items: stack },
      { group: 'Idiomas', items: ['Español (nativo)', 'Inglés (B2)'] },
    ],
  },
  en: {
    role: 'full-stack Software Engineer',
    location: 'Buenos Aires, Argentina',
    cv: '/cv/Gustavo-Nicolas-Gimenez-CV-EN.pdf',
    skills: [
      { group: 'Technologies', items: stack },
      { group: 'Languages', items: ['Spanish (native)', 'English (B2)'] },
    ],
  },
} satisfies Record<Lang, unknown>;

export const getProfile = (lang: Lang) => ({ ...shared, ...localized[lang] });

export const yearRange = (start: number, end: number) => (start === end ? `${start}` : `${start}–${end}`);
