import { useEffect, useRef } from 'react'
import Tuile from './Tuiles'

const services = [
  ['volet', 'Volets roulants', 'Aluminium, PVC ou bois. Manuels ou motorisés.', 'Volet Roulant'],
  ['rideau', 'Rideaux métalliques', 'Pour commerces, entrepôts et garages.', 'Rideau Métallique'],
  ['fenetre', 'Fenêtres et baies', 'Double ou triple vitrage, en PVC, aluminium ou bois.', 'Fenêtre / Baie vitrée'],
  ['portail', 'Portails et portes', 'Battants, coulissants, portes de garage.', 'Portail / Porte de garage'],
  ['garde', 'Garde-corps', 'Aluminium, inox ou verre.', 'Garde-Corps'],
  ['barriere', 'Fermetures industrielles', 'Barrières levantes, portes à usage intensif, portes vitrées automatiques.', 'Fermeture Industrielle'],
  ['moteur', 'Motorisation', 'Télécommande, domotique et application mobile.', 'Motorisation'],
  ['depannage', 'Dépannage et SAV', 'Intervention rapide, toutes marques.', 'Dépannage / SAV'],
]

// relance l'animation d'une seule tuile (sans effet si elle est déjà en cours)
const jouer = (el) => el.classList.add('joue')
const finir = (e) => {
  const el = e.currentTarget
  if (!el.getAnimations({ subtree: true }).some((a) => a.playState === 'running' && a.effect.getTiming().iterations !== Infinity)) el.classList.remove('joue')
}

export default function Services({ choisir }) {
  const grille = useRef(null)

  // chaque tuile démarre pour elle-même quand elle arrive à l'écran
  useEffect(() => {
    const vue = new IntersectionObserver((entrees) => {
      entrees.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) jouer(target)
        else target.classList.remove('joue')
      })
    }, { threshold: 0.6 })
    grille.current.querySelectorAll('.tuile').forEach((t) => vue.observe(t))
    return () => vue.disconnect()
  }, [])

  return (
    <section id="services" className="page">
      <h2 className="titre">Ce que nous posons et réparons.</h2>
      <ul className="grille" ref={grille}>
        {services.map(([type, titre, texte, choix], i) => (
          <li key={type} className="tuile" style={{ '--attente': `${(i % 4) * 0.35}s` }} onPointerEnter={(e) => jouer(e.currentTarget)} onAnimationEnd={finir}>
            <h3>{titre}</h3>
            <p>{texte}</p>
            <button onClick={() => choisir(choix)}>Demander un devis<span className="sr-only"> : {titre}</span></button>
            <Tuile type={type} />
          </li>
        ))}
      </ul>
    </section>
  )
}
