/* Une scène par métier, même dessin pour toutes : mêmes couleurs, même sol, fondues dans la tuile. */
const Sol = () => <rect className="d" x="-200" y="232" width="800" height="600" />
const lames = (x, y, l, n) => Array.from({ length: n }, (_, i) => <rect key={i} className="c lame" x={x} y={y + i * 13} width={l} height="13" />)
const barreaux = (x, y, n, pas, h) => Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * pas} y={y} width="4" height={h} />)

export const scenes = {
  volet: (
    <>
      <Sol />
      <rect className="o" x="108" y="34" width="184" height="18" rx="4" />
      <rect className="ciel" x="116" y="52" width="168" height="150" />
      <circle className="o" cx="240" cy="96" r="17" />
      <path className="f" d="M116 202v-52h34v-22h30v46h28v-30h36v20h40v38z" />
      <svg x="116" y="52" width="168" height="150" viewBox="116 52 168 150">
        <g className="v-descend">{lames(116, 52, 168, 12)}<rect className="f" x="116" y="194" width="168" height="8" /></g>
      </svg>
      <path className="sc" d="M116 52h168v150H116z" strokeWidth="8" /><rect className="c" x="100" y="202" width="200" height="10" rx="3" />
    </>
  ),
  rideau: (
    <>
      <Sol />
      <rect className="c" x="70" y="40" width="260" height="192" rx="10" />
      <rect className="f" x="70" y="40" width="260" height="38" rx="10" />
      <rect className="o" x="170" y="54" width="60" height="9" rx="4.5" />
      <rect className="chaud" x="92" y="92" width="216" height="140" />
      <path className="f" d="M106 172h62v7h-62zM232 172h62v7h-62zM114 148h20v24h-20zM142 156h18v16h-18zM240 154h28v18h-28zM274 146h14v26h-14zM172 232V112h56v120h-7V119h-42v113z" />
      <svg x="92" y="92" width="216" height="140" viewBox="92 92 216 140">
        <g className="v-descend">{lames(92, 92, 216, 11)}<rect className="f" x="92" y="224" width="216" height="8" /></g>
      </svg>
    </>
  ),
  fenetre: (
    <>
      <Sol />
      <rect className="ciel" x="110" y="44" width="180" height="164" />
      <circle className="o" cx="236" cy="92" r="18" />
      <path className="f" d="M110 208v-54h40v-24h34v50h30v-34h38v22h38v40z" />
      <rect className="battant g" x="110" y="44" width="90" height="164" />
      <rect className="battant d-b" x="200" y="44" width="90" height="164" />
      <path className="sc" d="M110 44h180v164H110z" strokeWidth="10" /><rect className="c" x="94" y="208" width="212" height="10" rx="3" />
    </>
  ),
  portail: (
    <>
      <path className="c" d="M132 232v-90l68-48 68 48v90z" /><path className="sf" d="M122 146l78-55 78 55" strokeWidth="11" />
      <path className="f" d="M184 232v-50h32v50z" /><path className="o" d="M148 162h24v22h-24zM228 162h24v22h-24z" />
      <Sol />
      <svg x="80" y="150" width="240" height="84" viewBox="80 150 240 84" className="f">
        <g className="v-gauche">{barreaux(84, 154, 8, 15, 78)}<path d="M80 164h120v6H80zM80 214h120v6H80z" /></g>
        <g className="v-droite">{barreaux(204, 154, 8, 15, 78)}<path d="M200 164h120v6H200zM200 214h120v6H200z" /></g>
      </svg>
      <path className="c" d="M58 132h22v100H58zM320 132h22v100h-22z" /><path className="f" d="M54 126h30v9H54zM316 126h30v9h-30z" />
    </>
  ),
  garde: (
    <>
      <Sol />
      <path className="c" d="M96 30h208v202H96z" /><path className="ciel" d="M140 58h120v124H140z" />
      <rect className="v-porte" x="200" y="58" width="60" height="124" />
      <path className="sf" d="M140 58h120v124H140zM200 58v124" strokeWidth="6" />
      <rect className="f" x="62" y="182" width="276" height="14" rx="3" />
      <g className="o">{Array.from({ length: 13 }, (_, i) => <rect key={i} x={72 + i * 21} y="124" width="5" height="58" />)}</g>
      <rect className="f" x="62" y="116" width="276" height="10" rx="5" />
    </>
  ),
  barriere: (
    <>
      <path className="c" d="M40 232v-130h120v130z" /><path className="f" d="M34 94h132v14H34z" /><path className="d" d="M62 232v-84h76v84z" />
      <path className="ciel" d="M54 118h34v18H54zM108 118h34v18h-34z" />
      <Sol />
      <g className="v-leve"><rect className="c" x="206" y="164" width="164" height="16" rx="5" /><path className="o" d="M234 164h22l-10 16h-22zM278 164h22l-10 16h-22zM322 164h22l-10 16h-22z" /></g>
      <rect className="f" x="190" y="154" width="34" height="78" rx="6" /><circle className="o" cx="208" cy="172" r="7" />
    </>
  ),
  moteur: (
    <>
      <Sol />
      <g className="v-tourne">
        <circle className="sf" cx="158" cy="140" r="40" strokeWidth="20" />
        <circle className="sf" cx="158" cy="140" r="58" strokeWidth="16" strokeDasharray="21 24.55" />
      </g>
      <circle className="o" cx="158" cy="140" r="13" />
      <g className="so" strokeWidth="9" strokeLinecap="round">
        <path className="v-onde" d="M238 118a28 28 0 0 1 0 44" /><path className="v-onde" style={{ animationDelay: '.3s' }} d="M260 100a54 54 0 0 1 0 80" /><path className="v-onde" style={{ animationDelay: '.6s' }} d="M282 82a80 80 0 0 1 0 116" />
      </g>
    </>
  ),
  depannage: (
    <>
      <Sol />
      <circle className="c" cx="200" cy="152" r="42" /><circle className="f" cx="200" cy="152" r="16" />
      <g className="v-serre">
        <path className="so" d="M222 132 292 70" strokeWidth="24" strokeLinecap="round" />
        <path className="o" d="M230 118a42 42 0 1 0 6 58l-30-9-7-27z" />
      </g>
      <circle className="o v-onde" cx="104" cy="80" r="13" />
    </>
  ),
}

export default function Tuile({ type }) {
  return (
    <svg className="scene" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {scenes[type]}
    </svg>
  )
}
