import { useEffect, useState } from 'react'
import { Menu, X, Phone, Sun, Moon } from 'lucide-react'

const liens = [
  ['Accueil', '#accueil'],
  ['Services', '#services'],
  ['Pourquoi nous', '#pourquoi-nous'],
  ['Contact', '#contact'],
]

const themeInitial = () => {
  try {
    const choisi = localStorage.getItem('theme')
    if (choisi) return choisi
  } catch { /* stockage refusé : on suit le système */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair'
}

export default function Header() {
  const [ouvert, setOuvert] = useState(false)
  const [theme, setTheme] = useState(themeInitial)
  const [goutte, setGoutte] = useState({ opacity: 0 })

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  const basculer = () => {
    const suivant = theme === 'sombre' ? 'clair' : 'sombre'
    setTheme(suivant)
    try { localStorage.setItem('theme', suivant) } catch { /* choix non gardé */ }
  }
  const viser = (e) => setGoutte({ left: e.currentTarget.offsetLeft, width: e.currentTarget.offsetWidth, opacity: 1 })

  return (
    <header className="entete flou">
      <div className="entete-ligne">
        <a className="logo" href="#accueil"><img src="/logo-rogne.png" alt="Fermetures Djem" /></a>
        <nav className="nav" onMouseLeave={() => setGoutte((g) => ({ ...g, opacity: 0 }))}>
          <span className="goutte" style={goutte} aria-hidden="true" />
          {liens.map(([nom, href]) => <a key={href} href={href} onMouseEnter={viser} onFocus={viser}>{nom}</a>)}
        </nav>
        <div className="actions">
          <button className="rond" onClick={basculer} aria-label={theme === 'sombre' ? 'Passer en thème clair' : 'Passer en thème sombre'}>
            {theme === 'sombre' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="btn btn-or" href="tel:+33141557046"><Phone size={17} />Appeler</a>
          <button className="rond seul-mobile" onClick={() => setOuvert(!ouvert)} aria-label="Menu" aria-expanded={ouvert}>
            {ouvert ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {ouvert && (
        <nav className="menu-mobile seul-mobile">
          {liens.map(([nom, href]) => <a key={href} href={href} onClick={() => setOuvert(false)}>{nom}</a>)}
          <a href="tel:+33141557046"><Phone size={17} className="inline mr-2" />Appeler maintenant</a>
        </nav>
      )}
    </header>
  )
}
