import { ShieldCheck, Clock, Award, Wrench, HeartHandshake, Zap } from 'lucide-react'
import { Cadre, Rideau, sOuvre } from './Scenes'

const reasons = [
  {
    icon: Award,
    title: 'Expertise reconnue',
    desc: 'Des spécialistes de la fermeture : nos techniciens sont certifiés et formés aux dernières technologies.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantie & qualité',
    desc: 'Tous nos travaux sont garantis. Nous utilisons uniquement des matériaux et composants de première qualité, issus de fournisseurs certifiés.',
  },
  {
    icon: Clock,
    title: 'Réactivité 7j/7',
    desc: 'Service d\'urgence disponible sept jours sur sept. En cas de panne ou de sinistre, nous intervenons dans les plus brefs délais.',
  },
  {
    icon: Wrench,
    title: 'Toutes marques',
    desc: 'Nous intervenons sur toutes les marques du marché : Somfy, Bubendorff, Zurflüh, Reflection, Simu et bien d\'autres.',
  },
  {
    icon: HeartHandshake,
    title: 'Devis gratuit & transparent',
    desc: 'Devis détaillé et gratuit sans engagement. Nos prix sont affichés clairement sans mauvaise surprise à la livraison.',
  },
  {
    icon: Zap,
    title: 'Solutions connectées',
    desc: 'Pilotez vos fermetures à distance, depuis un smartphone.',
  },
]

export default function WhyUs() {
  return (
    <section id="pourquoi-nous" className="page deux">
      <div>
        <h2>Un seul interlocuteur, du devis à la pose</h2>
        <p className="intro">
          Nos techniciens sécurisent votre logement, vos commerces et vos sites, de la simple réparation
          au chantier complet, en adaptant l'approche à vos besoins et à votre budget.
        </p>
        <a className="btn btn-verre mt-8" href="#contact">Prendre contact</a>
        <div className="scene-basse"><Cadre calcul={sOuvre} nom="Rideau métallique de commerce"><Rideau /></Cadre></div>
      </div>
      <ul className="verre raisons">
        {reasons.map(({ icon: Icon, title, desc }) => (
          <li key={title}>
            <Icon size={26} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
