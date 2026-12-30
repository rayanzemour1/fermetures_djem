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
  return 8 + borne(window.scrollY / Math.max(220, haut - 40)) * 92
}

// plus bas dans la page : fermé quand le cadre arrive, ouvert quand il atteint le milieu de l'écran
export const sOuvre = (el) => {
  const { top, height } = el.getBoundingClientRect()
  const centre = (top + height / 2) / window.innerHeight
  return 8 + borne((centre - 0.55) / 0.4) * 92
}

function Decor({ children }) {
  return (
    <svg viewBox="0 0 500 440" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b68b0" /><stop offset=".62" stopColor="#aeb6e2" /><stop offset="1" stopColor="#f8e2b4" />
        </linearGradient>
      </defs>
      <rect width="500" height="440" fill="url(#ciel)" />
      {children}
    </svg>
  )
}

export function Volet() {
  return (
    <>
      <Decor>
        <circle cx="335" cy="200" r="42" fill="#f4bd55" />
        <path d="M0 440 V300 H60 V245 H135 V330 H185 V215 H262 V300 H320 V262 H405 V318 H440 V232 H500 V440 Z" fill="#2c3670" />
        <path fill="#f4bd55" d="M78 268h14v18H78zM104 268h14v18h-14zM204 240h14v18h-14zM232 240h14v18h-14zM204 278h14v18h-14zM340 284h14v18h-14zM460 258h14v18h-14z" />
      </Decor>
      <div className="battants"><i /><i /></div>
      <div className="coffre" />
      <div className="tablier" />
    </>
  )
}

export function Portail() {
  return (
    <>
      <Decor>
        <circle cx="390" cy="90" r="34" fill="#f4bd55" />
        <path d="M110 330 V190 L250 100 L390 190 V330 Z" fill="#f4f6ff" />
        <path d="M95 198 L250 98 L405 198" fill="none" stroke="#2c3670" strokeWidth="18" />
        <path d="M225 330 V255 H275 V330 Z" fill="#2c3670" />
        <path fill="#f4bd55" d="M145 225h48v42h-48zM307 225h48v42h-48z" />
        <rect y="330" width="500" height="110" fill="#8f97bd" />
        <path d="M225 330 L150 440 H350 L275 330 Z" fill="#c9cde0" />
      </Decor>
      <div className="passage"><i /><i /></div>
      <div className="pilier" /><div className="pilier droit" />
    </>
  )
}

export function Rideau() {
  return (
    <>
      <Decor>
        <rect width="500" height="440" fill="#e9ebf5" />
        <rect y="392" width="500" height="48" fill="#8f97bd" />
        <rect x="45" y="100" width="410" height="292" fill="#fdf0d2" />
        <path d="M45 225 H190 M45 305 H190 M310 225 H455 M310 305 H455" stroke="#2c3670" strokeWidth="6" />
        <path fill="#2c3670" d="M65 188h26v34H65zM105 198h40v24h-40zM70 270h50v32H70zM135 262h30v40h-30zM335 195h44v27h-44zM395 185h28v37h-28zM345 275h24v27h-24zM385 265h48v37h-48z" />
        <path d="M200 392 V150 H300 V392" fill="none" stroke="#2c3670" strokeWidth="10" />
        <path d="M282 260 V292" stroke="#f4bd55" strokeWidth="8" strokeLinecap="round" />
      </Decor>
      <div className="enseigne">Ouvert</div>
      <div className="rideau"><div className="lames" /></div>
    </>
  )
}
