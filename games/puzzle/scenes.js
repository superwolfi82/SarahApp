// Three original dinosaur pictures drawn as SVG (600 × 400). `id` makes gradient ids unique.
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

export const SCENES = [
  {
    draw: longNeck,
    name: { de: 'Langhals-Dino', en: 'long-neck dinosaur' },
    fact: {
      de: 'Langhals-Dinosaurier waren so groß wie ein Haus und fraßen Blätter von hohen Bäumen.',
      en: 'Long-neck dinosaurs were as big as a house and ate leaves from tall trees.',
    },
  },
  {
    draw: tRex,
    name: { de: 'Tyrannosaurus', en: 'Tyrannosaurus' },
    fact: {
      de: 'Der Tyrannosaurus hatte ganz kleine Arme, aber sehr große Zähne. Dinos legten Eier, so wie Vögel.',
      en: 'The Tyrannosaurus had tiny arms but very big teeth. Dinosaurs laid eggs, just like birds.',
    },
  },
  {
    draw: triceratops,
    name: { de: 'Triceratops', en: 'Triceratops' },
    fact: {
      de: 'Der Triceratops hatte drei Hörner. Sein Name bedeutet: Drei-Horn-Gesicht.',
      en: 'The Triceratops had three horns. Its name means: three-horned face.',
    },
  },
];
