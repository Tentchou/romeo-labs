import { useT } from '../i18n/LanguageProvider.jsx'
import { skillGroups } from '../portfolio.js'
import { Section } from './Section.jsx'

// Les compétences, en tableau sans cadre : le domaine à gauche, les outils à droite.
export function Skills() {
  const { t } = useT()

  return (
    <Section id="competences" title={t.skills.title} intro={t.skills.intro}>
      <dl className="border-b border-line">
        {skillGroups.map(({ key, items }) => (
          <div
            key={key}
            className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr]"
          >
            <dt className="font-semibold">{t.skills.groups[key]}</dt>
            <dd className="font-mono text-base text-ink-soft">{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
