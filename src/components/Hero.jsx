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
            <rect y="390" width="500" height="50" fill="#2c3670" />
            <path d="M40 390 V90 H460 V390" fill="#f4f6ff" opacity=".28" />
            <g stroke="#2c3670" strokeWidth="10" fill="none">
              <path d="M40 390 V90 H460 V390" />
              <path d="M190 90 V390 M310 90 V390" />
            </g>
            <path d="M242 250 V290 M258 250 V290" stroke="#f4bd55" strokeWidth="7" strokeLinecap="round" />
            <path d="M250 140 V390" stroke="#2c3670" strokeWidth="5" />
            <g fill="#2c3670"><rect x="70" y="300" width="90" height="90" /><rect x="340" y="270" width="90" height="120" /></g>
            <g fill="#f4bd55"><rect x="86" y="268" width="24" height="32" /><rect x="120" y="280" width="24" height="20" /><circle cx="385" cy="235" r="24" /></g>
          </svg>
          <div className="coffre" />
          <div className="tablier" />
        </div>
      </div>
    </section>
  )
}
