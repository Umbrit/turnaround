/* Turnaround: one picture for each company, in the Sticky Note style.
   Every picture is drawn on a 240 by 150 grid with thick black ink. Pass tag = true for the big version with a price tag. */
const ART = (() => {
  const INK = '#111', Y = '#ffd84d', B = '#2448ff', W = '#fff', R = '#e8402a';
  const shadow = (cx = 121, rx = 104) => `<ellipse cx="${cx}" cy="138" rx="${rx}" ry="5" fill="${INK}" opacity=".18"/>`;
  /* A paper price tag on a string, sized to its text. */
  const tag = (x, y, rot, t, sx, sy) => {
    const w = Math.round(t.length * 7.2 + 12);
    return `<path d="M${sx} ${sy}L${x} ${y}" stroke="${INK}" stroke-width="1.8"/><g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0h${w}l8 9.5-8 9.5H0z" fill="${W}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="${w + 1.5}" cy="9.5" r="2.2" fill="${INK}"/><text x="${w / 2}" y="14" text-anchor="middle" font-size="12" font-weight="800" fill="${INK}" style="stroke:none">${t}</text></g>`;
  };
  const svg = body => `<svg viewBox="0 0 240 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${body}</svg>`;

  const wheel = (cx, cy) => {
    let d = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .2; d += `M${cx} ${cy}L${(cx + 27 * Math.cos(a)).toFixed(1)} ${(cy + 27 * Math.sin(a)).toFixed(1)}`; }
    return `<path d="${d}" stroke="${INK}" stroke-width="1.4" opacity=".5"/><circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="33" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="5" fill="${INK}"/>`;
  };
  const bike = t => svg(`${shadow()}
${wheel(58, 100)}${wheel(184, 100)}
<path d="M116 89 58 94M116 115 58 106" stroke="${INK}" stroke-width="2.2" fill="none"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M58 100 100 54 164 48M58 100 116 102 100 54M116 102 170 66 164 48M170 66 184 100" stroke="${INK}" stroke-width="12"/><path d="M58 100 100 54 164 48M58 100 116 102 100 54M116 102 170 66 164 48M170 66 184 100" stroke="${B}" stroke-width="6.5"/></g>
<g transform="translate(138 77) rotate(-33.7)"><rect x="-23" y="-8.5" width="46" height="17" rx="5" fill="${INK}"/><path d="M2-5.5-5 1h5l-2 5.5L5-1H0z" fill="${Y}"/></g>
<path d="M100 54 96 38" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M80 37c9-6 22-6 32-1l-2 5c-9-3-19-3-28 1z" fill="${INK}"/>
<path d="M164 48 160 33M155 33 174 29" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
<circle cx="176" cy="55" r="4.5" fill="${Y}" stroke="${INK}" stroke-width="2.5"/>
<circle cx="116" cy="102" r="12" fill="${W}" stroke="${INK}" stroke-width="3"/><circle cx="116" cy="102" r="4.5" fill="${INK}"/>
<path d="M116 102 124 118" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><rect x="117" y="116" width="15" height="5" rx="2" fill="${INK}"/>
${t ? tag(181, 44, 16, '£1,500', 172, 31) : ''}`);

  /* Gullrock Creamery: an ice cream van with a cone on the side. */
  const van = t => {
    let awn = '';
    for (let i = 0; i < 6; i++) awn += `<path d="M${100 + i * 8} 46h8v8a4 4 0 0 1-8 0z" fill="${i % 2 ? W : Y}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
    return svg(`${shadow(120, 100)}
<rect x="24" y="34" width="132" height="86" rx="10" fill="${W}" stroke="${INK}" stroke-width="4"/>
<rect x="24" y="98" width="132" height="12" fill="${B}" stroke="${INK}" stroke-width="3"/>
<path d="M156 56h30l22 28v28a8 8 0 0 1-8 8h-44z" fill="${B}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M164 63h19l15 20h-34z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="203" cy="99" r="4.5" fill="${Y}" stroke="${INK}" stroke-width="2.4"/>
<rect x="100" y="54" width="48" height="36" rx="3" fill="${INK}"/>
${awn}
<path d="M47 96 35 62h26z" fill="${Y}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M39 74 54 66M41 82 57 74M44 90 58 82M54 64 40 75" stroke="${INK}" stroke-width="1.8" opacity=".55"/>
<circle cx="48" cy="56" r="12" fill="${R}" stroke="${INK}" stroke-width="3"/>
<path d="M38 50c2-9 18-11 21-1" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
<circle cx="49" cy="42" r="4" fill="${R}" stroke="${INK}" stroke-width="2.4"/>
<path d="M76 46v20M67 51l18 10M85 51 67 61" stroke="${B}" stroke-width="3" stroke-linecap="round"/>
<circle cx="62" cy="122" r="15" fill="${INK}"/><circle cx="62" cy="122" r="6" fill="${W}"/>
<circle cx="182" cy="122" r="15" fill="${INK}"/><circle cx="182" cy="122" r="6" fill="${W}"/>
${t ? tag(158, 18, 8, '£36,000', 176, 56) : ''}`);
  };

  /* Boxfort Games: a card game box with a pigeon, cards and a meeple. */
  const game = t => svg(`${shadow(122, 100)}
<path d="M38 36l14-12h104l-14 12z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M142 36l14-12v84l-14 12z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<rect x="38" y="36" width="104" height="84" rx="4" fill="${B}" stroke="${INK}" stroke-width="4"/>
<circle cx="90" cy="78" r="29" fill="${W}" stroke="${INK}" stroke-width="3.5"/>
<path d="M70 86c4-14 18-21 30-15l12 2-6 7c2 8-6 14-16 14H74z" fill="${INK}"/>
<circle cx="104" cy="68" r="7.5" fill="${INK}"/><path d="M110 66l7 2-7 3z" fill="${Y}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="105" cy="66.5" r="1.8" fill="${W}"/>
<path d="M78 82c6-5 14-6 20-2" fill="none" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(176 92) rotate(-14)"><rect x="-17" y="-25" width="34" height="50" rx="4" fill="${W}" stroke="${INK}" stroke-width="3"/><rect x="-11" y="-19" width="22" height="38" rx="2" fill="${B}"/></g>
<g transform="translate(188 88) rotate(8)"><rect x="-17" y="-25" width="34" height="50" rx="4" fill="${W}" stroke="${INK}" stroke-width="3"/><path d="M-10-8h20v14h-20z" fill="${Y}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-10-8 0 1l10-9" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>
<g transform="translate(150 124)"><path d="M-15 8-6-4-17-8c-3-2-2-8 3-8h28c5 0 6 6 3 8L6-4l9 12c1 3-1 5-4 5H3L0 9l-3 4h-8c-3 0-5-2-4-5z" fill="${Y}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-23" r="7.5" fill="${Y}" stroke="${INK}" stroke-width="3"/></g>
${t ? tag(196, 30, 14, '£10', 190, 56) : ''}`);

  /* Crustworthy Bakery: a loaf and a stacked sandwich. */
  const bread = t => svg(`${shadow(118, 104)}
<path d="M24 120c-5-36 26-66 74-66s79 30 74 66z" fill="#f2b84b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<g stroke-linecap="round"><path d="M58 76l16 22M88 66l16 26M120 68l14 22" stroke="${INK}" stroke-width="10"/><path d="M58 76l16 22M88 66l16 26M120 68l14 22" stroke="#ffe7a8" stroke-width="4.5"/></g>
<path d="M32 104c22 6 108 6 132 0" fill="none" stroke="${INK}" stroke-width="2" opacity=".35"/>
<g transform="translate(176 76)">
<path d="M-38 34h76a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6h-76a6 6 0 0 1-6-6v-4a6 6 0 0 1 6-6z" fill="#f2b84b" stroke="${INK}" stroke-width="3.5"/>
<path d="M-40 30h80v6h-80z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-42 22c6 6 12-2 18 4s12-2 18 4 12-2 18 4 12-2 18 4 12-2 18 2v-8h-90z" fill="${R}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-44 14h88v8h-6l-4 8-4-8h-74z" fill="${Y}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-38-6h76c8 0 12 6 10 14l-2 6h-92l-2-6c-2-8 2-14 10-14z" fill="#f2b84b" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M-28 1h12M-4 1h12M20 1h10" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
</g>
${t ? tag(30, 30, -10, '£2.10', 52, 58) : ''}`);

  /* Kestrel Coffee Roasters: a bag of beans with a bird on it, a cup and a few beans. */
  const coffee = t => {
    const bean = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="7" ry="9.5" fill="${INK}"/><path d="M0-7c-3 4 3 10 0 14" fill="none" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/></g>`;
    return svg(`${shadow(118, 104)}
<path d="M40 40h82l8 88H32z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M38 28h86v14H38z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M46 35h70" stroke="${W}" stroke-width="2" stroke-dasharray="4 4"/>
<rect x="46" y="62" width="70" height="46" rx="6" fill="${B}" stroke="${INK}" stroke-width="3"/>
<path d="M56 80c9-7 17-8 25 1 8-9 16-8 25-1-8-1-15 2-20 9l-5 8-5-8c-5-7-12-10-20-9z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M156 64h52l-7 64h-38z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M159.5 84h45l-2.6 26h-39.8z" fill="${B}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<rect x="151" y="54" width="62" height="12" rx="4" fill="${INK}"/>
<path d="M170 46c-6-6 6-10 0-16M184 46c-6-6 6-10 0-16M198 46c-6-6 6-10 0-16" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
${bean(138, 124, 30)}${bean(218, 122, -24)}${bean(150, 136, 80)}`);
  };

  /* Stonecrop Brewery: a can, a pint and two hop cones. */
  const beer = t => {
    const hop = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-22v-6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M0-22c10 6 14 18 9 30-3 6-6 9-9 10-3-1-6-4-9-10-5-12-1-24 9-30z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-10-4c3 4 7 6 10 2 3 4 7 2 10-2M-9 6c3 4 6 6 9 2 3 4 6 2 9-2M-7-13c2 3 5 5 7 1 2 4 5 2 7-1" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
    return svg(`${shadow(118, 102)}
<path d="M36 44v76c0 5 11 9 26 9s26-4 26-9V44" fill="${B}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<ellipse cx="62" cy="44" rx="26" ry="8" fill="${W}" stroke="${INK}" stroke-width="4"/>
<path d="M52 43h16" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<path d="M38 72h48v32H38z" fill="${W}" stroke="${INK}" stroke-width="3"/>
<path d="M44 100 58 78l8 10 6-6 10 18z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M104 46h60l-9 84h-42z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M101 50c0-10 10-12 16-8 4-6 16-6 20 0 6-5 18-3 18 6 6 0 10 4 9 10-1 5-6 6-10 5l-2 1h-52c-6-2-6-10 1-14z" fill="${W}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<circle cx="124" cy="86" r="2.6" fill="${W}"/><circle cx="138" cy="102" r="2.2" fill="${W}"/><circle cx="130" cy="116" r="2.6" fill="${W}"/><circle cx="144" cy="80" r="2" fill="${W}"/>
${hop(192, 110, 16)}<path d="M200 84c8-10 18-8 22-4-6 2-12 6-14 12" fill="${INK}"/>${hop(216, 98, -14)}`);
  };

  /* Hotfoot Sauce Co.: a bottle of hot sauce and a chilli. */
  const sauce = t => svg(`${shadow(126, 102)}
<path d="M86 40h24v14c0 6 16 10 16 26v42c0 6-4 10-10 10H80c-6 0-10-4-10-10V80c0-16 16-20 16-26z" fill="${R}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<rect x="82" y="22" width="32" height="20" rx="4" fill="${INK}"/>
<path d="M88 28h20" stroke="${W}" stroke-width="2" opacity=".5"/>
<rect x="74" y="78" width="48" height="38" rx="5" fill="${W}" stroke="${INK}" stroke-width="3"/>
<path d="M98 84c8 6 10 12 8 18-2 6-8 8-10 8-6 0-10-4-10-10 0-4 2-6 4-8 0 4 2 5 4 5 0-6-2-9 4-13z" fill="${Y}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M80 62c2-6 6-9 10-10" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<path d="M134 124c24 8 66-2 80-34 3-8-5-12-11-6-14 22-38 30-63 26-9-1-14 10-6 14z" fill="${R}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M146 120c20 2 40-4 52-18" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
<path d="M203 84c3-6 8-9 15-9" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<path d="M197 88c2-6 8-8 14-6-1 5-6 9-14 6z" fill="${INK}"/>
${t ? tag(30, 30, -10, '£2.00', 82, 32) : ''}`);

  return { bike, van, game, bread, coffee, beer, sauce };
})();
if (typeof module !== 'undefined') module.exports = ART;
