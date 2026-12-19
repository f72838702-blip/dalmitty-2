/**
 * Logo vectoriel DAL-MITTY Market Solution (fidèle à l'enseigne du client :
 * traces de circuit rouge/vert en haut, « DAL- » rouge et « MITTY » vert,
 * « MARKET SOLUTION » noir, barre circuit bleu/vert en bas).
 * SVG responsive : s'adapte à n'importe quelle taille via `className`.
 */
export function LogoDalmitty({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 300"
      className={className}
      role="img"
      aria-label="DAL-MITTY Market Solution"
    >
      {/* ------- Traces de circuit du haut ------- */}
      {/* Ligne rouge : de la pastille gauche au centre */}
      <line x1="60" y1="86" x2="300" y2="86" stroke="#b8352f" strokeWidth="7" />
      <circle cx="60" cy="86" r="11" fill="#b8352f" />
      <circle cx="60" cy="86" r="4.5" fill="#eef1f4" />
      {/* Ligne verte : du centre à la pastille droite */}
      <line x1="300" y1="86" x2="540" y2="86" stroke="#149a83" strokeWidth="7" />
      <circle cx="540" cy="86" r="11" fill="#149a83" />
      <circle cx="540" cy="86" r="4.5" fill="#eef1f4" />

      {/* Pastilles-circuit pointant vers le haut : 3 rouges à gauche, 1 + 2 vertes à droite */}
      <g transform="rotate(-62 208 40)">
        <circle cx="208" cy="40" r="9" fill="#b8352f" />
        <rect x="204.5" y="44" width="7" height="26" rx="3.5" fill="#b8352f" />
      </g>
      <g transform="rotate(-38 260 32)">
        <circle cx="260" cy="32" r="9" fill="#b8352f" />
        <rect x="256.5" y="36" width="7" height="26" rx="3.5" fill="#b8352f" />
      </g>
      <rect x="292" y="12" width="9" height="34" rx="4.5" fill="#b8352f" transform="rotate(-8 296 12)" />
      <circle cx="295" cy="10" r="9.5" fill="#b8352f" />
      <rect x="330" y="14" width="9" height="32" rx="4.5" fill="#149a83" transform="rotate(8 334 14)" />
      <circle cx="336" cy="10" r="9.5" fill="#149a83" />
      <g transform="rotate(38 420 34)">
        <circle cx="420" cy="34" r="9" fill="#149a83" />
        <rect x="416.5" y="38" width="7" height="26" rx="3.5" fill="#149a83" />
      </g>
      <g transform="rotate(62 470 44)">
        <circle cx="470" cy="44" r="9" fill="#149a83" />
        <rect x="466.5" y="48" width="7" height="26" rx="3.5" fill="#149a83" />
      </g>

      {/* ------- Nom ------- */}
      <text
        x="300"
        y="178"
        textAnchor="middle"
        fill="#b8352f"
        style={{ fontSize: 88, fontWeight: 900, letterSpacing: 3, fontFamily: "var(--font-inter, Inter), system-ui, sans-serif" }}
      >
        <tspan fill="#b8352f">DAL-</tspan>
        <tspan fill="#149a83">MITTY</tspan>
      </text>
      <text
        x="300"
        y="216"
        textAnchor="middle"
        className="fill-slate-900 dark:fill-slate-100"
        style={{ fontSize: 30, fontWeight: 700, letterSpacing: 14, fontFamily: "var(--font-inter, Inter), system-ui, sans-serif" }}
      >
        MARKET SOLUTION
      </text>

      {/* ------- Barre de circuit du bas (bleu -> vert) ------- */}
      <line x1="60" y1="248" x2="300" y2="248" stroke="#1c4e93" strokeWidth="7" />
      <line x1="300" y1="248" x2="540" y2="248" stroke="#149a83" strokeWidth="7" />
      <circle cx="60" cy="248" r="11" fill="#1c4e93" />
      <circle cx="60" cy="248" r="4.5" fill="#eef1f4" />
      <circle cx="540" cy="248" r="11" fill="#149a83" />
      <circle cx="540" cy="248" r="4.5" fill="#eef1f4" />

      {/* Pastilles-circuit pointant vers le bas (bleu) */}
      <g transform="rotate(64 232 284)">
        <circle cx="232" cy="284" r="9" fill="#1c4e93" />
        <rect x="228.5" y="256" width="7" height="26" rx="3.5" fill="#1c4e93" />
      </g>
      <g transform="rotate(40 282 292)">
        <circle cx="282" cy="292" r="9" fill="#1c4e93" />
        <rect x="278.5" y="264" width="7" height="26" rx="3.5" fill="#1c4e93" />
      </g>
      <rect x="322" y="258" width="9" height="30" rx="4.5" fill="#1c4e93" transform="rotate(-6 326 258)" />
      <circle cx="325" cy="290" r="9.5" fill="#1c4e93" />
      <rect x="352" y="258" width="9" height="30" rx="4.5" fill="#1c4e93" transform="rotate(10 356 258)" />
      <circle cx="357" cy="290" r="9.5" fill="#1c4e93" />
      <g transform="rotate(-44 452 278)">
        <circle cx="452" cy="278" r="9" fill="#1c4e93" />
        <rect x="448.5" y="250" width="7" height="26" rx="3.5" fill="#1c4e93" />
      </g>
    </svg>
  );
}

export default LogoDalmitty;
