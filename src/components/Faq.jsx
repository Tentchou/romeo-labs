import { Plus } from 'lucide-react'
import { useT } from '../i18n/LanguageProvider.jsx'
import { Section } from './Section.jsx'

// Les clés des questions dans les dictionnaires (faq.items.<clé>.q et .a), dans l'ordre d'affichage.
const questions = ['price', 'time', 'beginner', 'idea', 'security', 'after', 'remote']

// Les questions fréquentes : on touche une question pour lire la réponse.
// <details> marche sans JavaScript, au clavier et avec un lecteur d'écran.
export function Faq() {
  const { t } = useT()

  return (
    <Section id="questions" title={t.faq.title} intro={t.faq.intro}>
      <div className="border-b border-line">
        {questions.map((key) => (
          <details key={key} className="group border-t border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {t.faq.items[key].q}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-accent-text transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="max-w-2xl pb-5 text-ink-soft">{t.faq.items[key].a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
