// Original pictures (dinosaurs, ocean, space, farm) drawn as SVG (600 × 400). `id` makes gradient ids unique.
export const W = 600;
export const H = 400;

const longNeck = (id) => `
  <defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcaff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#${id}-sky)"/>
  <circle cx="525" cy="70" r="40" fill="#ffd54f"/>
  <g fill="#fff"><ellipse cx="110" cy="70" rx="45" ry="20"/><ellipse cx="150" cy="58" rx="35" ry="22"/><ellipse cx="330" cy="45" rx="40" ry="16"/><ellipse cx="365" cy="52" rx="30" ry="14"/></g>
  <path d="M360 305 L445 150 L475 150 L565 305 Z" fill="#8d6e63"/>
  <path d="M445 150 L475 150 L468 170 L458 162 L452 172 Z" fill="#ff7043"/>
  <g fill="#b0bec5"><circle cx="462" cy="125" r="14"/><circle cx="478" cy="100" r="18"/><circle cx="500" cy="72" r="12"/></g>
  <path d="M0 300 Q120 240 260 290 T600 280 L600 400 L0 400 Z" fill="#9ccc65"/>
  <rect y="315" width="600" height="85" fill="#7cb342"/>
  <path d="M70 330 Q80 250 95 190" stroke="#8d6e63" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g fill="#43a047"><ellipse cx="70" cy="185" rx="40" ry="12" transform="rotate(-25 70 185)"/><ellipse cx="122" cy="185" rx="40" ry="12" transform="rotate(25 122 185)"/><ellipse cx="95" cy="172" rx="12" ry="38"/></g>
  <path d="M155 285 Q70 300 25 245 Q85 290 160 262 Z" fill="#43a047"/>
  <rect x="185" y="290" width="30" height="70" rx="12" fill="#388e3c"/><rect x="225" y="298" width="30" height="66" rx="12" fill="#43a047"/>
  <rect x="285" y="298" width="30" height="66" rx="12" fill="#43a047"/><rect x="320" y="290" width="30" height="70" rx="12" fill="#388e3c"/>
  <ellipse cx="265" cy="270" rx="115" ry="62" fill="#66bb6a"/>
  <ellipse cx="270" cy="295" rx="80" ry="25" fill="#a5d6a7"/>
  <path d="M335 250 Q370 160 405 112 L438 126 Q400 185 368 275 Z" fill="#66bb6a"/>
  <ellipse cx="428" cy="108" rx="34" ry="21" fill="#66bb6a"/>
  <circle cx="436" cy="100" r="5" fill="#263238"/><circle cx="438" cy="98" r="1.6" fill="#fff"/>
  <path d="M440 116 Q450 120 458 112" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#81c784"><circle cx="230" cy="240" r="10"/><circle cx="265" cy="228" r="13"/><circle cx="300" cy="243" r="9"/><circle cx="200" cy="262" r="7"/></g>
  <g><circle cx="470" cy="360" r="8" fill="#ec407a"/><circle cx="500" cy="372" r="7" fill="#fdd835"/><circle cx="540" cy="356" r="8" fill="#ab47bc"/><circle cx="130" cy="375" r="7" fill="#ff7043"/></g>`;

