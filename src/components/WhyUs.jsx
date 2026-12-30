import { ShieldCheck, Clock, Award, Wrench, HeartHandshake, Zap } from 'lucide-react'
import useJouer, { jouer, finir } from './useJouer'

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
  const liste = useJouer('li')

  return (
    <section id="pourquoi-nous" className="page">
      <h2 className="titre">Un seul interlocuteur, du devis à la pose.</h2>
      <ul className="raisons" ref={liste}>
        {reasons.map(({ icon: Icon, title, desc }) => (
          <li key={title} onPointerEnter={(e) => jouer(e.currentTarget)} onAnimationEnd={finir}>
            <Icon className="filigrane" strokeWidth={1.2} aria-hidden="true" />
            <div className="givre">
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
