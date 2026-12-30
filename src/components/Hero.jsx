import { useEffect, useRef } from 'react'

export default function Hero() {
  const piste = useRef(null)
  const fenetre = useRef(null)

  // le volet suit le défilement : ouvert en haut de page, fermé quand on descend
  useEffect(() => {
    const suivre = () => {
      const p = piste.current
      const collee = window.matchMedia('(min-width: 901px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)').matches
      // grand écran : l'accueil reste en place le temps que le volet descende
      const course = collee ? p.offsetHeight - window.innerHeight : Math.max(240, fenetre.current.offsetTop - 100)
      const avance = Math.min(1, Math.max(0, window.scrollY / course))
      fenetre.current.style.setProperty('--ferme', 6 + avance * 94)
    }
    suivre()
    window.addEventListener('scroll', suivre, { passive: true })
    window.addEventListener('resize', suivre)
    return () => {
      window.removeEventListener('scroll', suivre)
      window.removeEventListener('resize', suivre)
    }
  }, [])

  return (
    <section id="accueil" className="piste" ref={piste}>
      <div className="page accueil">
      <div>
        <h1>Ouvrez, fermez, dormez tranquille.</h1>
        <p>
          Fermetures Djem pose, répare et motorise vos volets roulants, rideaux métalliques, fenêtres,
          portails, garde-corps et fermetures industrielles, en Île-de-France.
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
            <circle cx="350" cy="236" r="46" fill="#f4bd55" />
            <path d="M0 330 V270 L45 238 L90 270 V250 H150 V290 H190 L232 252 L274 290 V232 H330 V285 H385 L420 260 L455 285 V245 H500 V440 H0 Z" fill="#2c3670" />
            <g fill="#f4bd55"><rect x="30" y="290" width="13" height="17" /><rect x="112" y="270" width="13" height="17" /><rect x="295" y="256" width="13" height="17" /><rect x="470" y="272" width="13" height="17" /></g>
            <path d="M0 360 H500 M0 440 H500" stroke="#f4f6ff" strokeWidth="9" />
            <path d={Array.from({ length: 17 }, (_, i) => `M${10 + i * 30} 360 V440`).join(' ')} stroke="#f4f6ff" strokeWidth="4" />
            <path d="M250 0 V440" stroke="#f4f6ff" strokeWidth="10" />
          </svg>
          <div className="coffre" />
          <div className="tablier" />
        </div>
      </div>
      </div>
    </section>
  )
}
