import fs from 'node:fs';
const dir = 'public/yearbook/illustrations';
fs.mkdirSync(dir, { recursive: true });
const palette = [
  '#d98d72',
  '#a6bdc9',
  '#c4ba83',
  '#c5add2',
  '#d7ad82',
  '#89aca1',
  '#dfb2ba',
  '#91a8c4',
];
const skin = [
  '#d99b70',
  '#f0bd91',
  '#b97955',
  '#e6ae87',
  '#c78c62',
  '#f0bd91',
  '#ad704d',
  '#dda77c',
];
const hair = [
  '#514039',
  '#463a34',
  '#343433',
  '#574133',
  '#3a3330',
  '#3b302b',
  '#3d332c',
  '#42332d',
];
function child(i, x, y, s = 1, grad = false) {
  const girl = i % 3 !== 0;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="97" rx="45" ry="8" fill="#536745" opacity=".12"/><path d="M-15 66l-5 26M15 66l5 26" stroke="${skin[i % 8]}" stroke-width="13" stroke-linecap="round"/><path d="M-21 92h-9M20 92h10" stroke="#695a48" stroke-width="12" stroke-linecap="round"/><path d="M-29 18Q-42 34-42 53M29 18Q42 31 43 49" fill="none" stroke="${skin[i % 8]}" stroke-width="12" stroke-linecap="round"/><path d="M-25 11Q0 2 25 11L32 68H-32Z" fill="${palette[i % 8]}"/><path d="M-11 9l11 12 11-12" fill="#fff8e7"/><circle cx="0" cy="-20" r="31" fill="${hair[i % 8]}"/>${girl ? `<circle cx="-29" cy="-14" r="15" fill="${hair[i % 8]}"/><circle cx="29" cy="-14" r="15" fill="${hair[i % 8]}"/>` : ''}<ellipse cx="0" cy="-15" rx="27" ry="29" fill="${skin[i % 8]}"/><path d="M-28-22Q-27-55 0-49Q29-50 29-20Q8-24 3-39Q-5-20-28-22" fill="${hair[i % 8]}"/><circle cx="-9" cy="-14" r="2" fill="#453830"/><circle cx="10" cy="-14" r="2" fill="#453830"/><ellipse cx="-16" cy="-5" rx="5" ry="3" fill="#d37f70" opacity=".55"/><ellipse cx="16" cy="-5" rx="5" ry="3" fill="#d37f70" opacity=".55"/><path d="M-5-3Q0 3 6-3" fill="none" stroke="#7c4a39" stroke-width="2" stroke-linecap="round"/>${girl ? '<path d="M20-38l9-9 4 12-13-3" fill="#efcc79"/>' : ''}${grad ? '<path d="M-40-44L0-61 40-44 0-30Z" fill="#596e63"/><path d="M29-42v26" stroke="#dfbc69" stroke-width="3"/>' : ''}</g>`;
}
const defs = `<defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".075"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter></defs>`;
function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${body}<rect width="100%" height="100%" fill="transparent" filter="url(#grain)"/></svg>`;
}
function flower(x, y, c = '#dfb2a1', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-5 18 0 38M0 25q-22-4-13-17M0 31q19-1 13-13" fill="#8caa7a" stroke="#8caa7a" stroke-width="2"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="7" ry="12" cy="-8" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#d5a653"/></g>`;
}
const clouds = `<path d="M40 76q-13-24 14-28 7-28 29-10 24-10 25 16 30 8 12 25Z" fill="#fffaf0"/><path d="M390 58q-10-22 12-25 14-27 31-6 27-7 24 17 20 16-5 21Z" fill="#fffaf0"/>`;
let cover = `<rect width="600" height="400" fill="#eee9d4"/><path d="M-50 320Q140 130 320 290T660 280V420H-50Z" fill="#bfc7a0"/><path d="M-50 330Q160 240 320 330T660 280V420H-50Z" fill="#a6b48a"/>${clouds}<path d="M215 118a85 85 0 0 1 170 0" fill="none" stroke="#c7826d" stroke-width="17"/><path d="M232 118a68 68 0 0 1 136 0" fill="none" stroke="#dfbb70" stroke-width="16"/><path d="M248 118a52 52 0 0 1 104 0" fill="none" stroke="#9cae9f" stroke-width="15"/><path d="M263 118a37 37 0 0 1 74 0" fill="none" stroke="#a6b9c7" stroke-width="14"/>`;
cover +=
  child(2, 155, 215, 1.05) +
  child(4, 438, 217, 1.05) +
  child(1, 227, 246, 1.12) +
  child(0, 365, 246, 1.12) +
  child(5, 298, 261, 1.15);
