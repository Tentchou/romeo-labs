// Le contenu du portfolio, repris du CV.
// Ici : les clés, les dates, les lieux et les noms d'outils (identiques en français et en anglais).
// Les phrases, elles, sont dans les dictionnaires : work.projects.<key>, career.jobs.<key>, etc.

// `kind` : company (en entreprise), team (projet d'équipe) ou personal.
// `caseStudy` : raconté en trois temps (besoin, travail, résultat), sans capture,
//   car ces applications appartiennent aux clients. Textes : need, did, result.
// `url` (facultatif) : l'adresse du projet en ligne, avec un lien « Voir le site ».
// Sinon : une phrase (text) et, si `images` est donnée, des captures rangées dans public/,
//   chacune avec sa description pour les lecteurs d'écran (alts, dans le même ordre).
//   Plusieurs captures défilent dans une galerie.
export const projects = [
  { key: 'centralAg', kind: 'company', caseStudy: true, year: '2024 – 2025', tags: [] },
  {
    key: 'tradeVault',
    kind: 'company',
    caseStudy: true,
    tags: ['.NET 9', 'SQL Server', 'SignalR', 'Hangfire', 'React', 'Azure', 'Docker'],
  },
  {
    key: 'koriVault',
    kind: 'company',
    caseStudy: true,
    tags: ['.NET', 'React', 'PostgreSQL', 'Keycloak', 'Docker', 'Nginx'],
  },
  {
    key: 'cemacBourse',
    kind: 'personal',
    url: 'https://cemac-bourse-calc.pages.dev',
    images: ['projets/cemac-accueil.jpg', 'projets/cemac-carte.jpg', 'projets/cemac-titres.jpg'],
    tags: ['.NET 10', 'React', 'PostgreSQL', 'Cloudflare'],
  },
  { key: 'mediFind', kind: 'personal', images: ['projets/medifind.jpg'], tags: [] },
  { key: 'veriTicket', kind: 'personal', images: ['projets/veriticket.jpg'], tags: [] },
  { key: 'taches', kind: 'personal', images: ['projets/taches.jpg'], tags: [] },
  { key: 'debugger', kind: 'team', year: '2023 – 2024', tags: ['PHP', 'Laravel', 'MySQL', 'React'] },
]

// `to: null` veut dire « aujourd'hui ». Si `from` et `to` sont égaux, une seule année s'affiche.
export const jobs = [
  { key: 'makeitLead', from: '2025', to: null, place: 'MAKEIT, Douala' },
  { key: 'makeitIntern', from: '2024', to: '2025', place: 'MAKEIT, Douala' },
]

export const schools = [
  {
    key: 'master',
    from: '2025',
    to: '2027',
    place: 'École Nationale Supérieure Polytechnique de Douala (ENSPD)',
  },
  { key: 'licence', from: '2022', to: '2025', place: 'Université de Douala' },
  { key: 'bac', from: '2022', to: '2022', place: 'Lycée Bilingue de Bazou' },
]

export const skillGroups = [
  {
    key: 'design',
    items: ['Clean Architecture', 'Microservices', 'CQRS (MediatR)', 'MVC', 'API REST', 'Security by Design'],
  },
  {
    key: 'backend',
    items: [
      'C#',
      '.NET 8 / 9 / 10',
      'ASP.NET Core',
      'Entity Framework Core',
      'Dapper',
      'Hangfire',
      'QuestPDF',
      'SignalR',
      'PHP / Laravel',
      'Java (Swing)',
    ],
  },
  { key: 'frontend', items: ['React', 'Next.js', 'Vite'] },
  { key: 'data', items: ['SQL Server (T-SQL)', 'PostgreSQL', 'MySQL', 'Supabase'] },
  {
    key: 'cloud',
    items: ['Microsoft Azure', 'Azure DevOps (CI/CD)', 'Docker', 'Nginx', 'Git / GitHub', 'Cloudflare', 'Firebase', 'Cloudinary'],
  },
  { key: 'systems', items: ['Windows', 'Linux'] },
  { key: 'security', items: ['AppSec', 'Keycloak', 'Clerk', 'xUnit'] },
  { key: 'ai', items: ['Claude Code', 'OpenAI Codex'] },
  { key: 'finance', items: ['BVMAC', 'COSUMAF', 'CAA'] },
]
