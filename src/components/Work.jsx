import { useT } from '../i18n/LanguageProvider.jsx'
import { projects } from '../portfolio.js'
import { Section } from './Section.jsx'

// Les réalisations : deux colonnes sur grand écran, chacune posée sur un trait fin.
// Au-dessus du titre : le contexte (en entreprise, en équipe…) et l'année ;
// en dessous : les outils utilisés, quand le CV les nomme.
export function Work() {
  const { t } = useT()

  return (
    <Section id="realisations" title={t.work.title} intro={t.work.intro}>
      <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
        {projects.map(({ key, kind, year, tags }) => (
          <li key={key} className="border-t border-ink pt-5">
            <p className="font-mono text-sm font-medium tracking-wide text-accent-text uppercase">
              {[t.work[kind], year].filter(Boolean).join(' · ')}
            </p>
            <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight">
              {t.work.projects[key].title}
            </h3>
            <p className="mt-2 text-ink-soft">{t.work.projects[key].text}</p>
            {tags.length > 0 && (
              <p className="mt-3 font-mono text-sm text-ink-soft">{tags.join(' · ')}</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
