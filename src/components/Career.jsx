import { Download } from 'lucide-react'
import { config } from '../config.js'
import { useT } from '../i18n/LanguageProvider.jsx'
import { isFilled } from '../links.js'
import { jobs, schools } from '../portfolio.js'
import { Button } from './Button.jsx'
import { Section } from './Section.jsx'

// Une liste datée : les années à gauche, en chiffres fixes ; le titre et le lieu à droite.
function Timeline({ heading, items, texts, now }) {
  return (
    <div>
      <h3 className="font-mono text-sm font-medium tracking-wide text-ink-soft uppercase">
        {heading}
      </h3>
      <ol className="mt-4 border-b border-line">
        {items.map(({ key, from, to, place }) => (
          <li
            key={key}
            className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[11rem_1fr]"
          >
            <p className="font-mono text-base font-medium text-accent-text">
              {from === to ? from : `${from} – ${to ?? now}`}
            </p>
            <div>
              <p className="text-lg leading-snug font-semibold">{texts[key].title}</p>
              <p className="mt-1 text-ink-soft">{place}</p>
              {texts[key].text && <p className="mt-2 text-ink-soft">{texts[key].text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Le parcours : l'expérience, la formation, puis le bouton pour télécharger le CV.
export function Career() {
  const { t } = useT()
  const cvHref = `${import.meta.env.BASE_URL}${config.cvFile}`

  return (
    <Section id="parcours" title={t.career.title} intro={t.career.intro}>
      <div className="flex flex-col gap-12">
        <Timeline
          heading={t.career.experienceTitle}
          items={jobs}
          texts={t.career.jobs}
          now={t.career.now}
        />
        <Timeline
          heading={t.career.educationTitle}
          items={schools}
          texts={t.career.schools}
          now={t.career.now}
        />
        {isFilled(config.cvFile) && (
          <div>
            <Button icon={Download} variant="secondary" href={cvHref} external>
              {t.career.cv}
            </Button>
          </div>
        )}
      </div>
    </Section>
  )
}
