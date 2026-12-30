/* Petites animations des cartes services : une par métier, en boucle, sans clic. */
const lames = (y0, n, pas, x, l) => Array.from({ length: n }, (_, i) => (
  <rect key={i} x={x} y={y0 + i * pas} width={l} height={pas - 1.5} fill="#cfd4ea" />
))
const barreaux = (x0, n, pas, y, h) => Array.from({ length: n }, (_, i) => (
  <rect key={i} x={x0 + i * pas} y={y} width="3" height={h} />
))

const dessins = {
  volet: (
    <>
      <path d="M30 16h60v56H30z" fill="#aeb6e2" /><circle cx="72" cy="34" r="8" fill="#f4bd55" />
      <svg x="30" y="16" width="60" height="56" viewBox="30 16 60 56"><g className="v-descend">{lames(16, 8, 7, 30, 60)}<rect x="30" y="72" width="60" height="4" fill="#232d66" /></g></svg>
      <path d="M30 16h60v56H30z" fill="none" stroke="#f8f9ff" strokeWidth="4" /><rect x="26" y="9" width="68" height="9" rx="2" fill="#f4bd55" />
    </>
  ),
  rideau: (
    <>
      <path d="M22 26h76v46H22z" fill="#fdf0d2" /><path d="M30 46h16v26H30zM74 46h16v26H74z" fill="#8f97bd" />
      <svg x="22" y="26" width="76" height="46" viewBox="22 26 76 46"><g className="v-descend">{lames(26, 10, 5, 22, 76)}<rect x="22" y="72" width="76" height="4" fill="#4b5276" /></g></svg>
      <path d="M20 26v46M100 26v46" stroke="#8f97bd" strokeWidth="4" /><rect x="18" y="12" width="84" height="14" rx="3" fill="#f4bd55" />
    </>
  ),
  fenetre: (
    <>
      <path d="M28 12h64v60H28z" fill="#aeb6e2" /><path d="M28 72V54h14V44h16v16h12V48h22v24z" fill="#4a558f" />
      <rect className="v-battant g" x="28" y="12" width="32" height="60" /><rect className="v-battant d" x="60" y="12" width="32" height="60" />
      <path d="M28 12h64v60H28z" fill="none" stroke="#f8f9ff" strokeWidth="5" />
    </>
  ),
  portail: (
    <>
      <path d="M38 72 52 46h16l14 26z" fill="#c9cde0" /><path d="M44 46V30l16-12 16 12v16z" fill="#f8f9ff" />
      <svg x="20" y="34" width="80" height="38" viewBox="20 34 80 38" fill="#f4bd55">
        <g className="v-gauche">{barreaux(22, 6, 7, 36, 36)}<path d="M20 40h40v4H20z" /></g>
        <g className="v-droite">{barreaux(62, 6, 7, 36, 36)}<path d="M60 40h40v4H60z" /></g>
      </svg>
      <path d="M12 28h9v44h-9zM99 28h9v44h-9z" fill="#f8f9ff" />
    </>
  ),
  garde: (
    <>
      <path d="M12 56h96v8H12z" fill="#f8f9ff" />
      <g fill="#f4bd55">{Array.from({ length: 9 }, (_, i) => <rect key={i} className="v-pousse" style={{ animationDelay: `${i * 0.09}s` }} x={18 + i * 10.4} y="26" width="3.5" height="30" />)}</g>
      <rect className="v-pose" x="14" y="21" width="92" height="6" rx="3" fill="#f8f9ff" />
    </>
  ),
  barriere: (
    <>
      <path d="M8 66h104" stroke="#8f97bd" strokeWidth="4" />
      <g className="v-leve"><rect x="30" y="38" width="76" height="8" rx="3" fill="#f8f9ff" /><path d="M46 38h10l-5 8H41zM68 38h10l-5 8H63zM90 38h10l-5 8H85z" fill="#f4bd55" /></g>
      <rect x="20" y="34" width="16" height="32" rx="3" fill="#f4bd55" /><circle cx="30" cy="42" r="3.5" fill="#232d66" />
    </>
  ),
  moteur: (
    <>
      <g className="v-tourne" style={{ transformOrigin: '44px 42px' }}>
        <circle cx="44" cy="42" r="17" fill="none" stroke="#f4bd55" strokeWidth="8" />
        <circle cx="44" cy="42" r="24" fill="none" stroke="#f4bd55" strokeWidth="7" strokeDasharray="9 9.85" />
      </g>
      <g fill="none" stroke="#f8f9ff" strokeWidth="4" strokeLinecap="round">
        <path className="v-onde" d="M80 34a11 11 0 0 1 0 16" /><path className="v-onde" style={{ animationDelay: '.3s' }} d="M89 27a21 21 0 0 1 0 30" /><path className="v-onde" style={{ animationDelay: '.6s' }} d="M98 20a31 31 0 0 1 0 44" />
      </g>
    </>
  ),
  depannage: (
    <>
      <circle cx="54" cy="46" r="11" fill="#f8f9ff" /><circle cx="54" cy="46" r="4" fill="#232d66" />
      <g className="v-serre"><path d="M62 39 88 17" stroke="#f4bd55" strokeWidth="10" strokeLinecap="round" /><path d="M64 33a13 13 0 1 0 4 17l-10-2-2-8z" fill="#f4bd55" /></g>
      <circle className="v-onde" cx="24" cy="22" r="6" fill="#f4bd55" />
    </>
  ),
}

export default function Vignette({ type }) {
  return <svg className="vignette" viewBox="0 0 120 80" aria-hidden="true">{dessins[type]}</svg>
}
