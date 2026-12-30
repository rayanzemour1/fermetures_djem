const services = ['Volets Roulants', 'Rideaux Métalliques', 'Fenêtres & Baies', 'Portails & Portes', 'Garde-Corps', 'Fermetures Industrielles', 'Motorisations', 'Dépannage & SAV']
const infos = [['À propos', '#pourquoi-nous'], ['Devis gratuit', '#contact'], ['Urgences 7j/7', 'tel:+33141557046']]

export default function Footer() {
  return (
    <footer className="pied">
      <div className="page pied-grille">
        <div>
          <span className="logo mb-5"><img src="/logo-rogne.png" alt="Fermetures Djem" /></span>
          <p>Votre partenaire de confiance pour tous vos projets de fermeture, protection et motorisation.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>{services.map((s) => <li key={s}><a href="#services">{s}</a></li>)}</ul>
        </div>
        <div>
          <h4>Informations</h4>
          <ul>{infos.map(([nom, href]) => <li key={nom}><a href={href}>{nom}</a></li>)}</ul>
        </div>
        <div>
          <h4>Nous joindre</h4>
          <ul>
            <li><a href="tel:+33141557046">01 41 55 70 46</a></li>
            <li><a href="mailto:contact@fermeturesdjem.com">contact@fermeturesdjem.com</a></li>
            <li>Île-de-France et grande couronne</li>
            <li>Lun–Sam : 8h–19h<br />Urgences : 7j/7, 24h/24</li>
          </ul>
        </div>
      </div>
      <p className="page mt-10">© {new Date().getFullYear()} Fermetures Djem. Tous droits réservés.</p>
    </footer>
  )
}
