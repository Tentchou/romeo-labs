import { ArrowUpRight } from 'lucide-react'
import { useT } from '../i18n/LanguageProvider.jsx'
import { projects } from '../portfolio.js'
import { Gallery } from './Gallery.jsx'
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

// Un projet à moi : les captures (s'il y en a), puis le titre et une phrase.
function Project({ project }) {
  const { t } = useT()
  const texts = t.work.projects[project.key]

  return (
    <li className="border-t border-ink pt-5">
      {project.images && <Gallery images={project.images} alts={texts.alts} title={texts.title} />}
      <Meta kind={project.kind} year={project.year} />
      <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight">
        {texts.title}
      </h3>
      <p className="mt-2 text-ink-soft">{texts.text}</p>
      <Tags tags={project.tags} />
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          {t.work.visit}
          <ArrowUpRight aria-hidden="true" className="size-5" />
          <span className="sr-only">{t.common.newTab}</span>
        </a>
      )}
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
