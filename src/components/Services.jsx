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

export default function Services({ choisir }) {
  return (
    <section id="services" className="page">
      <h2 className="titre">Ce que nous posons et réparons.</h2>
      <ul className="grille">
        {services.map(([type, titre, texte, choix]) => (
          <li key={type} className="tuile">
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
