// Le contenu du portfolio, repris du CV.
// Ici : les clés, les dates, les lieux et les noms d'outils (identiques en français et en anglais).
// Les phrases, elles, sont dans les dictionnaires : work.projects.<key>, career.jobs.<key>, etc.

// `kind` : company (en entreprise), team (projet d'équipe) ou personal.
// `caseStudy` : raconté en trois temps (besoin, travail, résultat), sans capture,
//   car ces applications appartiennent aux clients. Textes : need, did, result.
// Sinon : une phrase (text) et, si `images` est donnée, des captures rangées dans public/,
//   chacune avec sa description pour les lecteurs d'écran (alts, dans le même ordre).
//   Plusieurs captures défilent dans une galerie.
export const projects = [
  { key: 'centralAg', kind: 'company', caseStudy: true, year: '2024 – 2025', tags: [] },
  {
    key: 'tradeVault',
    kind: 'company',
    caseStudy: true,
    tags: ['.NET 8 / 9', 'Azure', 'Docker', 'SignalR', 'Firebase', 'Clerk'],
  },
  {
    key: 'koriVault',
    kind: 'company',
    caseStudy: true,
    tags: ['.NET Core', 'React', 'Keycloak', 'PostgreSQL'],
  },
  {
    key: 'cemacBourse',
    kind: 'personal',
    images: ['projets/cemac-accueil.jpg', 'projets/cemac-carte.jpg', 'projets/cemac-titres.jpg'],
    tags: ['.NET 10', 'React', 'PostgreSQL', 'Cloudflare'],
  },
  { key: 'mediFind', kind: 'personal', images: ['projets/medifind.jpg'], tags: [] },
  { key: 'veriTicket', kind: 'personal', images: ['projets/veriticket.jpg'], tags: [] },
  { key: 'taches', kind: 'personal', images: ['projets/taches.jpg'], tags: [] },
  { key: 'debugger', kind: 'team', year: '2023 – 2024', tags: ['PHP', 'Laravel', 'React'] },
]

// `to: null` veut dire « aujourd'hui ».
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
]

export const skillGroups = [
  { key: 'design', items: ['Clean Architecture', 'MVC', 'CQRS (MediatR)'] },
  {
    key: 'backend',
    items: ['C#', '.NET 8 / 9', 'ASP.NET Core', 'Entity Framework Core', 'Dapper', 'PHP / Laravel', 'SignalR'],
  },
  { key: 'frontend', items: ['React', 'Next.js'] },
  { key: 'data', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Supabase'] },
  { key: 'cloud', items: ['Microsoft Azure', 'Azure DevOps', 'Docker', 'Git / GitHub', 'Cloudflare', 'Firebase', 'Cloudinary'] },
  { key: 'security', items: ['AppSec', 'Security by Design', 'Keycloak', 'Clerk'] },
  { key: 'finance', items: ['BVMAC', 'COSUMAF'] },
]
