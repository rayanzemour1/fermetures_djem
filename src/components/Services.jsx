import { Layers, Warehouse, Monitor, DoorClosed, Grid3x3, Zap, Wrench } from 'lucide-react'
import { Cadre, Portail, sOuvre } from './Scenes'

const services = [
  {
    icon: Layers,
    title: 'Volets Roulants',
    choix: 'Volet Roulant',
    desc: 'Installation, réparation et motorisation de volets roulants aluminium, PVC ou bois. Manuels ou électriques, adaptés à toutes les fenêtres.',
    tags: ['Aluminium', 'PVC', 'Motorisé', 'Sur mesure'],
  },
  {
    icon: Warehouse,
    title: 'Rideaux Métalliques',
    choix: 'Rideau Métallique',
    desc: 'Rideaux métalliques pour commerces, entrepôts et garages. Modèles coulissants ou enroulables, ignifugés sur demande.',
    tags: ['Commerce', 'Entrepôt', 'Anti-effraction', 'Ignifugé'],
  },
  {
    icon: Monitor,
    title: 'Fenêtres & Baies',
    choix: 'Fenêtre / Baie vitrée',
    desc: 'Menuiseries PVC, aluminium ou bois double/triple vitrage. Amélioration thermique et acoustique pour un confort optimal.',
    tags: ['Double vitrage', 'Triple vitrage', 'Isolation', 'PVC / Alu'],
  },
  {
    icon: DoorClosed,
    title: 'Portails & Portes',
    choix: 'Portail / Porte de garage',
    desc: 'Portails battants ou coulissants, portes de garage sectionnelles ou basculantes. Automation complète avec télécommande ou smartphone.',
    tags: ['Battant', 'Coulissant', 'Sectionnelle', 'Automatique'],
  },
  {
    icon: Grid3x3,
    title: 'Garde-Corps',
    choix: 'Garde-Corps',
    desc: 'Garde-corps en aluminium, acier inoxydable ou verre pour terrasses, escaliers, mezzanines et balcons. Design contemporain et sécurité maximale.',
    tags: ['Inox', 'Verre', 'Balcon', 'Terrasse'],
  },
  {
    icon: Warehouse,
    title: 'Fermetures Industrielles',
    choix: 'Fermeture Industrielle',
    desc: 'Barrières levantes, portails et portes à usage intensif pour sites industriels et commerciaux. Portes vitrées automatiques coulissantes pour accès commerces.',
    tags: ['Barrière levante', 'Usage intensif', 'Porte vitrée', 'Automatique'],
  },
  {
    icon: Zap,
    title: 'Motorisations',
    choix: 'Motorisation',
    desc: 'Automatisation de tous vos équipements : volets, portails, rideaux. Intégration domotique, télécommande et application mobile.',
    tags: ['Domotique', 'Télécommande', 'App mobile', 'Tous supports'],
  },
  {
    icon: Wrench,
    title: 'Dépannage & SAV',
    choix: 'Dépannage / SAV',
    desc: 'Intervention rapide pour tous vos dépannages. Remplacement de lames, moteurs, ressorts et systèmes de verrouillage.',
    tags: ['Urgence', 'Toutes marques', 'Garantie'],
  },
]

export default function Services({ choisir }) {
  return (
    <section id="services" className="page">
      <div className="avec-scene">
      <div className="titre-section">
        <h2>Ce que nous posons et réparons</h2>
        <p>De l'installation à la motorisation, pour les maisons, les immeubles, les commerces et les sites industriels.</p>
      </div>
        <Cadre calcul={sOuvre} nom="Portail coulissant"><Portail /></Cadre>
      </div>
      <ul className="mosaique">
        {services.map(({ icon: Icon, title, desc, tags, choix }) => (
          <li key={title} className="verre service">
            <span className="picto"><Icon size={26} /></span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <ul>{tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <button className="lien-devis" onClick={() => choisir(choix)}>Demander un devis</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
