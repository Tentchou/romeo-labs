import { useT } from '../i18n/LanguageProvider.jsx'

const src = `${import.meta.env.BASE_URL}romeo.jpg`
// Sur téléphone, un recadrage serré sur le visage, pour qu'il se voie bien dans un petit rond.
const faceSrc = `${import.meta.env.BASE_URL}romeo-visage.jpg`

// Ma photo dans l'accueil, sur grand écran : à droite du titre, dans un cadre
// légèrement incliné, posé sur un second cadre de la couleur d'accent.
export function Portrait() {
  const { t } = useT()

  return (
    <div
      className="rise relative hidden w-72 shrink-0 lg:block"
      style={{ animationDelay: '320ms' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -rotate-3 rounded-3xl border-2 border-accent"
      />
      <img
        src={src}
        alt={t.hero.photoAlt}
        width="384"
        height="480"
        fetchPriority="high"
        className="relative aspect-[4/5] w-full rotate-2 rounded-3xl border border-line object-cover"
      />
    </div>
  )
}

// Sur téléphone : le visage, en petit et rond, au-dessus du titre.
export function PortraitSmall() {
  const { t } = useT()

  return (
    <img
      src={faceSrc}
      alt={t.hero.photoAlt}
      width="240"
      height="240"
      className="rise mb-6 size-20 rounded-full border-2 border-accent object-cover lg:hidden"
    />
  )
}
