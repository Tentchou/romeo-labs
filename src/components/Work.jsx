import { useT } from '../i18n/LanguageProvider.jsx'
import { projects } from '../portfolio.js'
import { Section } from './Section.jsx'

// Au-dessus du titre : le contexte (en entreprise, en équipe…) et l'année.
function Meta({ kind, year }) {
  const { t } = useT()
  return (
    <p className="font-mono text-sm font-medium tracking-wide text-accent-text uppercase">
      {[t.work[kind], year].filter(Boolean).join(' · ')}
    </p>
  )
}

function Tags({ tags }) {
  if (tags.length === 0) return null
  return <p className="mt-4 font-mono text-sm text-ink-soft">{tags.join(' · ')}</p>
}

// Une étude de cas : le besoin, ce que j'ai fait, le résultat. Pleine largeur.
function CaseStudy({ project }) {
  const { t } = useT()
  const texts = t.work.projects[project.key]
  const parts = [
    { label: t.work.caseNeed, text: texts.need },
    { label: t.work.caseDid, text: texts.did },
    { label: t.work.caseResult, text: texts.result },
  ]

  return (
    <li className="border-t border-ink pt-5 md:col-span-2">
      <Meta kind={project.kind} year={project.year} />
      <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
        {texts.title}
      </h3>
      <dl className="mt-5 border-b border-line">
        {parts.map(({ label, text }) => (
          <div
            key={label}
            className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[10rem_1fr]"
          >
            <dt className="font-semibold">{label}</dt>
            <dd className="text-ink-soft">{text}</dd>
          </div>
        ))}
      </dl>
      <Tags tags={project.tags} />
    </li>
  )
}

// Un projet à moi : la capture (s'il y en a une), puis le titre et une phrase.
function Project({ project }) {
  const { t } = useT()
  const texts = t.work.projects[project.key]

  return (
    <li className="border-t border-ink pt-5">
      {project.image && (
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={texts.alt}
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
          className="mb-5 aspect-video w-full rounded-card border border-line object-cover object-top"
        />
      )}
      <Meta kind={project.kind} year={project.year} />
      <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight">
        {texts.title}
      </h3>
      <p className="mt-2 text-ink-soft">{texts.text}</p>
      <Tags tags={project.tags} />
    </li>
  )
}

// Les réalisations : d'abord les études de cas (en entreprise), puis mes projets
// en deux colonnes sur grand écran, chacun posé sur un trait fin.
export function Work() {
  const { t } = useT()

  return (
    <Section id="realisations" title={t.work.title} intro={t.work.intro}>
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {projects.map((project) =>
          project.caseStudy ? (
            <CaseStudy key={project.key} project={project} />
          ) : (
            <Project key={project.key} project={project} />
          ),
        )}
      </ul>
    </Section>
  )
}
