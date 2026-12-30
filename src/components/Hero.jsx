import { Cadre, Volet, seFerme } from './Scenes'

export default function Hero() {
  return (
    <section id="accueil" className="page accueil">
      <h1>Toutes vos fermetures, chez vous comme au travail.</h1>
      <p>Fermetures Djem installe, motorise et dépanne, pour les particuliers et les professionnels d'Île-de-France.</p>
      <div className="boutons">
        <a className="btn btn-or" href="#contact">Demander un devis gratuit</a>
        <a className="btn btn-verre" href="#services">Découvrir nos services</a>
      </div>

      <Cadre calcul={seFerme} nom="Fenêtre et volet roulant"><Volet /></Cadre>
    </section>
  )
}
