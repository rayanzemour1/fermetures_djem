import Tuile from './Tuiles'
import useJouer, { jouer, finir } from './useJouer'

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

export default function Services({ choisir }) {
  const grille = useJouer('.tuile', 0.6)

  return (
    <section id="services" className="page">
      <h2 className="titre">Ce que nous posons et réparons.</h2>
      <ul className="grille" ref={grille}>
        {services.map(([type, titre, texte, choix], i) => (
          <li key={type} className="tuile" style={{ '--attente': `${(i % 4) * 0.35}s` }} onPointerEnter={(e) => jouer(e.currentTarget)} onAnimationEnd={finir}>
            <Tuile type={type} />
            <div className="givre">
              <h3>{titre}</h3>
              <p>{texte}</p>
              <button onClick={() => choisir(choix)}>Demander un devis<span className="sr-only"> : {titre}</span></button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
