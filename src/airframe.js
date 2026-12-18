// Top view, with opposite pairs of three-blade propellers.
const rotor = (x, y, direction, angle) => `
  <g transform="translate(${x} ${y})">
    <circle r="101" fill="#101113" stroke="#46474a" stroke-width="8"/>
    <circle r="103" stroke="url(#alloy)" stroke-width="3"/>
    <circle r="98" stroke="#aaa" stroke-width=".8"/>
    <circle r="91" stroke="#474849" stroke-dasharray="1 5"/>
    ${[0,120,240].map(a => `<path transform="rotate(${a})" d="M-4 14 L-3 94 L-9 99 H9 L3 94 L4 14Z" fill="#333538" stroke="#888"/>`).join('')}
    <circle r="24" stroke="url(#alloy)" stroke-width="5" fill="#151719"/>
    <g transform="scale(${direction} 1) rotate(${angle})">
      ${[0,120,240].map(a => `<g transform="rotate(${a})">
        <path d="M-6 -7 C-9 -26 -40 -51 -29 -83 Q-26 -94 -8 -91 C16 -86 6 -50 7 -9Z" fill="url(#prop)" stroke="#d4d7d8"/>
        <path d="M-2 -13 Q-6 -60 -20 -88" stroke="#eee" opacity=".6"/>
      </g>`).join('')}
    </g>
    <circle r="13" fill="url(#alloy)" stroke="#222"/>
    <circle r="6" fill="#222" stroke="#888"/>
    <circle r="3" fill="#d9f959"/>
  </g>`;

export const airframe = `
<svg viewBox="0 0 560 490" role="img" aria-label="Top view of the Air75 II with four ducted three-blade propellers, central camera and rear antenna">
  <defs>
    <linearGradient id="alloy" x2=".7" y2="1">
      <stop stop-color="#fafafa"/><stop offset=".28" stop-color="#61666c"/>
      <stop offset=".52" stop-color="#c3cad0"/><stop offset=".72" stop-color="#414244"/><stop offset="1" stop-color="#d2d3d5"/>
    </linearGradient>
    <linearGradient id="prop">
      <stop stop-color="#53565d"/><stop offset=".36" stop-color="#b7bbbf"/>
      <stop offset=".6" stop-color="#e7e7e7"/><stop offset=".8" stop-color="#93979d"/><stop offset="1" stop-color="#383b3e"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="#626363" stroke-width=".8">
    <path d="M280 0V490M0 245H560" stroke-dasharray="2 6"/>
    <path d="M16 27H38 M27 16V38 M522 27H544 M533 16V38 M16 463H38 M27 452V474 M522 463H544 M533 452V474"/>
  </g>
  <g fill="none" stroke-linejoin="round">
    <path d="M280 293V462" stroke="#ababab" stroke-width="4"/>
    <path d="M280 398V473" stroke="#eee" stroke-width="9"/>
    <path d="M280 408V469" stroke="#555" stroke-width="6"/>
    <rect x="223" y="188" width="114" height="114" rx="10" transform="rotate(45 280 245)" stroke="url(#alloy)" stroke-width="7" fill="#212325"/>
    ${rotor(169,134,1,25)}
    ${rotor(391,134,-1,53)}
    ${rotor(169,356,-1,6)}
    ${rotor(391,356,1,72)}
    <rect x="240" y="205" width="80" height="80" rx="8" transform="rotate(45 280 245)" stroke="#999" stroke-width="2" fill="#111"/>
    <path d="M258 218L280 178L302 218L338 245L301 274L280 312L259 274L222 245Z" stroke="url(#alloy)" stroke-width="4" fill="#313337"/>
    <path d="M258 220H302L306 253L280 294L254 253Z" stroke="#d9f959" stroke-width="3" fill="#1a1d11"/>
    <path d="M264 237L280 271L296 237 M262 251L280 283L298 251" stroke="#d9f959"/>
    <rect x="258" y="193" width="44" height="36" rx="6" fill="url(#alloy)" stroke="#fff"/>
    <path d="M266 194V179H294V194Z" stroke="#eee" fill="#141414"/>
    <path d="M268 183H292 M268 188H292" stroke="#777"/>
    ${[[232,245],[328,245],[280,301],[280,211]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" stroke="#ddd" fill="#101010"/>`).join('')}
    <path d="M274 25L280 14L286 25" stroke="#d9f959" stroke-width="2"/>
  </g>
</svg>`;
