import { Cadre, Volet, seFerme } from './Scenes'

export default function Hero() {
  return (
    <section id="accueil" className="page accueil">
      <div>
        <h1>Toutes vos fermetures, chez vous comme au travail.</h1>
        <p>
          Fermetures Djem installe, motorise et dépanne les fermetures des particuliers et des professionnels
          en Île-de-France : volets, fenêtres, portails, rideaux métalliques, garde-corps et barrières.
        </p>
        <div className="boutons">
          <a className="btn btn-or" href="#contact">Demander un devis gratuit</a>
          <a className="btn btn-verre" href="#services">Découvrir nos services</a>
        </div>
      </div>

      <Cadre calcul={seFerme} nom="Fenêtre et volet roulant"><Volet /></Cadre>
    </section>
  )
}
