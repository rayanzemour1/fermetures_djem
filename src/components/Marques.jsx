import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

// Un fichier src/assets/marques/<clé>.svg|png|webp remplace automatiquement le nom par le logo.
const fichiers = import.meta.glob('../assets/marques/*.{svg,png,webp}', { eager: true, import: 'default' })
const logos = Object.fromEntries(Object.entries(fichiers).map(([chemin, url]) => [chemin.split('/').pop().replace(/\.\w+$/, ''), url]))

const marques = [
  ['somfy', 'Somfy'], ['bubendorff', 'Bubendorff'], ['acm', 'ACM'], ['simu', 'Simu'], ['nice', 'Nice'],
  ['becker', 'Becker'], ['faac', 'FAAC'], ['came', 'CAME'], ['hormann', 'Hörmann'], ['dormakaba', 'dormakaba'],
  ['tormax', 'TORMAX'], ['novoferm', 'Novoferm'], ['safir', 'Safir'], ['rehau', 'Rehau'], ['gealan', 'Gealan'],
]

export default function Marques() {
  const [pause, setPause] = useState(false)

  return (
    <section className="page marques" aria-label="Les marques avec lesquelles nous travaillons">
      <h2>Les marques avec lesquelles nous travaillons</h2>
      <div className={pause ? 'defile arrete' : 'defile'} tabIndex={0} role="group" aria-label="Logos des marques">
        {/* la liste est doublée pour une boucle sans couture */}
        {[false, true].map((copie) => (
          <ul key={String(copie)} aria-hidden={copie || undefined}>
            {marques.map(([cle, nom]) => (
              <li key={cle}>{logos[cle] ? <img src={logos[cle]} alt={copie ? '' : nom} /> : nom}</li>
            ))}
          </ul>
        ))}
      </div>
      <button type="button" className="pause" onClick={() => setPause(!pause)} aria-label={pause ? 'Relancer le défilement' : 'Mettre le défilement en pause'}>
        {pause ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </section>
  )
}
