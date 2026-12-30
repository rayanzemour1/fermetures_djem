import { useEffect, useState } from 'react'

export default function Hero() {
  const [ferme, setFerme] = useState(100)

  // une seule animation à l'arrivée : le volet se lève
  useEffect(() => {
    const t = setTimeout(() => setFerme(24), 450)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="accueil" className="page accueil">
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

      <div className="verre fenetre" style={{ '--ferme': ferme }}>
        <div className="baie">
          <svg viewBox="0 0 500 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1d2a9e" /><stop offset=".62" stopColor="#8c93e8" /><stop offset="1" stopColor="#ffd27a" />
              </linearGradient>
            </defs>
            <rect width="500" height="440" fill="url(#ciel)" />
            <circle cx="350" cy="236" r="46" fill="#ffb200" />
            <path d="M0 330 V270 L45 238 L90 270 V250 H150 V290 H190 L232 252 L274 290 V232 H330 V285 H385 L420 260 L455 285 V245 H500 V440 H0 Z" fill="#000957" />
            <g fill="#ffb200"><rect x="30" y="290" width="13" height="17" /><rect x="112" y="270" width="13" height="17" /><rect x="295" y="256" width="13" height="17" /><rect x="470" y="272" width="13" height="17" /></g>
            <path d="M0 360 H500 M0 440 H500" stroke="#f4f6ff" strokeWidth="9" />
            <path d={Array.from({ length: 17 }, (_, i) => `M${10 + i * 30} 360 V440`).join(' ')} stroke="#f4f6ff" strokeWidth="4" />
            <path d="M250 0 V440" stroke="#f4f6ff" strokeWidth="10" />
          </svg>
          <div className="coffre" />
          <div className="tablier" />
        </div>
        <label className="commande">
          Ouvrir
          <input type="range" min="0" max="100" value={ferme} onChange={(e) => setFerme(Number(e.target.value))} aria-label="Position du volet roulant" />
          Fermer
        </label>
      </div>
    </section>
  )
}
