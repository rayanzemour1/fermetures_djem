import { Cadre, Volet, seFerme } from './Scenes'

export default function Hero() {
  return (
    <section id="accueil" className="page accueil">
      <Cadre calcul={seFerme} nom="Fenêtre et volet roulant"><Volet /></Cadre>
      <div className="givre">
        <h1>Ouvrir, fermer, protéger.</h1>
        <p>Volets, rideaux, fenêtres, portails et barrières : nous installons, motorisons et dépannons, pour les particuliers et les professionnels d'Île-de-France.</p>
        <div className="boutons">
          <a className="btn btn-or" href="#contact">Demander un devis gratuit</a>
          <a className="btn btn-verre" href="#services">Découvrir nos services</a>
        </div>
      </div>
    </section>
  )
}