const tRex = (id) => `
  <defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f48fb1"/><stop offset="0.6" stop-color="#ffb74d"/><stop offset="1" stop-color="#ffe0b2"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#${id}-sky)"/>
  <circle cx="420" cy="290" r="75" fill="#fff176"/>
  <path d="M0 300 L90 200 L170 290 L260 210 L360 300 Z" fill="#9575cd"/>
  <path d="M300 300 L420 220 L520 300 L600 240 L600 300 Z" fill="#7e57c2"/>
  <rect y="295" width="600" height="105" fill="#d7a86e"/>
  <g fill="#8bc34a"><path d="M20 400 L30 360 L40 400 Z"/><path d="M230 400 L240 365 L250 400 Z"/><path d="M560 400 L570 362 L580 400 Z"/></g>
  <path d="M540 320 Q530 240 515 170" stroke="#6d4c41" stroke-width="13" fill="none" stroke-linecap="round"/>
  <g fill="#2e7d32"><ellipse cx="490" cy="168" rx="40" ry="11" transform="rotate(-20 490 168)"/><ellipse cx="540" cy="166" rx="40" ry="11" transform="rotate(20 540 166)"/><ellipse cx="515" cy="152" rx="11" ry="36"/></g>
  <path d="M170 255 Q80 250 30 300 Q100 280 175 290 Z" fill="#f4511e"/>
  <rect x="190" y="290" width="38" height="70" rx="14" fill="#e64a19"/><rect x="255" y="290" width="38" height="70" rx="14" fill="#f4511e"/>
  <rect x="180" y="352" width="55" height="16" rx="8" fill="#bf360c"/><rect x="245" y="352" width="55" height="16" rx="8" fill="#bf360c"/>
  <ellipse cx="245" cy="255" rx="90" ry="60" fill="#ff7043" transform="rotate(-15 245 255)"/>
  <ellipse cx="250" cy="275" rx="55" ry="28" fill="#ffab91" transform="rotate(-15 250 275)"/>
  <path d="M305 225 Q320 260 300 268" stroke="#f4511e" stroke-width="10" fill="none" stroke-linecap="round"/>
  <rect x="285" y="120" width="130" height="85" rx="38" fill="#ff7043"/>
  <path d="M330 185 L410 185 Q415 200 400 205 L330 205 Z" fill="#ffab91"/>
  <path d="M340 186 L346 196 L352 186 L358 196 L364 186 L370 196 L376 186 L382 196 L388 186 L394 196 L400 186" stroke="#fff" stroke-width="4" fill="none" stroke-linejoin="round"/>
  <circle cx="345" cy="150" r="15" fill="#fff"/><circle cx="350" cy="150" r="8" fill="#263238"/><circle cx="353" cy="147" r="3" fill="#fff"/>
  <g fill="#ff8a65"><circle cx="230" cy="215" r="8"/><circle cx="200" cy="235" r="6"/><circle cx="260" cy="205" r="6"/></g>
  <ellipse cx="455" cy="370" rx="70" ry="18" fill="#a1887f"/>
  <g><ellipse cx="425" cy="350" rx="18" ry="24" fill="#fafafa"/><ellipse cx="458" cy="345" rx="18" ry="25" fill="#e3f2fd"/><ellipse cx="490" cy="352" rx="17" ry="23" fill="#fff8e1"/></g>
  <g fill="#80cbc4"><circle cx="420" cy="342" r="4"/><circle cx="462" cy="335" r="4"/><circle cx="494" cy="348" r="4"/></g>`;

const triceratops = (id) => `
  <defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a237e"/><stop offset="1" stop-color="#5c6bc0"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#${id}-sky)"/>
  <g fill="#fff9c4"><circle cx="60" cy="50" r="3"/><circle cx="140" cy="90" r="2.5"/><circle cx="210" cy="40" r="3"/><circle cx="300" cy="80" r="2"/><circle cx="380" cy="35" r="3"/><circle cx="560" cy="120" r="2.5"/><circle cx="250" cy="140" r="2"/><circle cx="30" cy="160" r="2.5"/></g>
  <circle cx="480" cy="75" r="40" fill="#fff59d"/><circle cx="498" cy="62" r="36" fill="#1f2a86"/>
  <path d="M0 290 Q150 230 300 280 T600 270 L600 400 L0 400 Z" fill="#33691e"/>
  <rect y="320" width="600" height="80" fill="#2e7d32"/>
  <g><rect x="60" y="300" width="10" height="30" fill="#efebe9"/><ellipse cx="65" cy="300" rx="22" ry="13" fill="#e53935"/><circle cx="58" cy="296" r="3" fill="#fff"/><circle cx="72" cy="300" r="3" fill="#fff"/>
     <rect x="540" y="320" width="9" height="26" fill="#efebe9"/><ellipse cx="544" cy="320" rx="19" ry="11" fill="#e53935"/><circle cx="540" cy="317" r="2.5" fill="#fff"/></g>
  <path d="M175 285 Q100 300 70 270 Q120 295 180 262 Z" fill="#0288d1"/>
  <rect x="190" y="292" width="34" height="62" rx="12" fill="#0277bd"/><rect x="235" y="298" width="34" height="58" rx="12" fill="#0288d1"/>
  <rect x="300" y="298" width="34" height="58" rx="12" fill="#0288d1"/><rect x="340" y="292" width="34" height="62" rx="12" fill="#0277bd"/>
  <ellipse cx="275" cy="268" rx="115" ry="60" fill="#4fc3f7"/>
  <ellipse cx="280" cy="292" rx="80" ry="22" fill="#b3e5fc"/>
  <circle cx="390" cy="225" r="62" fill="#0288d1"/>
  <g fill="#4fc3f7"><circle cx="345" cy="180" r="9"/><circle cx="380" cy="165" r="9"/><circle cx="418" cy="168" r="9"/><circle cx="445" cy="190" r="9"/></g>
  <ellipse cx="420" cy="255" rx="55" ry="40" fill="#4fc3f7"/>
  <path d="M400 222 L392 170 L412 220 Z" fill="#fffde7"/><path d="M440 222 L448 170 L452 226 Z" fill="#fffde7"/><path d="M462 255 L492 240 L466 266 Z" fill="#fffde7"/>
  <circle cx="425" cy="245" r="6" fill="#263238"/><circle cx="427" cy="243" r="2" fill="#fff"/>
  <path d="M440 275 Q452 280 462 272" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g fill="#81d4fa"><circle cx="240" cy="240" r="10"/><circle cx="280" cy="228" r="12"/><circle cx="210" cy="262" r="7"/></g>
  <g fill="#ffee58"><circle cx="120" cy="230" r="4"/><circle cx="160" cy="200" r="3"/><circle cx="520" cy="230" r="4"/><circle cx="500" cy="300" r="3"/></g>`;


