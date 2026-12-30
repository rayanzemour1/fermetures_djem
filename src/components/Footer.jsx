const services = ['Volets Roulants', 'Rideaux Métalliques', 'Fenêtres & Baies', 'Portails & Portes', 'Garde-Corps', 'Fermetures Industrielles', 'Motorisations', 'Dépannage & SAV']
const infos = [['À propos', '#pourquoi-nous'], ['Devis gratuit', '#contact'], ['Urgences 7j/7', 'tel:+33141557046']]

export default function Footer() {
  return (
    <footer className="pied">
      <div className="page pied-grille">
        <div>
          <span className="logo mb-5"><img src="/logo-rogne.png" alt="Fermetures Djem" /></span>
          <p>Fermetures, protection et motorisation pour les particuliers et les professionnels.</p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map((s) => <li key={s}><a href="#services">{s}</a></li>)}</ul>
        </div>
        <div>
          <h3>Informations</h3>
          <ul>{infos.map(([nom, href]) => <li key={nom}><a href={href}>{nom}</a></li>)}</ul>
        </div>
        <div>
          <h3>Nous joindre</h3>
          <ul>
            <li><a href="tel:+33141557046">01 41 55 70 46</a></li>
            <li><a href="mailto:contact@fermeturesdjem.com">contact@fermeturesdjem.com</a></li>
            <li>Île-de-France et grande couronne</li>
            <li>Lun–Sam : 8h–19h<br />Urgences : 7j/7, 24h/24</li>
          </ul>
        </div>
      </div>
      <p className="page mt-10">© {new Date().getFullYear()} Fermetures Djem. Tous droits réservés.</p>
      <p className="page legales"><a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Politique de confidentialité</a></p>
    </footer>
  )
}