cover +=
  flower(50, 290, '#e3b87c', 1.3) +
  flower(545, 305, '#d69a90', 1.2) +
  flower(92, 345, '#f5e5c0', 0.7) +
  flower(498, 350, '#e3b87c', 0.8);
fs.writeFileSync(`${dir}/cover.svg`, svg(600, 400, cover));
for (let i = 0; i < 11; i++) {
  fs.writeFileSync(
    `${dir}/portrait-${i}.svg`,
    svg(
      300,
      300,
      `<rect width="300" height="300" fill="${['#e5e9da', '#ede0d7', '#dfe8ed', '#ece4ef'][i % 4]}"/><circle cx="150" cy="144" r="112" fill="#fff8e7" opacity=".55"/>${child(i % 8, 150, 165, 1.75)}${flower(36, 250, palette[i % 8], 0.7)}`,
    ),
  );
}
for (let i = 0; i < 8; i++) {
  let bg = ['#e7dfca', '#dfe8d4', '#e4e1d0', '#dce6dc', '#eadfd6', '#e0e7e5', '#e8e0ce', '#e0e7df'][
    i
  ];
  let body = `<rect width="800" height="500" fill="${bg}"/>${clouds}<circle cx="705" cy="75" r="30" fill="#e8c87c"/><path d="M0 368Q150 290 400 350T800 320V500H0Z" fill="#b9c5a1"/>`;
  if (i % 3 === 0)
    body += `<path d="M180 130h440v210H180Z" fill="#efe4c9"/><path d="M150 140L400 30l250 110Z" fill="#ba816e"/><path d="M365 240h70v100h-70Z" fill="#9ea991"/><path d="M220 175h90v70h-90ZM490 175h90v70h-90Z" fill="#adc6d0"/><path d="M264 175v70M220 209h90M535 175v70M490 209h90" stroke="#fff8e7" stroke-width="6"/>`;
  if (i % 3 === 1)
    body += `<path d="M100 100v255M690 60v290" stroke="#a7906d" stroke-width="16"/><circle cx="100" cy="110" r="88" fill="#99ad87"/><circle cx="690" cy="100" r="98" fill="#9eaf8e"/><path d="M300 170h180M320 170v150M460 170v150" stroke="#bc9475" stroke-width="12"/><path d="M350 175v95M420 175v95" stroke="#78857b" stroke-width="3"/><path d="M345 273h80" stroke="#bc9475" stroke-width="10"/>`;
  if (i % 3 === 2)
    body += `<path d="M80 90h640v190H80Z" fill="#7e9484"/><path d="M140 145l35-20 30 25M250 155q30-60 60 0M550 150l20-35 25 35" fill="none" stroke="#fff8e7" stroke-width="4"/><path d="M60 350h680" stroke="#bf9b78" stroke-width="24"/>`;
  for (let j = 0; j < 8; j++)
    body += child((j + i) % 8, 76 + j * 92, 340 + (j % 2) * 17, 0.9, i === 6);
  body += flower(35, 390, '#e0bc7d', 1.2) + flower(755, 393, '#cf9b8e', 1.4);
  fs.writeFileSync(`${dir}/scene-${i}.svg`, svg(800, 500, body));
}
fs.writeFileSync(
  'public/yearbook/animations/star.json',
  JSON.stringify({
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 90,
    w: 100,
    h: 100,
    nm: 'Little sparkle',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Star',
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { t: 0, s: [45], e: [100] },
              { t: 45, s: [100], e: [45] },
              { t: 90, s: [45] },
            ],
          },
          r: {
            a: 1,
            k: [
              { t: 0, s: [0], e: [30] },
              { t: 90, s: [30] },
            ],
          },
          p: { a: 0, k: [50, 50, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { t: 0, s: [80, 80, 100], e: [100, 100, 100] },
              { t: 45, s: [100, 100, 100], e: [80, 80, 100] },
              { t: 90, s: [80, 80, 100] },
            ],
          },
        },
        shapes: [
          {
            ty: 'sr',
            sy: 1,
            d: 1,
            pt: { a: 0, k: 5 },
            p: { a: 0, k: [0, 0] },
            r: { a: 0, k: 0 },
            or: { a: 0, k: 30 },
            os: { a: 0, k: 8 },
            ir: { a: 0, k: 15 },
            is: { a: 0, k: 0 },
          },
          { ty: 'fl', c: { a: 0, k: [0.88, 0.7, 0.39, 1] }, o: { a: 0, k: 100 }, r: 1 },
        ],
        ip: 0,
        op: 90,
        st: 0,
        bm: 0,
      },
    ],
  }),
);
// Adult portraits are intentionally distinct from the fictional pupils.
for (let i = 8; i < 11; i++) {
  const n = i - 8;
  const hijab = n === 2;
  const body = `<rect width="300" height="300" fill="${['#e2e7d4', '#e7dfd3', '#dce6e7'][n]}"/><circle cx="150" cy="146" r="111" fill="#fff8e7" opacity=".65"/><path d="M65 300v-50q8-51 65-58h40q57 7 65 58v50" fill="${['#a0ac89', '#b98776', '#91a8ab'][n]}"/><path d="M128 176v31l22 18 22-18v-31" fill="#dba77c"/><path d="M125 198l25 27-29 24-13-42M175 198l-25 27 29 24 13-42" fill="#f3ead6"/>${hijab ? '<path d="M94 136q-4-76 56-76t56 76l22 91-78 35-78-35Z" fill="#c1b394"/>' : '<ellipse cx="150" cy="126" rx="59" ry="71" fill="#484039"/>'}<ellipse cx="150" cy="139" rx="46" ry="57" fill="#dfa97f"/>${hijab ? '<path d="M102 129q-10-65 48-65 57 0 48 65-37-11-48-34-15 24-48 34" fill="#c1b394"/>' : '<path d="M101 125q-9-72 49-72 59 0 51 74-33-2-48-38-20 29-52 36" fill="#484039"/>'}<path d="M126 135q5-4 10 0M166 135q5-4 10 0" fill="none" stroke="#544034" stroke-width="2"/><circle cx="132" cy="141" r="2.6" fill="#483a31"/><circle cx="170" cy="141" r="2.6" fill="#483a31"/><path d="M145 155h7M139 168q12 9 24-1" fill="none" stroke="#a96e52" stroke-width="2" stroke-linecap="round"/>${n === 0 ? '<g fill="none" stroke="#766649" stroke-width="2"><ellipse cx="132" cy="141" rx="17" ry="13"/><ellipse cx="170" cy="141" rx="17" ry="13"/><path d="M149 140h4"/></g>' : ''}<circle cx="107" cy="153" r="4" fill="#d9bd76"/><circle cx="194" cy="153" r="4" fill="#d9bd76"/><path d="M150 228v72" stroke="#66775b" opacity=".3" stroke-width="2"/><circle cx="150" cy="255" r="3" fill="#e3d7b6"/>${flower(37, 264, '#d6ae83', 0.6)}`;
  fs.writeFileSync(`${dir}/portrait-${i}.svg`, svg(300, 300, body));
}
