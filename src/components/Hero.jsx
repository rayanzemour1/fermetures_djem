import { useEffect, useRef, useState } from 'react'

const scenes = [
  ['volet', 'Fenêtres et volets'],
  ['portail', 'Portails'],
  ['rideau', 'Rideaux métalliques'],
]

export default function Hero() {
  const fenetre = useRef(null)
  const [scene, setScene] = useState('volet')
  const [libre, setLibre] = useState(true) // défilement des scènes, tant que le visiteur n'a rien choisi

  useEffect(() => {
    if (!libre || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      if (window.scrollY > 40 || document.hidden) return
      setScene((s) => scenes[(scenes.findIndex(([id]) => id === s) + 1) % scenes.length][0])
    }, 5500)
    return () => clearInterval(t)
  }, [libre])

  // la fermeture suit le défilement, lissée image par image ; la page, elle, défile normalement
  useEffect(() => {
    const el = fenetre.current
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cible = 8, actuel = 8, image = 0

    const dessiner = () => {
      actuel += (cible - actuel) * (doux ? 0.12 : 1)
      if (Math.abs(cible - actuel) < 0.05) actuel = cible
      el.style.setProperty('--ferme', actuel.toFixed(2))
      image = actuel === cible ? 0 : requestAnimationFrame(dessiner)
    }
    const suivre = () => {
      // fermé avant que le cadre ne quitte l'écran
      const haut = el.getBoundingClientRect().top + window.scrollY
      const course = Math.max(220, haut - 40)
      cible = 8 + Math.min(1, Math.max(0, window.scrollY / course)) * 92
      if (!image) image = requestAnimationFrame(dessiner)
    }
    suivre()
    window.addEventListener('scroll', suivre, { passive: true })
    window.addEventListener('resize', suivre)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', suivre)
      window.removeEventListener('resize', suivre)
    }
  }, [])

  return (
    <section id="accueil" className="page accueil">
      <div>
        <h1>Toutes vos fermetures, chez vous comme au travail.</h1>
        <p>
          Fermetures Djem installe, motorise et dépanne les fermetures des particuliers et des professionnels
          en Île-de-France : volets, fenêtres, portails, rideaux métalliques, garde-corps et barrières.
        </p>
        <div className="boutons">
          <a className="btn btn-or" href="#contact">Demander un devis gratuit</a>
          <a className="btn btn-verre" href="#services">Découvrir nos services</a>
        </div>
      </div>

      <div className="verre fenetre" ref={fenetre}>
        <div className="baie" key={scene} aria-hidden="true">
          {scene === 'volet' && <Volet />}
          {scene === 'portail' && <Portail />}
          {scene === 'rideau' && <Rideau />}
        </div>
        <div className="onglets" role="group" aria-label="Choisir l'animation">
          {scenes.map(([id, nom]) => (
            <button key={id} aria-pressed={scene === id} onClick={() => { setScene(id); setLibre(false) }}>{nom}</button>
          ))}
        </div>
      </div>
    </section>
  )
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

function Volet() {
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

function Portail() {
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

function Rideau() {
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
