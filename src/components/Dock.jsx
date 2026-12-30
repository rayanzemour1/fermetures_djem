import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'

/* Barre flottante : appeler ou demander un devis, sans remonter. Masquée sur l'accueil et le formulaire. */
export default function Dock() {
  const [cachee, setCachee] = useState(true)

  useEffect(() => {
    const vues = new Set()
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => (e.isIntersecting ? vues.add(e.target) : vues.delete(e.target)))
      setCachee(vues.size > 0)
    })
    ;['#accueil', '#contact', 'footer'].forEach((s) => obs.observe(document.querySelector(s)))
    return () => obs.disconnect()
  }, [])

  return (
    <div className={`barre flou${cachee ? ' cachee' : ''}`}>
      <a className="btn btn-verre" href="tel:+33141557046"><Phone size={17} />01 41 55 70 46</a>
      <a className="btn btn-or" href="#contact">Devis gratuit</a>
    </div>
  )
}
