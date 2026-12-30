import { useEffect, useRef } from 'react'

export default function Hero() {
  const fenetre = useRef(null)

  // le rideau suit le défilement, lissé image par image ; la page, elle, défile normalement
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
      // fermé avant que la fenêtre ne quitte l'écran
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
        <h1>Toutes vos fermetures professionnelles.</h1>
        <p>
          Fermetures Djem installe, motorise et dépanne les fermetures des commerces, entreprises et sites
          industriels en Île-de-France : rideaux, volets, portes, portails, fenêtres, garde-corps et barrières.
        </p>
        <div className="boutons">
          <a className="btn btn-or" href="#contact">Demander un devis gratuit</a>
          <a className="btn btn-verre" href="#services">Découvrir nos services</a>
        </div>
      </div>

      <div className="verre fenetre" ref={fenetre}>
        <div className="baie">
          <svg viewBox="0 0 500 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5b68b0" /><stop offset=".62" stopColor="#aeb6e2" /><stop offset="1" stopColor="#f8e2b4" />
              </linearGradient>
            </defs>
            <rect width="500" height="440" fill="url(#ciel)" />
            <circle cx="335" cy="200" r="42" fill="#f4bd55" />
            <path d="M0 440 V300 H60 V245 H135 V330 H185 V215 H262 V300 H320 V262 H405 V318 H440 V232 H500 V440 Z" fill="#2c3670" />
            <g fill="#f4bd55">
              <path d="M78 268h14v18H78zM104 268h14v18h-14zM204 240h14v18h-14zM232 240h14v18h-14zM204 278h14v18h-14zM340 284h14v18h-14zM460 258h14v18h-14z" />
            </g>
          </svg>
          <div className="battants" aria-hidden="true"><i /><i /></div>
          <div className="coffre" />
          <div className="tablier" />
        </div>
      </div>
    </section>
  )
}
