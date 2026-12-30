import { Phone } from 'lucide-react'

/* Barre flottante toujours visible : appeler ou demander un devis. */
export default function Dock() {
  return (
    <nav className="barre flou" aria-label="Appeler ou demander un devis">
      <a className="btn btn-verre" href="tel:+33141557046"><Phone size={17} />01 41 55 70 46</a>
      <a className="btn btn-or" href="#contact">Devis gratuit</a>
    </nav>
  )
}
