import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { fill } from '../i18n/fill.js'
import { useT } from '../i18n/LanguageProvider.jsx'

// Temps d'affichage de chaque capture, en millisecondes.
const DELAY = 5000

const frame = 'aspect-video w-full rounded-card border border-line object-cover object-top'
const iconButton =
  'inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line text-ink hover:bg-ink/5'

// Les captures d'un projet, au même format que les autres (16/9).
// Une seule capture : une simple image.
// Plusieurs : une seule est visible à la fois. Elles défilent seules toutes les 5 secondes,
// et on peut aussi changer d'image avec les flèches ou les points.
// Le défilement s'arrête quand la souris ou le clavier est dessus, avec le bouton pause,
// et ne démarre jamais si l'appareil demande moins de mouvement.
export function Gallery({ images, alts, title }) {
  const { t } = useT()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const ref = useRef(null)
  const count = images.length
  const playing = count > 1 && !paused && !reducedMotion

  // Ne défile que lorsque la galerie est à l'écran.
  useEffect(() => {
    if (count < 2 || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [count])

  useEffect(() => {
    if (!playing || hovered || !visible) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), DELAY)
    return () => clearTimeout(timer)
  }, [playing, hovered, visible, index, count])

  const src = (image) => `${import.meta.env.BASE_URL}${image}`

  if (count === 1) {
    return (
      <img
        src={src(images[0])}
        alt={alts[0]}
        width="1200"
        height="675"
        loading="lazy"
        decoding="async"
        className={`mb-5 ${frame}`}
      />
    )
  }

  const go = (step) => setIndex((i) => (i + step + count) % count)

  return (
    <div
      ref={ref}
      role="region"
      aria-roledescription={t.work.gallery.role}
      aria-label={fill(t.work.gallery.label, { title })}
      className="mb-5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false)
      }}
    >
      {/* Les captures sont posées les unes sur les autres ; seule la capture choisie est visible. */}
      <div className="relative aspect-video">
        {images.map((image, i) => (
          <img
            key={image}
            src={src(image)}
            alt={alts[i]}
            aria-hidden={i !== index}
            width="1200"
            height="675"
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full ${frame} transition-opacity duration-500 ease-out motion-reduce:transition-none ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Annonce le changement d'image aux lecteurs d'écran, sauf pendant le défilement seul. */}
      <p aria-live={playing ? 'off' : 'polite'} className="sr-only">
        {fill(t.work.gallery.position, { n: index + 1, total: count })}
      </p>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          className={iconButton}
          aria-label={t.work.gallery.previous}
          onClick={() => go(-1)}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          className={iconButton}
          aria-label={t.work.gallery.next}
          onClick={() => go(1)}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>

        {/* Un point par capture : le point plein montre la capture visible. */}
        <div className="flex flex-1 justify-center">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              aria-label={fill(t.work.gallery.show, { n: i + 1, total: count })}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`size-2.5 rounded-full transition-colors motion-reduce:transition-none ${
                  i === index ? 'bg-accent-text' : 'bg-line'
                }`}
              />
            </button>
          ))}
        </div>

        {!reducedMotion && (
          <button
            type="button"
            className={iconButton}
            aria-label={paused ? t.work.gallery.play : t.work.gallery.pause}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <Play aria-hidden="true" className="size-5" />
            ) : (
              <Pause aria-hidden="true" className="size-5" />
            )}
          </button>
        )}
      </div>
    </div>
  )
}
