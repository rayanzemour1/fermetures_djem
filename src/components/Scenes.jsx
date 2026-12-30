import { useEffect, useRef } from 'react'

/* Cadre animé : --ferme (8 = ouvert, 100 = fermé) suit le défilement, lissé image par image.
   calcul(el) rend la valeur voulue selon la place du cadre à l'écran. */
export function Cadre({ calcul, nom, children }) {
  const cadre = useRef(null)

  useEffect(() => {
    const el = cadre.current
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cible = calcul(el), actuel = cible, image = 0

    const poser = () => el.style.setProperty('--ferme', actuel.toFixed(2))
    const dessiner = () => {
      actuel += (cible - actuel) * (doux ? 0.12 : 1)
      if (Math.abs(cible - actuel) < 0.05) actuel = cible
      poser()
      image = actuel === cible ? 0 : requestAnimationFrame(dessiner)
    }
    const suivre = () => {
      cible = calcul(el)
      if (!image) image = requestAnimationFrame(dessiner)
    }
    poser()
    window.addEventListener('scroll', suivre, { passive: true })
    window.addEventListener('resize', suivre)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', suivre)
      window.removeEventListener('resize', suivre)
    }
  }, [calcul])

  return (
    <div className="verre fenetre" ref={cadre} role="img" aria-label={nom}>
      <div className="baie">{children}</div>
    </div>
  )
}

const borne = (v) => Math.min(1, Math.max(0, v))

// accueil : ouvert en haut de page, fermé avant que le cadre ne quitte l'écran
export const seFerme = (el) => {
  const haut = el.getBoundingClientRect().top + window.scrollY
  return 8 + borne(window.scrollY / Math.max(360, haut + 260)) * 92
}

// immeubles : position, largeur, hauteur
const ville = [[0, 120, 130], [120, 90, 190], [210, 110, 95], [320, 100, 160], [420, 130, 70], [550, 90, 120], [640, 120, 80], [760, 100, 175], [860, 130, 105], [990, 90, 210], [1080, 160, 140]]

export function Volet() {
  return (
    <>
      <svg viewBox="0 0 1240 720" preserveAspectRatio="xMidYMax slice">
        <circle cx="815" cy="505" r="44" fill="#f4bd55" />
        {ville.map(([x, l, h]) => (
          <g key={x}>
            <rect x={x} y={720 - h} width={l} height={h} fill="#2c3670" />
            {h > 100 && <path fill="#f4bd55" d={`M${x + 22} ${744 - h}h14v18h-14zM${x + 50} ${744 - h}h14v18h-14zM${x + 22} ${782 - h}h14v18h-14z`} />}
          </g>
        ))}
      </svg>
      <div className="battants"><i /><i /></div>
      <div className="coffre" />
      <div className="tablier" />
    </>
  )
}