const fish = (x, y, c, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">
  <path d="M-22 0 L-36 -12 L-36 12 Z" fill="${c}"/><ellipse rx="24" ry="14" fill="${c}"/>
  <circle cx="11" cy="-3" r="3.5" fill="#263238"/><path d="M-4 -12 Q2 0 -4 12" stroke="rgba(0,0,0,0.2)" stroke-width="2" fill="none"/></g>`;

const ocean = (id) => `
  <defs><linearGradient id="${id}-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset="1" stop-color="#0d47a1"/></linearGradient></defs>
  <rect width="600" height="400" fill="#b3e5fc"/>
  <circle cx="540" cy="30" r="24" fill="#ffd54f"/>
  <rect y="62" width="600" height="338" fill="url(#${id}-sea)"/>
  <path d="M0 62 Q37 50 75 62 T150 62 T225 62 T300 62 T375 62 T450 62 T525 62 T600 62 L600 74 L0 74 Z" fill="#81d4fa"/>
  <g fill="#fff" opacity="0.1"><path d="M120 74 L180 74 L120 360 L40 360 Z"/><path d="M420 74 L470 74 L560 360 L480 360 Z"/></g>
  <path d="M0 360 Q150 332 300 352 T600 345 L600 400 L0 400 Z" fill="#ffe082"/>
  <g stroke="#43a047" stroke-width="9" fill="none" stroke-linecap="round"><path d="M50 365 Q35 330 55 300 Q75 270 55 240"/><path d="M80 362 Q95 325 78 295 Q62 265 85 230"/><path d="M560 352 Q545 318 565 290 Q582 262 560 236"/></g>
  <g stroke="#e1f5fe" stroke-width="7" fill="none" stroke-linecap="round"><path d="M352 122 Q345 80 318 52"/><path d="M352 122 Q360 80 388 52"/><path d="M352 122 L352 46"/></g>
  <g fill="#e1f5fe"><circle cx="312" cy="44" r="6"/><circle cx="394" cy="44" r="6"/><circle cx="352" cy="36" r="6"/></g>
  <path d="M190 196 L118 150 Q112 186 132 200 Q112 214 118 250 Z" fill="#3f51b5"/>
  <path d="M178 200 Q186 122 310 122 Q430 122 440 200 Q430 262 310 264 Q205 264 178 200 Z" fill="#5c6bc0"/>
  <path d="M215 232 Q310 276 432 214 Q415 258 310 264 Q240 262 215 232 Z" fill="#c5cae9"/>
  <ellipse cx="300" cy="238" rx="34" ry="12" transform="rotate(28 300 238)" fill="#3f51b5"/>
  <circle cx="395" cy="182" r="8" fill="#263238"/><circle cx="397" cy="180" r="2.5" fill="#fff"/>
  <path d="M402 214 Q418 222 432 208" stroke="#263238" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="378" cy="200" r="9" fill="#f8bbd0" opacity="0.7"/>
  ${fish(120, 300, '#ff8a65')}${fish(470, 292, '#ffee58', -1)}${fish(510, 150, '#f48fb1', -1)}${fish(170, 110, '#80deea')}
  <g transform="translate(445 362)"><ellipse rx="26" ry="15" fill="#e53935"/><circle cx="-32" cy="-12" r="9" fill="#e53935"/><circle cx="32" cy="-12" r="9" fill="#e53935"/>
    <line x1="-8" y1="-12" x2="-10" y2="-26" stroke="#e53935" stroke-width="3"/><line x1="8" y1="-12" x2="10" y2="-26" stroke="#e53935" stroke-width="3"/>
    <circle cx="-10" cy="-28" r="4.5" fill="#263238"/><circle cx="10" cy="-28" r="4.5" fill="#263238"/></g>
  <path transform="translate(175 372)" d="M0 -18 L5 -6 L18 -6 L8 2 L12 15 L0 7 L-12 15 L-8 2 L-18 -6 L-5 -6 Z" fill="#ff7043"/>
  <g fill="none" stroke="#e1f5fe" stroke-width="2.5"><circle cx="460" cy="230" r="7"/><circle cx="470" cy="205" r="5"/><circle cx="462" cy="185" r="3.5"/><circle cx="240" cy="320" r="6"/><circle cx="250" cy="298" r="4"/></g>`;

// Deterministic "random" stars so every puzzle piece shows the same sky.
const STARS = Array.from({ length: 46 }, (_, i) => [(i * 137.5) % 600, (i * 89.3 + 17) % 400, 1 + (i % 3)]);

const space = (id) => `
  <defs><linearGradient id="${id}-night" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1b4c"/><stop offset="1" stop-color="#4a148c"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#${id}-night)"/>
  <g fill="#fff">${STARS.map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}"/>`).join('')}</g>
  <circle cx="80" cy="340" r="95" fill="#1e88e5"/>
  <g fill="#66bb6a"><path d="M20 280 Q60 250 90 280 Q80 320 40 315 Q10 305 20 280 Z"/><path d="M110 330 Q150 310 160 350 Q140 390 110 380 Q95 355 110 330 Z"/></g>
  <ellipse cx="60" cy="262" rx="30" ry="7" fill="#fff" opacity="0.7"/>
  <circle cx="520" cy="72" r="38" fill="#eceff1"/>
  <g fill="#cfd8dc"><circle cx="508" cy="60" r="8"/><circle cx="532" cy="85" r="10"/><circle cx="538" cy="55" r="5"/></g>
  <g transform="rotate(-14 470 268)">
    <path d="M378 268 A92 22 0 0 1 562 268" stroke="#ffe0b2" stroke-width="11" fill="none"/>
    <circle cx="470" cy="268" r="48" fill="#ffb74d"/>
    <path d="M425 252 Q470 244 515 252" stroke="#ef6c00" stroke-width="6" fill="none" opacity="0.6"/><path d="M424 282 Q470 290 516 282" stroke="#ef6c00" stroke-width="6" fill="none" opacity="0.6"/>
    <path d="M378 268 A92 22 0 0 0 562 268" stroke="#ffe0b2" stroke-width="11" fill="none"/>
  </g>
  <g transform="rotate(35 270 190)">
    <path d="M250 290 Q270 350 290 290 Z" fill="#ff9800"/><path d="M258 290 Q270 325 282 290 Z" fill="#ffeb3b"/>
    <path d="M240 250 L210 300 L245 290 Z" fill="#e53935"/><path d="M300 250 L330 300 L295 290 Z" fill="#e53935"/>
    <path d="M270 90 Q310 140 305 290 L235 290 Q230 140 270 90 Z" fill="#eceff1"/>
    <path d="M270 90 Q290 112 298 135 L242 135 Q250 112 270 90 Z" fill="#e53935"/>
    <circle cx="270" cy="185" r="20" fill="#90caf9" stroke="#78909c" stroke-width="6"/>
    <circle cx="263" cy="178" r="5" fill="#fff" opacity="0.8"/>
    <rect x="262" y="290" width="16" height="10" fill="#78909c"/>
  </g>
  <path d="M150 60 L230 100" stroke="#fff59d" stroke-width="3" stroke-linecap="round" opacity="0.8"/><circle cx="232" cy="101" r="5" fill="#fff59d"/>`;

const farm = (id) => `
  <defs><linearGradient id="${id}-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#${id}-day)"/>
  <circle cx="70" cy="62" r="36" fill="#ffd54f"/>
  <g fill="#fff"><ellipse cx="230" cy="60" rx="42" ry="18"/><ellipse cx="265" cy="50" rx="32" ry="20"/><ellipse cx="470" cy="40" rx="36" ry="15"/></g>
  <path d="M0 230 Q150 170 300 220 T600 200 L600 400 L0 400 Z" fill="#aed581"/>
  <rect y="290" width="600" height="110" fill="#8bc34a"/>
  <rect x="62" y="170" width="18" height="90" fill="#795548"/>
  <g fill="#43a047"><circle cx="71" cy="150" r="42"/><circle cx="40" cy="178" r="28"/><circle cx="102" cy="178" r="28"/></g>
  <g fill="#e53935"><circle cx="58" cy="148" r="6"/><circle cx="90" cy="165" r="6"/><circle cx="72" cy="128" r="6"/></g>
  <rect x="385" y="160" width="160" height="140" fill="#c62828"/>
  <path d="M370 166 L465 95 L560 166 Z" fill="#8e2424"/>
  <rect x="440" y="125" width="50" height="30" fill="#fff8e1"/><path d="M440 125 L490 155 M490 125 L440 155" stroke="#c62828" stroke-width="4"/>
  <rect x="430" y="220" width="70" height="80" fill="#fff8e1"/>
  <path d="M430 220 L500 300 M500 220 L430 300" stroke="#c62828" stroke-width="6"/><rect x="430" y="220" width="70" height="80" fill="none" stroke="#fff8e1" stroke-width="6"/>
  <g fill="#fff"><rect x="0" y="270" width="370" height="8"/><rect x="0" y="292" width="370" height="8"/>
    ${[10, 70, 130, 190, 250, 310, 360].map((x) => `<rect x="${x}" y="255" width="10" height="55"/>`).join('')}</g>
  <g transform="translate(205 318)">
    <rect x="-70" y="10" width="14" height="45" rx="6" fill="#eeeeee"/><rect x="-40" y="10" width="14" height="45" rx="6" fill="#e0e0e0"/>
    <rect x="25" y="10" width="14" height="45" rx="6" fill="#eeeeee"/><rect x="52" y="10" width="14" height="45" rx="6" fill="#e0e0e0"/>
    <rect x="-80" y="-45" width="160" height="72" rx="32" fill="#fafafa"/>
    <path d="M-60 -40 Q-30 -45 -35 -15 Q-60 -5 -65 -25 Z" fill="#424242"/><path d="M15 -5 Q40 -15 45 10 Q20 25 10 10 Z" fill="#424242"/>
    <ellipse cx="0" cy="25" rx="16" ry="10" fill="#f8bbd0"/>
    <path d="M-80 -15 Q-100 -10 -98 20" stroke="#fafafa" stroke-width="6" fill="none"/>
    <g transform="translate(92 -48)">
      <path d="M-14 -28 Q-20 -42 -8 -40" stroke="#bcaaa4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M14 -28 Q20 -42 8 -40" stroke="#bcaaa4" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-26" cy="-18" rx="13" ry="7" fill="#424242"/><ellipse cx="26" cy="-18" rx="13" ry="7" fill="#fafafa"/>
      <rect x="-22" y="-32" width="44" height="52" rx="20" fill="#fafafa"/>
      <ellipse cx="0" cy="18" rx="24" ry="16" fill="#f48fb1"/>
      <circle cx="-8" cy="18" r="3.5" fill="#ad1457"/><circle cx="8" cy="18" r="3.5" fill="#ad1457"/>
      <circle cx="-10" cy="-10" r="5" fill="#263238"/><circle cx="10" cy="-10" r="5" fill="#263238"/>
    </g>
  </g>
  <g transform="translate(470 352)">
    <path d="M-30 -5 L-46 -22 L-40 0 Z" fill="#8d6e63"/>
    <ellipse rx="30" ry="22" fill="#fff"/><circle cx="24" cy="-22" r="15" fill="#fff"/>
    <path d="M18 -36 Q22 -46 26 -36 Q30 -46 34 -34" fill="#e53935"/><path d="M38 -22 L50 -18 L38 -14 Z" fill="#ffa000"/>
    <ellipse cx="26" cy="-10" rx="4" ry="6" fill="#e53935"/><circle cx="28" cy="-25" r="3" fill="#263238"/>
    <line x1="-6" y1="20" x2="-8" y2="34" stroke="#ffa000" stroke-width="3"/><line x1="8" y1="20" x2="8" y2="34" stroke="#ffa000" stroke-width="3"/>
  </g>
  ${[[530, 372], [556, 378]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#fff176"/><circle cx="8" cy="-10" r="7" fill="#fff176"/><path d="M14 -11 L20 -9 L14 -7 Z" fill="#ffa000"/><circle cx="9" cy="-12" r="1.8" fill="#263238"/></g>`).join('')}
  <g><circle cx="30" cy="370" r="7" fill="#ec407a"/><circle cx="330" cy="375" r="7" fill="#fdd835"/><circle cx="360" cy="360" r="6" fill="#ab47bc"/></g>`;

export const SCENES = [
  {
    draw: longNeck,
    name: { de: 'Langhals-Dino', en: 'Long-neck dino' },
    obj: { de: 'den Langhals-Dino', en: 'the long-neck dinosaur' },
    cheer: { de: 'Roaaar!', en: 'Roaaar!' },
    fact: {
      de: 'Langhals-Dinosaurier waren so groß wie ein Haus und fraßen Blätter von hohen Bäumen.',
      en: 'Long-neck dinosaurs were as big as a house and ate leaves from tall trees.',
    },
  },
  {
    draw: tRex,
    name: { de: 'Tyrannosaurus', en: 'Tyrannosaurus' },
    obj: { de: 'den Tyrannosaurus', en: 'the Tyrannosaurus' },
    cheer: { de: 'Roaaar!', en: 'Roaaar!' },
    fact: {
      de: 'Der Tyrannosaurus hatte ganz kleine Arme, aber sehr große Zähne. Dinos legten Eier, so wie Vögel.',
      en: 'The Tyrannosaurus had tiny arms but very big teeth. Dinosaurs laid eggs, just like birds.',
    },
  },
  {
    draw: triceratops,
    name: { de: 'Triceratops', en: 'Triceratops' },
    obj: { de: 'den Triceratops', en: 'the Triceratops' },
    cheer: { de: 'Roaaar!', en: 'Roaaar!' },
    fact: {
      de: 'Der Triceratops hatte drei Hörner. Sein Name bedeutet: Drei-Horn-Gesicht.',
      en: 'The Triceratops had three horns. Its name means: three-horned face.',
    },
  },
  {
    draw: ocean,
    name: { de: 'Wal im Meer', en: 'Whale in the sea' },
    obj: { de: 'den Wal im Meer', en: 'the whale in the sea' },
    cheer: { de: 'Platsch!', en: 'Splash!' },
    fact: {
      de: 'Wale sind keine Fische. Sie atmen Luft wie wir und kommen dafür nach oben.',
      en: 'Whales are not fish. They breathe air like us and come up to the surface for it.',
    },
  },
  {
    draw: space,
    name: { de: 'Rakete im Weltall', en: 'Rocket in space' },
    obj: { de: 'die Rakete im Weltall', en: 'the rocket in space' },
    cheer: { de: '3, 2, 1, los!', en: '3, 2, 1, lift-off!' },
    fact: {
      de: 'Der Saturn hat Ringe aus Eis und Steinen. Und wir wohnen auf dem blauen Planeten, der Erde.',
      en: 'Saturn has rings made of ice and rocks. And we live on the blue planet, the Earth.',
    },
  },
  {
    draw: farm,
    name: { de: 'Bauernhof', en: 'Farm' },
    obj: { de: 'den Bauernhof', en: 'the farm' },
    cheer: { de: 'Muuuh!', en: 'Moooo!' },
    fact: {
      de: 'Kühe geben Milch und Hühner legen Eier. Daraus kann man Pfannkuchen backen!',
      en: 'Cows give milk and hens lay eggs. You can make pancakes with them!',
    },
  },
];
