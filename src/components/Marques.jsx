// Un fichier src/assets/marques/<clé>.svg|png|webp remplace automatiquement le nom par le logo.
const fichiers = import.meta.glob('../assets/marques/*.{svg,png,webp}', { eager: true, import: 'default' })
const logos = Object.fromEntries(Object.entries(fichiers).map(([chemin, url]) => [chemin.split('/').pop().replace(/\.\w+$/, ''), url]))

const marques = [
  ['somfy', 'Somfy'], ['bubendorff', 'Bubendorff'], ['acm', 'ACM'], ['simu', 'Simu'], ['nice', 'Nice'],
  ['becker', 'Becker'], ['faac', 'FAAC'], ['came', 'CAME'], ['hormann', 'Hörmann'], ['dormakaba', 'dormakaba'],
  ['tormax', 'TORMAX'], ['novoferm', 'Novoferm'], ['safir', 'Safir'], ['rehau', 'Rehau'], ['gealan', 'Gealan'],
]

export default function Marques() {
  return (
    <section className="page marques" aria-label="Les marques avec lesquelles nous travaillons">
      <h2>Les marques avec lesquelles nous travaillons</h2>
      <div className="defile">
        {/* la liste est doublée pour une boucle sans couture */}
        {[false, true].map((copie) => (
          <ul key={String(copie)} aria-hidden={copie || undefined}>
            {marques.map(([cle, nom]) => (
              <li key={cle}>{logos[cle] ? <img src={logos[cle]} alt={copie ? '' : nom} /> : nom}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
