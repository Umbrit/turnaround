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

  /* ---------------- week 2 ---------------- */

  /* Tumbledough Pizza: a big slice and a "hiring" sign. */
  const pizza = t => svg(`${shadow(112, 100)}
<path d="M34 54Q95 26 156 60L92 130z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<ellipse cx="76" cy="66" rx="10" ry="8.5" fill="${R}" stroke="${INK}" stroke-width="3"/><ellipse cx="114" cy="72" rx="10" ry="8.5" fill="${R}" stroke="${INK}" stroke-width="3"/><ellipse cx="94" cy="98" rx="8.5" ry="7.5" fill="${R}" stroke="${INK}" stroke-width="3"/>
<circle cx="73" cy="64" r="2" fill="${W}" opacity=".6"/><circle cx="111" cy="70" r="2" fill="${W}" opacity=".6"/>
<path d="M26 44Q95 8 164 48l-8 14Q95 30 34 56z" fill="#f2b84b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M52 36q14-6 28-8M110 26q16 3 28 10" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".4"/>
<path d="M190 28v12" stroke="${INK}" stroke-width="2"/><circle cx="190" cy="26" r="3.5" fill="${INK}"/>
<g transform="translate(190 66) rotate(5)"><path d="M-26-26 0-28 26-26" fill="none" stroke="${INK}" stroke-width="2"/><rect x="-32" y="-24" width="64" height="44" rx="5" fill="${W}" stroke="${INK}" stroke-width="3.5"/><rect x="-32" y="-24" width="64" height="11" rx="5" fill="${B}" stroke="${INK}" stroke-width="3"/><text x="0" y="12" text-anchor="middle" font-size="12.5" font-weight="800" fill="${INK}" style="stroke:none">HIRING</text></g>
${t ? tag(172, 104, -8, '£1 an hour', 160, 88) : ''}`);

  /* Larkwater Leisure: a pool with a ladder and a lane rope, and a kettlebell. */
  const pool = t => {
    let rope = '';
    for (let i = 0; i < 12; i++) rope += `<ellipse cx="${84 + i * 11.5}" cy="99" rx="5.5" ry="4" fill="${i % 2 ? W : Y}" stroke="${INK}" stroke-width="2"/>`;
    return svg(`${shadow(126, 104)}
<rect x="70" y="58" width="152" height="14" rx="4" fill="${W}" stroke="${INK}" stroke-width="4"/>
<path d="M76 72h140v44a10 10 0 0 1-10 10H86a10 10 0 0 1-10-10z" fill="${B}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M90 84c7-5 13-5 20 0s13 5 20 0M150 112c7-5 13-5 20 0s13 5 20 0M96 118c6-4 11-4 17 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".75"/>
${rope}
<g fill="none" stroke-linecap="round"><path d="M180 92V44c0-10 14-10 14 0M200 92V44c0-10 14-10 14 0" stroke="${INK}" stroke-width="9"/><path d="M180 92V44c0-10 14-10 14 0M200 92V44c0-10 14-10 14 0" stroke="${W}" stroke-width="4"/><path d="M180 66h20M180 80h20" stroke="${INK}" stroke-width="5"/></g>
<path d="M30 96c-10-12-8-30 10-32h6c18 2 20 20 10 32" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<path d="M18 112c0-15 11-24 25-24s25 9 25 24c0 9-5 15-12 17H30c-7-2-12-8-12-17z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M28 104c2-6 6-9 11-10" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
${t ? tag(96, 22, -8, '£40', 118, 58) : ''}`);
  };

  /* Heelstone Socks: two socks and a cone of yarn. */
  const socks = t => {
    const sock = (x, y, a, body, band) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-18-50h36v58c0 6 3 9 9 11l22 7c10 3 14 11 11 19-3 8-11 10-19 8l-42-13c-13-4-17-13-17-26z" fill="${body}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-18-34h36v9h-36zM-18-17h36v9h-36z" fill="${band}" stroke="${INK}" stroke-width="2.6"/><path d="M-11-50v10M-4-50v10M3-50v10M10-50v10" stroke="${INK}" stroke-width="2" opacity=".45"/><path d="M34 37c8 1 14 6 14 13" fill="none" stroke="${INK}" stroke-width="2.4" opacity=".4"/></g>`;
    return svg(`${shadow(118, 102)}
${sock(56, 76, -6, Y, B)}${sock(108, 72, 6, B, Y)}
<path d="M168 128h52l-8-70h-36z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M172 120h44M173 110h42M174 100h40M175 90h38M176 80h36M177 70h34" stroke="${R}" stroke-width="5"/>
<path d="M176 58h36l-2-10h-32z" fill="${INK}"/>
<path d="M194 48c0-12 6-18 14-20" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"/>
${t ? tag(150, 22, 10, '£2.10', 172, 46) : ''}`);
  };

  /* Crispwell: an air fryer giving off heat, and a warning sign. */
  const fryer = t => svg(`${shadow(122, 100)}
<path d="M78 34c0-8 6-14 14-14h56c8 0 14 6 14 14l6 86c0 5-4 8-9 8H81c-5 0-9-3-9-8z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<rect x="96" y="30" width="48" height="16" rx="4" fill="${INK}"/><rect x="102" y="34" width="22" height="8" rx="2" fill="${R}"/><circle cx="135" cy="38" r="3.5" fill="${Y}"/>
<path d="M82 66h76l4 52H78z" fill="${B}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<rect x="104" y="80" width="32" height="10" rx="5" fill="${INK}"/>
<path d="M88 104h64" stroke="${W}" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>
<path d="M98 4c-6 5 6 9 0 14M120 2c-6 5 6 9 0 14M142 4c-6 5 6 9 0 14" fill="none" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M172 124h56l-28-50z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M200 92v14" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="115" r="3.6" fill="${INK}"/>
${t ? tag(166, 30, 10, 'Batch 7', 160, 46) : ''}`);

  /* Gingerbeck Drinks: a swing-top bottle of ginger beer and sugar cubes. */
  const pop = t => {
    const cube = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0l14-7 14 7v16l-14 7-14-7z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M0 0l14 7 14-7M14 7v16" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
    return svg(`${shadow(120, 100)}
<path d="M94 30h20v18c0 8 18 14 18 34v40c0 5-4 8-9 8H85c-5 0-9-3-9-8V82c0-20 18-26 18-34z" fill="#f2b84b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M80 74c2-10 8-16 12-18" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<circle cx="112" cy="64" r="2.6" fill="${W}" opacity=".8"/><circle cx="104" cy="56" r="1.9" fill="${W}" opacity=".8"/><circle cx="116" cy="118" r="2.2" fill="${W}" opacity=".8"/>
<rect x="78" y="84" width="52" height="30" rx="4" fill="${W}" stroke="${INK}" stroke-width="3"/>
<path d="M78 92h52M78 106h52" stroke="${B}" stroke-width="4"/>
<path d="M95 99c4-4 10-4 14 0s10 4 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
<rect x="90" y="22" width="28" height="10" rx="4" fill="${W}" stroke="${INK}" stroke-width="3"/>
<path d="M90 28c-8 2-10 10-6 18M118 28c8 2 10 10 6 18" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
${cube(150, 106)}${cube(180, 110)}${cube(165, 86)}
${t ? tag(160, 34, 8, '24p a litre', 118, 30) : ''}`);
  };

  /* Paperlark Cards: a greeting card with a lark on it, and an envelope. */
  const cards = t => svg(`${shadow(122, 102)}
<path d="M120 24 70 40v86l50-12z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M120 24l58 18v86l-58-14z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M132 74c8-14 22-18 32-12-6 1-10 4-12 8 6-2 12 0 14 4-8-1-14 2-18 8l-6 10c-4-6-8-12-10-18z" fill="${B}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="158" cy="64" r="1.8" fill="${W}"/><path d="M164 63l6 0-5 3" fill="${INK}"/>
<path d="M82 60l26-7M82 72l26-7M82 84l18-5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>
<g transform="translate(40 108) rotate(-8)"><rect x="-30" y="-20" width="60" height="40" rx="3" fill="${W}" stroke="${INK}" stroke-width="3.5"/><path d="M-30-20 0 4 30-20" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="4" r="6" fill="${R}" stroke="${INK}" stroke-width="2.4"/></g>
<g transform="translate(206 112) rotate(10)"><rect x="-20" y="-16" width="40" height="32" rx="3" fill="${W}" stroke="${INK}" stroke-width="3"/><path d="M-13-6h26M-13 2h26M-13 10h14" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".45"/><rect x="-20" y="-16" width="40" height="7" fill="${R}" stroke="${INK}" stroke-width="2.4"/></g>
${t ? tag(186, 34, 12, '£120,000', 176, 46) : ''}`);

  /* Sablewood Hotel: a hotel with half its windows dark, and a plane overhead. */
  const hotel = t => {
    let win = '';
    const lit = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) win += `<rect x="${54 + c * 20}" y="${44 + r * 17}" width="12" height="10" rx="1.5" fill="${lit[r * 5 + c] ? Y : B}" stroke="${INK}" stroke-width="2.4"/>`;
    return svg(`${shadow(118, 104)}
<rect x="44" y="34" width="110" height="94" fill="${W}" stroke="${INK}" stroke-width="4"/>
<rect x="38" y="28" width="122" height="10" rx="3" fill="${INK}"/>
<g transform="translate(99 16)"><rect x="-26" y="-11" width="52" height="20" rx="4" fill="${R}" stroke="${INK}" stroke-width="3"/><text x="0" y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="${W}" style="stroke:none">HOTEL</text></g>
<path d="M90 28v-8M108 28v-8" stroke="${INK}" stroke-width="2.4"/>
${win}
<rect x="86" y="112" width="26" height="16" fill="${B}" stroke="${INK}" stroke-width="3"/>
<path d="M80 112h38l-4-8H84z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
<g transform="translate(196 40) rotate(-12)"><path d="M-30 0c0-5 4-8 10-8h40c8 0 14 4 14 8s-6 8-14 8h-40c-6 0-10-3-10-8z" fill="${W}" stroke="${INK}" stroke-width="3.5"/><path d="M-6-6 6-26h8L8-6zM-6 6 6 24h8L8 6z" fill="${B}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-28-4-34-18h8L-18-6z" fill="${B}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M16-3h8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
<path d="M164 128c0-10 6-16 14-16s14 6 14 16M196 128c0-8 5-12 11-12s11 4 11 12" fill="#7cc46a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
${t ? tag(170, 70, 8, '£60', 190, 52) : ''}`);
  };

  /* Plumbline Plumbers: a copper pipe elbow with a drip, and a big spanner. */
  const wrench = t => svg(`${shadow()}
<path d="M40 112V70q0-26 26-26h54" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 112V70q0-26 26-26h54" fill="none" stroke="#d98a4a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="114" y="30" width="20" height="28" rx="3" fill="#d98a4a" stroke="${INK}" stroke-width="3.5"/><rect x="28" y="108" width="24" height="16" rx="3" fill="#d98a4a" stroke="${INK}" stroke-width="3.5"/>
<path d="M80 52 80 68" stroke="${W}" stroke-width="3" opacity=".7" stroke-linecap="round"/>
<path d="M66 88q-8 14 0 20 8-6 0-20z" fill="${B}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<g transform="translate(168 78) rotate(-38)"><rect x="-8" y="-14" width="16" height="74" rx="6" fill="${Y}" stroke="${INK}" stroke-width="4"/><path d="M-20-38a20 20 0 0 1 12-8v26h16v-26a20 20 0 0 1 12 8v18a14 14 0 0 1-14 14h-12a14 14 0 0 1-14-14z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
${t ? tag(150, 112, 10, '£58 an hour', 140, 100) : ''}`);

  /* Hobbledon Coach Tours: a coach with plenty of empty seats in its windows. */
  const coach = t => svg(`${shadow(120, 106)}
<rect x="20" y="40" width="190" height="72" rx="14" fill="${W}" stroke="${INK}" stroke-width="4"/>
<path d="M20 90h190" stroke="${INK}" stroke-width="3"/><path d="M20 98h190v8a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" fill="${B}" stroke="${INK}" stroke-width="3"/>
<rect x="34" y="50" width="26" height="28" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/><rect x="66" y="50" width="26" height="28" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/><rect x="98" y="50" width="26" height="28" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/><rect x="130" y="50" width="26" height="28" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/>
<circle cx="47" cy="62" r="6" fill="${INK}"/><circle cx="143" cy="62" r="6" fill="${INK}"/>
<path d="M168 48h30a8 8 0 0 1 8 8v22h-38z" fill="#cfe6ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="64" cy="112" r="14" fill="${INK}"/><circle cx="64" cy="112" r="6" fill="${Y}"/><circle cx="168" cy="112" r="14" fill="${INK}"/><circle cx="168" cy="112" r="6" fill="${Y}"/>
<rect x="76" y="26" width="64" height="14" rx="4" fill="${Y}" stroke="${INK}" stroke-width="3"/><text x="108" y="37" text-anchor="middle" font-size="9.5" font-weight="800" fill="${INK}" style="stroke:none">DAY TRIP</text>
${t ? tag(168, 20, 8, '£60', 176, 40) : ''}`);

  /* Ironbridge Fabrication: a steel beam, a welder's mask and a shower of sparks. */
  const girder = t => svg(`${shadow()}
<path d="M30 52h150v18h-58v40h58v18H30v-18h58V70H30z" transform="translate(0 -6)" fill="#9aa5b1" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<circle cx="44" cy="52" r="3" fill="${INK}"/><circle cx="166" cy="52" r="3" fill="${INK}"/><circle cx="44" cy="122" r="3" fill="${INK}"/><circle cx="166" cy="122" r="3" fill="${INK}"/>
<g transform="translate(176 52)"><path d="M0 0 22-14M0 0 26 2M0 0 18 20M0 0 6-22M0 0 -8 -18" stroke="${Y}" stroke-width="3.5" stroke-linecap="round"/><circle cx="0" cy="0" r="6" fill="${W}" stroke="${INK}" stroke-width="2.5"/></g>
<g transform="translate(60 30)"><path d="M0 20q0-22 20-22t20 22v10H0z" fill="${B}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><rect x="6" y="16" width="28" height="9" rx="2" fill="${INK}"/></g>
${t ? tag(168, 106, 8, '80%', 160, 90) : ''}`);

  /* Bramblecote Farm Shop: a crate of apples and veg under a shop sign. */
  const crate = t => svg(`${shadow()}
<rect x="40" y="26" width="140" height="22" rx="4" fill="${R}" stroke="${INK}" stroke-width="3.5"/><text x="110" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="${W}" style="stroke:none">FARM SHOP</text>
<path d="M54 48v10M166 48v10" stroke="${INK}" stroke-width="3"/>
<path d="M44 88h132v38H44z" fill="#d9a15f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M44 102h132M44 114h132" stroke="${INK}" stroke-width="2.4"/>
<circle cx="66" cy="82" r="14" fill="${R}" stroke="${INK}" stroke-width="3"/><circle cx="96" cy="78" r="15" fill="#7cc46a" stroke="${INK}" stroke-width="3"/><circle cx="128" cy="82" r="14" fill="${R}" stroke="${INK}" stroke-width="3"/><circle cx="156" cy="80" r="13" fill="${Y}" stroke="${INK}" stroke-width="3"/>
<path d="M96 63q2-8 8-9M66 68q0-6 5-8" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M196 128q-2-30 6-52M214 128q2-24-4-44" stroke="#7cc46a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M202 76l-8-12M210 84l10-10" stroke="#7cc46a" stroke-width="5" stroke-linecap="round"/>
${t ? tag(150, 56, 8, '+25%', 140, 48) : ''}`);

  /* Quickmend Phone Repairs: a phone with a cracked screen and a screwdriver. */
  const phone = t => svg(`${shadow(120, 70)}
<rect x="76" y="14" width="76" height="118" rx="14" fill="${INK}" stroke="${INK}" stroke-width="4"/><rect x="82" y="24" width="64" height="94" rx="6" fill="#cfe6ff" stroke="${INK}" stroke-width="2.5"/>
<path d="M114 24 108 52 126 66 104 86 122 118M108 52 86 46M126 66 146 60M104 86 84 96" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
<circle cx="114" cy="124" r="4" fill="${W}"/><rect x="104" y="18" width="20" height="3.5" rx="1.7" fill="${W}"/>
<g transform="translate(176 100) rotate(40)"><rect x="-6" y="-10" width="12" height="42" rx="5" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><rect x="-2" y="-38" width="4" height="30" fill="${INK}"/><path d="M-4-38h8" stroke="${INK}" stroke-width="3"/></g>
<circle cx="44" cy="100" r="14" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><path d="M44 92v8l6 4" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
${t ? tag(50, 56, -8, '3 shops', 68, 40) : ''}`);

  /* Corbel & Stone Builders: a half-built brick wall, a trowel and a hard hat. */
  const bricks = t => svg(`${shadow()}
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" fill="${R}">
<rect x="30" y="104" width="44" height="18"/><rect x="74" y="104" width="44" height="18"/><rect x="118" y="104" width="44" height="18"/><rect x="162" y="104" width="44" height="18"/>
<rect x="52" y="86" width="44" height="18"/><rect x="96" y="86" width="44" height="18"/><rect x="140" y="86" width="44" height="18"/>
<rect x="74" y="68" width="44" height="18"/><rect x="118" y="68" width="44" height="18"/>
<rect x="96" y="50" width="44" height="18" stroke-dasharray="6 4" fill="none"/></g>
<g transform="translate(176 46) rotate(-24)"><path d="M0 40V14" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-18 14h36l-18-36z" fill="#9aa5b1" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>
<g transform="translate(60 40)"><path d="M0 24q0-24 24-24t24 24z" fill="${Y}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><rect x="-6" y="24" width="60" height="7" rx="3" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><path d="M24 0v14" stroke="${INK}" stroke-width="3"/></g>
${t ? tag(40, 86, -10, '+20%', 40, 70) : ''}`);

  /* Skylark Festival: a big top tent with bunting, a flag and rain clouds. */
  const tent = t => svg(`${shadow(120, 108)}
<path d="M30 124 120 28 210 124z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M120 28 90 124M120 28 150 124" stroke="${INK}" stroke-width="3" fill="none"/>
<path d="M120 28 66 124h24zM120 28 150 124h24z" fill="${R}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M96 124q24-44 48 0z" fill="${INK}"/>
<path d="M120 28V8" stroke="${INK}" stroke-width="3"/><path d="M120 8h22l-6 7 6 7h-22z" fill="${B}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M20 52Q70 74 120 56T220 52" stroke="${INK}" stroke-width="2.4" fill="none"/>
<path d="M44 62l6 12 6-12M80 66l6 12 6-12M150 66l6 12 6-12M186 62l6 12 6-12" fill="${B}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M170 16q0-10 10-10 4-8 14-4 8-2 12 6 8 2 6 10-4 4-12 4h-26q-6 0-4-6z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M178 34l-4 8M190 34l-4 8M202 34l-4 8" stroke="${B}" stroke-width="3" stroke-linecap="round"/>
${t ? tag(36, 100, -8, '£120k gate', 56, 84) : ''}`);

  /* Piper & Pine Pens: a fan of ballpoint pens with one shiny new refillable pen. */
  const pens = t => svg(`${shadow()}
<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<g transform="translate(70 118) rotate(-62)"><rect x="-7" y="-88" width="14" height="84" rx="5" fill="${B}"/><path d="M-7-4h14l-7 18z" fill="${W}"/><rect x="-7" y="-88" width="14" height="14" rx="5" fill="${INK}"/></g>
<g transform="translate(104 120) rotate(-38)"><rect x="-7" y="-88" width="14" height="84" rx="5" fill="${W}"/><path d="M-7-4h14l-7 18z" fill="${W}"/><rect x="-7" y="-88" width="14" height="14" rx="5" fill="${B}"/></g>
<g transform="translate(140 122) rotate(-14)"><rect x="-7" y="-92" width="14" height="88" rx="5" fill="${Y}"/><path d="M-7-4h14l-7 18z" fill="${W}"/><rect x="-7" y="-92" width="14" height="14" rx="5" fill="${INK}"/></g>
<g transform="translate(176 120) rotate(14)"><rect x="-9" y="-96" width="18" height="92" rx="6" fill="${R}"/><path d="M-9-4h18l-9 20z" fill="${W}"/><rect x="-9" y="-70" width="18" height="6" fill="${W}"/><rect x="-9" y="-96" width="18" height="16" rx="6" fill="${INK}"/></g></g>
<path d="M184 24l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
${t ? tag(30, 40, -8, '−10% a month', 50, 56) : ''}`);

  /* Wobbleberry Yoghurt: a pot of kids' yoghurt with a cartoon face, and a shopping basket for the parents. */
  const yoghurt = t => svg(`${shadow()}
<path d="M62 52h72l-8 76H70z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M60 44h76v12H60z" fill="${B}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<circle cx="98" cy="84" r="22" fill="#e86aa6" stroke="${INK}" stroke-width="3.5"/><circle cx="90" cy="80" r="3.4" fill="${INK}"/><circle cx="106" cy="80" r="3.4" fill="${INK}"/><path d="M88 91q10 10 20 0" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<path d="M88 62q10-12 20 0" fill="#7cc46a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M152 70h60l-8 52h-44z" fill="${Y}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M160 70q4-22 22-22t22 22" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M166 84v28M182 84v28M198 84v28" stroke="${INK}" stroke-width="2.6"/>
${t ? tag(28, 36, -8, 'Who buys it?', 50, 52) : ''}`);

  /* Cobbleway Footwear: a leather boot with a visible split in the sole. */
  const boot = t => svg(`${shadow()}
<path d="M70 26h54v50c0 10 8 14 20 18l36 12c12 4 16 10 16 20v8H56V26z" transform="translate(-6 -2)" fill="#c27a3e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M60 24h60v14H60z" fill="${INK}"/><path d="M64 54h50M64 68h50M64 82h54" stroke="${W}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<circle cx="119" cy="54" r="4" fill="${Y}" stroke="${INK}" stroke-width="2"/><circle cx="119" cy="68" r="4" fill="${Y}" stroke="${INK}" stroke-width="2"/><circle cx="121" cy="82" r="4" fill="${Y}" stroke="${INK}" stroke-width="2"/>
<path d="M50 124h160v8H50z" fill="${INK}"/><path d="M104 124l8-10 6 10 8-9 6 9" fill="none" stroke="${R}" stroke-width="3.4" stroke-linejoin="round"/>
<g transform="translate(190 52)"><circle r="20" fill="${W}" stroke="${INK}" stroke-width="3.5"/><path d="M-9-2l7 7 12-14" stroke="${R}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(8)"/><path d="M-12-12 12 12M12-12-12 12" stroke="${R}" stroke-width="0"/></g>
${t ? tag(150, 28, 8, '8% sent back', 158, 40) : ''}`);

  /* Rolling Hills Caravans: a caravan on a hill, with a rate rising on a sign. */
  const caravan = t => svg(`${shadow(120, 108)}
<path d="M10 128Q70 84 130 110T240 100v28z" fill="#7cc46a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M44 100V62q0-16 16-16h92q18 0 26 16l8 20v18z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M44 86h140" stroke="${B}" stroke-width="8"/><rect x="62" y="58" width="30" height="20" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/><rect x="100" y="58" width="30" height="20" rx="4" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/>
<path d="M170 62h14l12 20h-26z" fill="#cfe6ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="100" cy="102" r="13" fill="${INK}"/><circle cx="100" cy="102" r="5" fill="${Y}"/>
<path d="M44 100H20" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(206 38)"><path d="M0 40V0" stroke="${INK}" stroke-width="4"/><rect x="-22" y="-16" width="44" height="26" rx="4" fill="${R}" stroke="${INK}" stroke-width="3.5"/><path d="M-12 2l8-8 8 8M-4-6v14" transform="translate(4 0)" stroke="${W}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
${t ? tag(30, 50, -8, '£800,000', 50, 66) : ''}`);

  /* Flapjack Express: a tray of flapjacks, and a franchise shop front with a flag. */
  const flapjack = t => svg(`${shadow()}
<path d="M40 56h160l-8 24H48z" fill="${R}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M60 56l-4 24M92 56l-2 24M124 56v24M156 56l2 24M188 56l4 24" stroke="${W}" stroke-width="5"/>
<rect x="48" y="80" width="144" height="48" fill="${W}" stroke="${INK}" stroke-width="4"/><rect x="60" y="92" width="50" height="36" fill="#cfe6ff" stroke="${INK}" stroke-width="3"/><rect x="128" y="94" width="50" height="34" fill="${Y}" stroke="${INK}" stroke-width="3"/>
<g stroke="${INK}" stroke-width="2.6"><rect x="134" y="100" width="18" height="10" rx="2" fill="#c27a3e"/><rect x="154" y="100" width="18" height="10" rx="2" fill="#c27a3e"/><rect x="144" y="114" width="18" height="10" rx="2" fill="#c27a3e"/></g>
<path d="M120 56V20" stroke="${INK}" stroke-width="4"/><path d="M120 20h34l-8 10 8 10h-34z" fill="${B}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
<g transform="translate(24 106)"><rect x="-16" y="-8" width="32" height="22" rx="4" fill="${Y}" stroke="${INK}" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="12" font-weight="800" fill="${INK}" style="stroke:none">12</text></g>
${t ? tag(190, 86, 8, '8% cut', 196, 70) : ''}`);

  /* Gleamway Car Wash: a car being washed under a rotating brush and bubbles. */
  const carwash = t => svg(`${shadow(120, 108)}
<path d="M24 104v-26q0-10 10-12l30-8 24-22h60q12 0 20 10l14 20q10 4 10 14v24z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M82 62l16-16h44l14 24H70z" fill="#cfe6ff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M118 46v24" stroke="${INK}" stroke-width="3"/>
<circle cx="64" cy="106" r="15" fill="${INK}"/><circle cx="64" cy="106" r="6" fill="${Y}"/><circle cx="174" cy="106" r="15" fill="${INK}"/><circle cx="174" cy="106" r="6" fill="${Y}"/>
<g fill="${W}" stroke="${INK}" stroke-width="2.6"><circle cx="40" cy="48" r="9"/><circle cx="56" cy="34" r="6"/><circle cx="26" cy="68" r="5"/><circle cx="200" cy="44" r="10"/><circle cx="214" cy="62" r="6"/><circle cx="186" cy="30" r="5"/></g>
<g transform="translate(124 22)"><rect x="-6" y="-20" width="12" height="30" fill="${INK}"/><rect x="-34" y="-10" width="68" height="14" rx="7" fill="${Y}" stroke="${INK}" stroke-width="3.5"/></g>
${t ? tag(158, 120, -6, '+10% wages', 150, 110) : ''}`);

  /* Mistletoe & Co: a gift box with a bow and a sprig of mistletoe, with a parcel label. */
  const gift = t => svg(`${shadow(120, 100)}
<rect x="54" y="62" width="132" height="66" rx="4" fill="${R}" stroke="${INK}" stroke-width="4.5"/><rect x="46" y="50" width="148" height="20" rx="4" fill="${R}" stroke="${INK}" stroke-width="4.5"/>
<rect x="110" y="50" width="20" height="78" fill="${Y}" stroke="${INK}" stroke-width="3.5"/>
<path d="M120 50q-26-34-40-18t40 18zM120 50q26-34 40-18t-40 18z" fill="${Y}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<g transform="translate(190 34)"><path d="M0 0q-14-4-20 8 14 4 20-8zM0 0q14-4 20 8-14 4-20-8z" fill="#7cc46a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="-4" cy="10" r="4.5" fill="${W}" stroke="${INK}" stroke-width="2.4"/><circle cx="6" cy="12" r="4.5" fill="${W}" stroke="${INK}" stroke-width="2.4"/></g>
<g transform="translate(34 84) rotate(-8)"><rect x="0" y="0" width="44" height="30" rx="3" fill="${W}" stroke="${INK}" stroke-width="3"/><path d="M6 10h32M6 18h22" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/></g>
${t ? tag(150, 112, 8, '£75k', 160, 126) : ''}`);

  /* Snippet & Co Salon: a barber's chair with scissors and a comb, and an empty appointment book. */
  const salon = t => svg(`${shadow()}
<path d="M64 128V92q0-16 16-16h26q16 0 16 16v36z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M62 76V36q0-12 12-12h38q12 0 12 12v40" fill="${R}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M56 94h12M124 94h12" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M80 128v8M112 128v8" stroke="${INK}" stroke-width="5"/>
<g transform="translate(168 56) rotate(24)"><path d="M0 0 22 60M0 0 -22 60" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/><circle cx="-26" cy="68" r="10" fill="none" stroke="${Y}" stroke-width="5"/><circle cx="26" cy="68" r="10" fill="none" stroke="${Y}" stroke-width="5"/><circle cx="0" cy="0" r="4" fill="${INK}"/></g>
<g transform="translate(176 96) rotate(-10)"><rect x="0" y="0" width="40" height="28" rx="3" fill="${W}" stroke="${INK}" stroke-width="3"/><path d="M8 9h24M8 16h24M8 23h12" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".5"/></g>
${t ? tag(150, 18, 6, 'Empty chairs', 156, 30) : ''}`);

  /* Pennant Printers: a printing press feeding out a stack of paper, with a stack of bills. */
  const printer = t => svg(`${shadow(120, 106)}
<rect x="30" y="52" width="130" height="68" rx="5" fill="${B}" stroke="${INK}" stroke-width="4.5"/>
<rect x="44" y="64" width="64" height="26" rx="3" fill="${W}" stroke="${INK}" stroke-width="3"/><circle cx="132" cy="78" r="12" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><circle cx="132" cy="78" r="4" fill="${INK}"/>
<path d="M44 120v10M146 120v10" stroke="${INK}" stroke-width="6"/>
<path d="M50 52V32q0-6 6-6h60q6 0 6 6v20" fill="${W}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M160 100h54v-8h-50zM160 112h54v-8h-50zM160 124h54v-8h-50z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M176 84l12-10 12 10 8-18 4 18" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
${t ? tag(50, 12, -6, 'Over budget', 66, 28) : ''}`);

  /* Tarragon Takeaway: a scooter with a delivery box and a phone showing an app. */
  const takeaway = t => svg(`${shadow()}
<circle cx="62" cy="114" r="20" fill="${INK}"/><circle cx="62" cy="114" r="8" fill="${Y}"/><circle cx="176" cy="114" r="20" fill="${INK}"/><circle cx="176" cy="114" r="8" fill="${Y}"/>
<path d="M62 114 92 92h44l18 22M136 92l14-44h16" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M84 94h58l-6 10H88z" fill="${R}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<rect x="30" y="38" width="56" height="48" rx="5" fill="${Y}" stroke="${INK}" stroke-width="4.5"/><path d="M30 54h56" stroke="${INK}" stroke-width="3.5"/><path d="M44 70h28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(176 20) rotate(8)"><rect x="0" y="0" width="34" height="56" rx="6" fill="${W}" stroke="${INK}" stroke-width="4"/><rect x="6" y="10" width="22" height="26" rx="3" fill="${R}"/><text x="17" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="${W}">%</text><path d="M10 46h14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
${t ? tag(90, 22, -4, '+£1,500 a month', 104, 38) : ''}`);

  /* Little Acorn Nursery: a stack of letter blocks with an acorn on top, and a tiny teddy. */
  const nursery = t => svg(`${shadow()}
<rect x="52" y="86" width="44" height="42" rx="4" fill="${R}" stroke="${INK}" stroke-width="4.5"/><rect x="100" y="86" width="44" height="42" rx="4" fill="${B}" stroke="${INK}" stroke-width="4.5"/><rect x="76" y="44" width="44" height="42" rx="4" fill="${Y}" stroke="${INK}" stroke-width="4.5"/>
<g font-size="26" font-weight="800" text-anchor="middle" fill="${W}" style="stroke:${INK};stroke-width:1.2px"><text x="74" y="118">A</text><text x="122" y="118">B</text></g><text x="98" y="76" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">C</text>
<path d="M86 30q12-10 24 0v10H86z" fill="#c27a3e" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M98 18v-8" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M88 40h20l-10 14z" fill="#e0a368" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<g transform="translate(184 94)"><circle cx="0" cy="-6" r="14" fill="#c27a3e" stroke="${INK}" stroke-width="3.5"/><circle cx="-11" cy="-18" r="6" fill="#c27a3e" stroke="${INK}" stroke-width="3"/><circle cx="11" cy="-18" r="6" fill="#c27a3e" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="18" rx="16" ry="16" fill="#c27a3e" stroke="${INK}" stroke-width="3.5"/><circle cx="-5" cy="-8" r="2.2" fill="${INK}"/><circle cx="5" cy="-8" r="2.2" fill="${INK}"/><ellipse cx="0" cy="-1" rx="4" ry="3" fill="#e0a368" stroke="${INK}" stroke-width="2"/></g>
${t ? tag(140, 26, 8, '1 adult : 4', 148, 40) : ''}`);

  /* Brightbarrel Cold Store: a freezer door with a snowflake, and a meter spinning. */
  const coldstore = t => svg(`${shadow(120, 108)}
<rect x="34" y="26" width="108" height="102" rx="5" fill="${W}" stroke="${INK}" stroke-width="4.5"/><rect x="46" y="38" width="84" height="78" rx="3" fill="#cfe6ff" stroke="${INK}" stroke-width="3.5"/><path d="M122 62v30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<g transform="translate(88 77)" stroke="${B}" stroke-width="4.5" stroke-linecap="round"><path d="M0-26V26M-22-13 22 13M-22 13 22-13"/><path d="M-6-22 0-16 6-22M-6 22 0 16 6 22"/></g>
<g transform="translate(184 70)"><circle r="30" fill="${W}" stroke="${INK}" stroke-width="4.5"/><path d="M-20 12A22 22 0 0 1 20 12" fill="none" stroke="${INK}" stroke-width="3"/><path d="M0 10 14-10" stroke="${R}" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="${INK}"/><path d="M-14 24h28" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
<path d="M170 112h30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
${t ? tag(150, 112, 4, '+£6,000 a month', 160, 100) : ''}`);

  /* Halcyon Robotics: a small robot waving beside a money jar. */
  const robot = t => svg(`${shadow()}
<rect x="62" y="60" width="64" height="58" rx="8" fill="${B}" stroke="${INK}" stroke-width="4.5"/><rect x="72" y="22" width="44" height="34" rx="8" fill="${W}" stroke="${INK}" stroke-width="4.5"/>
<circle cx="86" cy="38" r="6" fill="${Y}" stroke="${INK}" stroke-width="2.6"/><circle cx="102" cy="38" r="6" fill="${Y}" stroke="${INK}" stroke-width="2.6"/><path d="M84 48h18" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M94 22v-10" stroke="${INK}" stroke-width="3.5"/><circle cx="94" cy="10" r="4" fill="${R}" stroke="${INK}" stroke-width="2.6"/>
<path d="M62 72 40 56M126 72l22 14" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M78 118v12M110 118v12" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
<rect x="80" y="76" width="28" height="20" rx="3" fill="${W}" stroke="${INK}" stroke-width="3"/><path d="M86 86h16" stroke="${R}" stroke-width="3.4" stroke-linecap="round"/>
<g transform="translate(180 62)"><path d="M-22 0h44v50q0 10-10 10h-24q-10 0-10-10z" fill="#cfe6ff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-26" y="-8" width="52" height="10" rx="3" fill="${INK}"/><circle cx="-6" cy="38" r="9" fill="${Y}" stroke="${INK}" stroke-width="2.6"/><circle cx="8" cy="46" r="9" fill="${Y}" stroke="${INK}" stroke-width="2.6"/><text x="0" y="22" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}">£</text></g>
${t ? tag(140, 18, 6, 'Run out by May', 150, 32) : ''}`);

  /* Marshbank Rovers FC: a football in front of a goal with a floodlight. */
  const football = t => svg(`${shadow(120, 108)}
<path d="M28 124V54h108v70" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M28 66h108M28 80h108M28 94h108M28 108h108M46 54v70M64 54v70M82 54v70M100 54v70M118 54v70" stroke="${INK}" stroke-width="1.4" opacity=".45"/>
<circle cx="102" cy="104" r="26" fill="${W}" stroke="${INK}" stroke-width="4.5"/><path d="M102 90l12 8-4 14H94l-4-14z" fill="${INK}"/><path d="M102 90V78M114 98l11-5M110 112l8 9M94 112l-8 9M90 98l-11-5" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
<g transform="translate(196 22)"><path d="M0 0v100" stroke="${INK}" stroke-width="5"/><rect x="-22" y="-8" width="44" height="22" rx="3" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><path d="M-12-8v22M0-8v22M12-8v22" stroke="${INK}" stroke-width="2"/><path d="M-18 18l-8 18M0 18v22M18 18l8 18" stroke="${Y}" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>
${t ? tag(28, 22, -6, '1 in 3 pay', 50, 38) : ''}`);

  /* Petalpost Florists: a bouquet wrapped in paper, with a wilting flower beside it. */
  const florist = t => svg(`${shadow()}
<path d="M70 66 120 132 170 66z" fill="${W}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M88 66l32 64 32-64" fill="none" stroke="${B}" stroke-width="3.2"/>
<path d="M120 70V40M104 70 92 46M136 70l12-24" stroke="#4e9b3f" stroke-width="5" stroke-linecap="round"/>
<g stroke="${INK}" stroke-width="3.5"><circle cx="120" cy="32" r="16" fill="${R}"/><circle cx="90" cy="40" r="14" fill="${Y}"/><circle cx="150" cy="40" r="14" fill="#e86aa6"/></g>
<g fill="${INK}"><circle cx="120" cy="32" r="5"/><circle cx="90" cy="40" r="4.5"/><circle cx="150" cy="40" r="4.5"/></g>
<path d="M198 130V92" stroke="#4e9b3f" stroke-width="5" stroke-linecap="round"/><path d="M198 92q-6-10-18-6" fill="none" stroke="#4e9b3f" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="84" r="10" fill="#e86aa6" stroke="${INK}" stroke-width="3.2"/>
<path d="M30 126q12-6 22 0" stroke="${INK}" stroke-width="3" fill="none"/>
${t ? tag(30, 22, -6, 'Fewer treats', 50, 38) : ''}`);

  /* Tunebox Music Shop: a guitar in front of a laptop with a shopping basket. */
  const musicshop = t => svg(`${shadow()}
<g transform="translate(70 84) rotate(-24)"><rect x="-6" y="-72" width="12" height="56" rx="3" fill="#c27a3e" stroke="${INK}" stroke-width="3.5"/><rect x="-10" y="-84" width="20" height="16" rx="3" fill="${INK}"/><ellipse cx="0" cy="12" rx="26" ry="30" fill="#e0a368" stroke="${INK}" stroke-width="4.5"/><ellipse cx="0" cy="38" rx="32" ry="28" fill="#e0a368" stroke="${INK}" stroke-width="4.5"/><circle cx="0" cy="26" r="9" fill="${INK}"/></g>
<rect x="120" y="50" width="92" height="60" rx="5" fill="${W}" stroke="${INK}" stroke-width="4.5"/><path d="M110 112h112l-8 14H118z" fill="${INK}"/>
<path d="M132 66h28v20h-28z" fill="${B}"/><path d="M168 66h32M168 78h32M132 96h68" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".5"/><path d="M170 92l8-12 8 12z" fill="${R}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
${t ? tag(132, 16, 4, 'Buying online', 140, 32) : ''}`);

  /* Foxglove Cafés: a coffee cup with a fox, and a clipboard checklist. */
  const cafe = t => svg(`${shadow()}
<path d="M54 60h92l-8 62H62z" fill="${W}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M146 72q30 0 24 22t-34 18" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<path d="M50 126h106" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<path d="M80 52q-8-14 4-22M104 52q-8-14 4-22M128 52q-8-14 4-22" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
<path d="M74 78l14 10 12-10 12 10 14-10v20q-6 14-26 14t-26-14z" fill="#e8742a" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="92" cy="94" r="2.6" fill="${INK}"/><circle cx="112" cy="94" r="2.6" fill="${INK}"/>
<g transform="translate(178 30) rotate(8)"><rect x="0" y="0" width="44" height="62" rx="4" fill="${Y}" stroke="${INK}" stroke-width="4"/><rect x="12" y="-6" width="20" height="10" rx="3" fill="${INK}"/><path d="M8 20l5 5 8-9M8 36l5 5 8-9M8 52h28" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
${t ? tag(30, 20, -6, 'Wendy does it all', 54, 36) : ''}`);

  /* Thistle & Thorn Landscaping: a spade in a flower bed, with a fallen garden wall. */
  const garden = t => svg(`${shadow(120, 108)}
<path d="M20 128Q80 104 140 118T230 110v18z" fill="#7cc46a" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<g transform="translate(70 100) rotate(18)"><path d="M0 0V-70" stroke="#c27a3e" stroke-width="7" stroke-linecap="round"/><path d="M-10 -80h20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-16 0h32q0 26-16 34-16-8-16-34z" fill="#cfd4d9" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M130 118V86h26v32z" fill="#c9a77c"/><path d="M158 118V90h26v28z" fill="#c9a77c"/><path d="M186 118l16-8 8 16-24 6z" fill="#c9a77c"/><path d="M150 68l18 12-12 14-16-10z" fill="#c9a77c"/></g>
<g stroke="${INK}" stroke-width="3"><path d="M110 118v-26" stroke="#4e9b3f" stroke-width="4"/><circle cx="110" cy="86" r="9" fill="#9a6ad8"/></g>
${t ? tag(30, 20, -6, '£32,000 claim', 50, 36) : ''}`);

  /* Crunchwell Crisps: a bag of crisps with a sad face, and a pile of unsold bags. */
  const crisps = t => svg(`${shadow()}
<path d="M62 28h72l6 10-4 90H60l-4-90z" fill="${Y}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M58 38h80M58 122h80" stroke="${INK}" stroke-width="3" stroke-dasharray="4 4"/>
<path d="M66 70h64v28H66z" fill="${R}" stroke="${INK}" stroke-width="3.2"/><text x="98" y="90" text-anchor="middle" font-size="17" font-weight="800" fill="${W}">CRUNCH</text>
<circle cx="86" cy="54" r="3.2" fill="${INK}"/><circle cx="110" cy="54" r="3.2" fill="${INK}"/><path d="M86 64q12-8 24 0" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M160 128l8-30h30l8 30z" fill="#7cc46a"/><path d="M168 98l6-24h20l6 24z" fill="#7cc46a"/><path d="M176 74l4-18h10l4 18z" fill="#7cc46a"/></g>
<path d="M174 112q10 8 22 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
${t ? tag(30, 16, -6, 'New flavour flops', 56, 30) : ''}`);

  /* Kindred Hospice Shops: a shopfront with a heart sign and a box of donated things. */
  const charity = t => svg(`${shadow(120, 108)}
<rect x="36" y="58" width="126" height="68" fill="${W}" stroke="${INK}" stroke-width="4.5"/><path d="M28 58h142l-10-24H38z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M60 58l-4-24M92 58l-2-24M124 58l2-24M156 58l4-24" stroke="${W}" stroke-width="5"/>
<rect x="48" y="78" width="44" height="48" fill="#cfe6ff" stroke="${INK}" stroke-width="3.5"/><rect x="108" y="78" width="40" height="48" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><circle cx="140" cy="102" r="3" fill="${INK}"/>
<path d="M99 16q-13-12-24 0-6 12 24 24 30-12 24-24-11-12-24 0z" transform="translate(21 -2) scale(.8)" fill="${R}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<g transform="translate(184 92)"><rect x="0" y="0" width="40" height="34" rx="3" fill="#c9a77c" stroke="${INK}" stroke-width="3.5"/><path d="M6 0q8-22 14-6 6-16 14 6" fill="${R}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>
${t ? tag(170, 56, 8, 'Gifts falling', 176, 70) : ''}`);

  /* Oakheart Furniture: a wooden chair with an oak leaf, and a tax stamp on a timber log. */
  const furniture = t => svg(`${shadow()}
<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M70 24h54l4 56H66z" fill="#c27a3e"/><path d="M66 80h66v14H66z" fill="#e0a368"/><path d="M70 94l-4 36M128 94l4 36" fill="none"/><path d="M86 24v56M108 24v56" fill="none" stroke-width="3"/></g>
<g transform="translate(172 82)"><ellipse cx="0" cy="30" rx="34" ry="12" fill="#a8693a" stroke="${INK}" stroke-width="4"/><rect x="-34" y="-8" width="68" height="38" fill="#c27a3e" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-8" rx="34" ry="12" fill="#e0a368" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-8" rx="20" ry="6" fill="none" stroke="${INK}" stroke-width="2.4"/><ellipse cx="0" cy="-8" rx="8" ry="2.6" fill="none" stroke="${INK}" stroke-width="2.4"/></g>
<g transform="translate(172 34) rotate(-12)"><rect x="-24" y="-12" width="48" height="24" rx="3" fill="${R}" stroke="${INK}" stroke-width="3.5"/><text x="0" y="6" text-anchor="middle" font-size="14" font-weight="800" fill="${W}">TAX</text></g>
<path d="M40 40q8-18 22-12-2 16-22 12z" fill="#7cc46a" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
${t ? tag(22, 104, -8, 'Tax on timber', 48, 92) : ''}`);

  /* Sparrowgate Signs: a painted sign with a sparrow on an iron bracket, and a bill nobody has paid. */
  const signs = t => svg(`${shadow()}
<path d="M30 18v112" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M30 34h116" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M34 62c22 0 28-10 28-26" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="148" cy="34" r="6" fill="${Y}" stroke="${INK}" stroke-width="3.5"/>
<path d="M76 36v18M132 36v18" stroke="${INK}" stroke-width="4"/>
<rect x="56" y="52" width="96" height="68" rx="8" fill="${B}" stroke="${INK}" stroke-width="4.5"/><rect x="63" y="59" width="82" height="54" rx="4" fill="none" stroke="${W}" stroke-width="2"/>
<path d="M76 84c3-12 15-18 26-14 3-6 12-8 17-2l9 1-8 6c1 11-8 19-20 19-5 0-9-1-12-3l-17 4 9-11z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M87 85c6-5 13-6 19-3-3 6-11 8-19 3z" fill="${Y}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="112" cy="71" r="2.1" fill="${INK}"/>
<text x="104" y="109" text-anchor="middle" font-size="11.5" font-weight="900" letter-spacing="2" fill="${W}">SIGNS</text>
<g transform="translate(194 98) rotate(7)"><path d="M-23-33h46v62l-7.7-5-7.6 5-7.7-5-7.7 5-7.6-5-7.7 5z" fill="${W}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-14-22h20M-14-13h28M-14-4h28" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><g transform="translate(1 11) rotate(-15)"><rect x="-23" y="-9" width="46" height="18" rx="3" fill="${W}" stroke="${R}" stroke-width="3.2"/><text x="0" y="4.8" text-anchor="middle" font-size="13" font-weight="900" fill="${R}">LATE</text></g></g>
${t ? tag(118, 12, 5, 'Owed £110,000', 148, 32) : ''}`);

  /* Ringlet Doughnuts: two iced ring doughnuts, one in front of the other. */
  const doughnut = t => {
    const ring = (cx, cy, rx, ry, ice, drip) => `<ellipse cx="${cx}" cy="${cy + 9}" rx="${rx}" ry="${ry}" fill="#e79a3c" stroke="${INK}" stroke-width="4.5"/>
<path d="M${cx - rx + 3} ${cy + 2}a${rx - 3} ${ry - 3} 0 0 1 ${2 * rx - 6} 0c0 7-6 6-9 11s-10 6-14 2-11 7-17 5-8-3-13-1-11 3-15-2-11 2-16-3-13-2-16-12z" fill="${ice}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" transform="${drip || ''}"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx * .34}" ry="${ry * .3}" fill="#ffe27a" stroke="${INK}" stroke-width="4"/><path d="M${cx - rx * .3} ${cy - 2}a${rx * .32} ${ry * .28} 0 0 1 ${rx * .6} 0" fill="none" stroke="#e79a3c" stroke-width="4"/>`;
    const dots = pts => pts.map(([x, y, a, c]) => `<path d="M-4 0h8" transform="translate(${x} ${y}) rotate(${a})" stroke="${INK}" stroke-width="6.4" stroke-linecap="round"/><path d="M-4 0h8" transform="translate(${x} ${y}) rotate(${a})" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`).join('');
    return svg(`${shadow(120, 106)}
${ring(160, 62, 52, 38, B)}
${dots([[128, 46, 30, Y], [146, 34, -20, W], [168, 33, 40, Y], [188, 44, -35, W], [198, 60, 70, Y]])}
${ring(88, 88, 58, 42, '#ff8fa8')}
${dots([[46, 82, 60, W], [58, 64, -30, Y], [78, 54, 15, B], [102, 57, -40, W], [120, 66, 35, Y], [132, 80, -60, B], [70, 106, 20, Y], [104, 107, -15, W]])}
${t ? tag(143, 116, -3, '£3.20 each', 158, 104) : ''}`);
  };

  /* Marigold Lane: a flowery dress on a hanger, and the parcel it came back in. */
  const dress = t => {
    const fl = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-4.6" r="3.6" fill="${W}" transform="rotate(${a})"/>`).join('')}<circle r="2.8" fill="${R}"/></g>`;
    return svg(`${shadow()}
<path d="M86 26c0-9 13-9 12-1-1 5-8 5-8 12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M90 36 60 50h60z" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M68 46c6 9 38 9 44 0l12 8-10 18 2 12c14 14 22 32 24 46-28 8-72 8-100 0 2-14 10-32 24-46l2-12-10-18z" fill="#ff9f1c" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M64 84c16 5 36 5 52 0" fill="none" stroke="${INK}" stroke-width="7"/><path d="M65 84c16 5 34 5 50 0" fill="none" stroke="${B}" stroke-width="3"/>
${fl(82, 66, .9)}${fl(102, 70, .8)}${fl(66, 108)}${fl(88, 100, .9)}${fl(110, 110)}${fl(84, 122, .9)}${fl(56, 124, .8)}${fl(124, 124, .8)}
<g transform="translate(184 100)"><path d="M-34-14h68v44h-68z" fill="#c9a77c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-34-14-24-28h48l10 14z" fill="#dcc09a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-6-28h12v24H-6z" fill="${Y}" stroke="${INK}" stroke-width="3"/><path d="M-10 6H8a8.5 8.5 0 0 1 0 17h-14" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-8-3v18l-13-9z" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></g>
${t ? tag(122, 26, 7, '42% sent back', 178, 72) : ''}`);
  };

  /* Clearpane Windows: a new window, and an order form with a line through the signature. */
  const window = t => svg(`${shadow()}
<rect x="26" y="20" width="104" height="104" rx="6" fill="${W}" stroke="${INK}" stroke-width="5"/>
<path d="M36 30h38v38H36zM82 30h38v38H82zM36 76h38v38H36zM82 76h38v38H82z" fill="#cfe6ff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M42 56 60 36M46 64 68 40M88 104l22-24M94 110l20-22" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
<path d="M78 66v14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="18" y="122" width="120" height="10" rx="3" fill="${Y}" stroke="${INK}" stroke-width="4"/>
<g transform="translate(182 88) rotate(6)"><rect x="-31" y="-42" width="62" height="82" rx="5" fill="${B}" stroke="${INK}" stroke-width="4.5"/><rect x="-24" y="-33" width="48" height="66" fill="${W}" stroke="${INK}" stroke-width="3"/><rect x="-12" y="-48" width="24" height="12" rx="4" fill="${Y}" stroke="${INK}" stroke-width="3.5"/><path d="M-17-20h34M-17-11h34M-17-2h22" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity=".5"/><path d="M-17 20c6-14 10-12 8-3 5-8 8-7 7 0 5-6 8-4 12-1" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19 28h38" stroke="${INK}" stroke-width="2.2"/><path d="M-22 9 21 26M21 8-21 27" stroke="${R}" stroke-width="5.5" stroke-linecap="round"/></g>
${t ? tag(121, 10, 6, '1 in 3 cancel', 184, 42) : ''}`);

  /* Glenbrora Shortbread: a tartan tin of shortbread fingers, stamped with the new American tax. */
  const shortbread = t => {
    const finger = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-10" y="-26" width="20" height="50" rx="4" fill="#f7d58a" stroke="${INK}" stroke-width="3.8"/><path d="M-4-17v0M4-17v0M-4-8v0M4-8v0M-4 1v0M4 1v0M-4 10v0M4 10v0" stroke="#a9742a" stroke-width="3" stroke-linecap="round"/></g>`;
    return svg(`${shadow()}
${finger(62, 52, -12)}${finger(88, 46, -3)}${finger(114, 48, 7)}${finger(138, 55, 15)}
<path d="M36 66h128v58a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="${R}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M56 68v62M100 68v62M144 68v62" stroke="${INK}" stroke-width="9" opacity=".85"/><path d="M38 86h124M38 114h124" stroke="${INK}" stroke-width="8" opacity=".85"/><path d="M66 68v62M110 68v62M154 68v62M46 68v62" stroke="${Y}" stroke-width="2.4"/><path d="M38 78h124M38 106h124" stroke="${W}" stroke-width="2.2"/>
<rect x="30" y="60" width="140" height="13" rx="4" fill="${Y}" stroke="${INK}" stroke-width="4.5"/>
<rect x="70" y="86" width="60" height="28" rx="4" fill="${W}" stroke="${INK}" stroke-width="3.5"/><path d="M100 107c-7-1-10-5-10-9 2-1 4 0 5 2-1-5 1-8 5-10 4 2 6 5 5 10 1-2 3-3 5-2 0 4-3 8-10 9z" fill="${B}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
<g transform="translate(199 98) rotate(-9)"><circle r="27" fill="${W}" stroke="${B}" stroke-width="4.5"/><circle r="21" fill="none" stroke="${B}" stroke-width="1.8"/><text x="0" y="1" text-anchor="middle" font-size="12.5" font-weight="900" fill="${R}">+20%</text><text x=".5" y="12" text-anchor="middle" font-size="9" font-weight="900" letter-spacing="1" fill="${B}">TAX</text></g>
${t ? tag(158, 30, 8, '£6 a tin', 156, 62) : ''}`);
  };

  /* Saltwood Grill: a steak and a fish on a hot grill, and the tax bill at the side of the plate. */
  const grill = t => svg(`${shadow()}
<path d="M44 132 58 96M156 132 142 96" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
<path d="M58 80c-6-10 4-16 2-26 10 5 12 14 9 20 6-5 8-14 5-22 12 7 15 18 10 27M118 80c-6-10 4-16 2-26 10 5 12 14 9 20 6-5 8-14 5-22 12 7 15 18 10 27" fill="${R}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="translate(0 6)"/>
<path d="M24 80h152c-2 26-26 36-76 36S26 106 24 80z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M52 94h22M92 98h22" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
<path d="M18 78h164" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<path d="M34 70c-4-16 8-26 24-26 10 0 14 6 22 6 12 0 16 10 12 18-3 7-10 8-20 8H44c-6 0-9-2-10-6z" fill="#b5482f" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/><path d="M46 60l14-10M58 68l18-13M72 70l12-9" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" opacity=".75"/>
<path d="M104 62c10-17 38-19 54-3l14-10c2 8 2 18 0 26l-14-9c-16 14-44 12-54-4z" fill="#9fd0ff" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/><circle cx="115" cy="60" r="2.6" fill="${INK}"/><path d="M126 52c4 6 4 13 0 19M138 54v14M148 57v9" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
<g transform="translate(206 104) rotate(9)"><path d="M-19-28h38v54l-6.3-4.5-6.4 4.5-6.3-4.5-6.3 4.5-6.4-4.5-6.3 4.5z" fill="${W}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/><text x="0" y="-12" text-anchor="middle" font-size="13" font-weight="900" fill="${R}">VAT</text><path d="M-11-4h22M-11 4h22M-11 12h13" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></g>
${t ? tag(105, 12, 6, '£37,500 due now', 204, 76) : ''}`);

  /* Pawsworth Vets: a dog in a cone and a cat, with the practice's cross between them. */
  const vets = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M44 130c-4-26 4-44 26-46l26 2c14 8 18 24 16 44z" fill="#c98a4b" stroke-width="4.5"/><path d="M68 130c-2-14 2-24 12-26s18 8 18 26z" fill="${W}" stroke-width="3"/>
<path d="M36 34 124 30 104 92 60 94z" fill="#eaf4ff" stroke-width="4.5" fill-opacity=".92"/>
<path d="M62 52c0-14 8-20 20-20s20 6 20 20c0 6 2 10 2 14 0 10-10 17-22 17s-22-7-22-17c0-4 2-8 2-14z" fill="#c98a4b" stroke-width="4"/>
<path d="M64 46c-8-4-14 0-15 9-1 8 2 14 7 15 4-6 8-14 8-24zM100 46c8-4 14 0 15 9 1 8-2 14-7 15-4-6-8-14-8-24z" fill="#7a4a22" stroke-width="3.6"/><ellipse cx="82" cy="70" rx="11" ry="9" fill="${W}" stroke-width="3"/><path d="M77 65h10l-5 6z" fill="${INK}" stroke-width="2"/><path d="M82 71v4" stroke-width="2.4" fill="none"/></g><circle cx="74" cy="54" r="3" fill="${INK}"/><circle cx="90" cy="54" r="3" fill="${INK}"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M196 122c20 2 24-16 16-28" fill="none" stroke-width="13" stroke-linecap="round"/><path d="M196 122c20 2 24-16 16-28" fill="none" stroke="#8d97a5" stroke-width="5.5" stroke-linecap="round"/><path d="M150 130c-4-22 2-36 20-38 20 0 30 16 28 38z" fill="#8d97a5" stroke-width="4.5"/><path d="M148 58l2-18 13 9c5-2 13-2 18 0l13-9 2 18c4 16-6 32-24 32s-28-16-24-32z" fill="#8d97a5" stroke-width="4.5"/><path d="M168 72h8l-4 5z" fill="${R}" stroke-width="2"/><path d="M152 72l-12-3M152 78l-12 2M192 72l12-3M192 78l12 2" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="162" cy="64" r="3.2" fill="${INK}"/><circle cx="182" cy="64" r="3.2" fill="${INK}"/>
<g transform="translate(130 114)"><circle r="17" fill="${W}" stroke="${INK}" stroke-width="4"/><path d="M-4-10h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="${B}"/></g>
${t ? tag(136, 12, 6, 'Two of each', 122, 32) : ''}`);

  /* Barleymow Tavern: a beer barrel leaking onto the floor, and a pint that's been poured. */
  const pub = t => svg(`${shadow()}
<path d="M22 136c4-9 22-10 40-9 30-3 62-2 76 4 4 3-4 6-14 6H34c-8 0-13 0-12-1z" fill="${Y}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M36 118l-8 14h16zM128 118l-8 14h16z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M34 40c26-9 70-9 96 0 12 22 12 56 0 78-26 9-70 9-96 0-12-22-12-56 0-78z" fill="#b8763a" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M27 62c34-5 76-5 110 0M25 79h114M27 96c34 5 76 5 110 0" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".5"/>
<path d="M50 35c-9 26-9 62 0 88M114 35c9 26 9 62 0 88" fill="none" stroke="${INK}" stroke-width="12"/><path d="M50 36c-9 26-9 60 0 86M114 36c9 26 9 60 0 86" fill="none" stroke="#8d97a5" stroke-width="5.5"/>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M70 84l8 6-5 6 9 6" fill="none" stroke-width="4"/><path d="M80 100c0 12-3 20-4 31" fill="none" stroke-width="10"/><path d="M80 100c0 12-3 20-4 31" fill="none" stroke="${Y}" stroke-width="5"/><path d="M92 112c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9z" fill="${Y}" stroke-width="2.4"/></g>
<g stroke="${INK}" stroke-linejoin="round"><path d="M202 74h14c8 0 12 6 12 15v8c0 9-4 15-12 15h-16" fill="none" stroke-width="12"/><path d="M202 74h14c8 0 12 6 12 15v8c0 9-4 15-12 15h-16" fill="none" stroke="${W}" stroke-width="4.5"/><path d="M162 60h42l-3 74h-36z" fill="${W}" stroke-width="4.5"/><path d="M165 72h36l-2.5 59h-31z" fill="${Y}" stroke-width="0"/><path d="M160 66c-6-4-3-13 5-13 2-8 13-10 18-5 6-5 16-1 17 6 8 0 10 10 4 13-3 6-9 5-11 1-4 5-11 5-14 0-4 5-11 4-12-1-3 2-6 1-7-1z" fill="${W}" stroke-width="4"/></g>
<path d="M174 84v34M186 84v34" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>
${t ? tag(118, 12, 6, '£4,000 a month', 100, 38) : ''}`);

  /* Thimblewick Fabrics: rolls of fabric behind a road works barrier. */
  const fabric = t => svg(`${shadow()}
<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M36 28h30v100H36z" fill="${B}"/><path d="M70 42h30v86H70z" fill="${R}"/><path d="M104 22h30v106h-30z" fill="#8fd3a8"/><path d="M138 36h30v92h-30z" fill="${Y}"/></g>
<g fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"><path d="M44 46h.1M57 58h.1M44 70h.1M57 82h.1" stroke-width="6"/><path d="M70 60l30-14M70 76l30-14M70 92l30-14" stroke-width="3.5"/></g>
<path d="M112 34v60M119 34v60M126 34v60" stroke="${INK}" stroke-width="2.4" opacity=".45"/><path d="M146 48l7 7 7-7M146 62l7 7 7-7M146 76l7 7 7-7" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
<g stroke="${INK}" stroke-width="3.4"><ellipse cx="51" cy="28" rx="15" ry="5.5" fill="${W}"/><ellipse cx="85" cy="42" rx="15" ry="5.5" fill="${W}"/><ellipse cx="119" cy="22" rx="15" ry="5.5" fill="${W}"/><ellipse cx="153" cy="36" rx="15" ry="5.5" fill="${W}"/></g><g fill="${INK}"><ellipse cx="51" cy="28" rx="4" ry="1.8"/><ellipse cx="85" cy="42" rx="4" ry="1.8"/><ellipse cx="119" cy="22" rx="4" ry="1.8"/><ellipse cx="153" cy="36" rx="4" ry="1.8"/></g>
<path d="M36 92l-8 44M168 92l8 44M36 92l10 44M168 92l-10 44" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
<rect x="18" y="92" width="168" height="24" rx="3" fill="${W}" stroke="${INK}" stroke-width="4.5"/><path d="M34 94h18l-13 20H21zM70 94h18l-13 20H57zM106 94h18l-13 20H93zM142 94h18l-13 20h-18z" fill="${R}"/><rect x="18" y="92" width="168" height="24" rx="3" fill="none" stroke="${INK}" stroke-width="4.5"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M188 136l13-52h10l13 52z" fill="${R}" stroke-width="4"/><path d="M196.5 104h19l3.5 13h-26z" fill="${W}" stroke-width="3"/><path d="M180 131h52v7h-52z" fill="${R}" stroke-width="3.5"/></g>
${t ? tag(140, 5, 5, 'Still open!', 124, 20) : ''}`);

  /* Whiskerbox: a very pleased cat in a parcel, and a toy mouse. */
  const catbox = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M76 72l-4-46 24 16c10-3 24-3 34 0l24-16-4 46z" fill="#e79a3c" stroke-width="4.6"/><path d="M80 36l12 10-8 10zM146 36l-12 10 8 10z" fill="#ffd0c4" stroke-width="2.4"/>
<path d="M70 74c-2-24 16-36 43-36s45 12 43 36v16H70z" fill="#e79a3c" stroke-width="4.6"/><path d="M105 40l2 14M113 39v16M121 40l-2 14" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="113" cy="77" rx="15" ry="10" fill="${W}" stroke-width="2.6"/><path d="M107 71h12l-6 7z" fill="${R}" stroke-width="2.2"/><path d="M113 78v3c-2 4-7 4-9 1M113 81c2 4 7 4 9 1" fill="none" stroke-width="2.4" stroke-linecap="round"/><path d="M92 74 66 69M92 79l-26 3M134 74l26-5M134 79l26 3" stroke-width="2.4" stroke-linecap="round"/></g>
<path d="M86 62c3-6 11-6 14 0M126 62c3-6 11-6 14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M48 88 22 72l12-13 26 24zM178 88l26-16-12-13-26 24z" fill="#d9a066" stroke-width="4"/><path d="M46 88h134l-8 48H54z" fill="#e8b67c" stroke-width="4.8"/><path d="M80 84c-6 0-9 4-9 9s4 7 9 7 9-2 9-7-3-9-9-9zM146 84c-6 0-9 4-9 9s4 7 9 7 9-2 9-7-3-9-9-9z" fill="#e79a3c" stroke-width="3.6"/><path d="M77 95v4M83 95v4M143 95v4M149 95v4" stroke-width="2.2" stroke-linecap="round"/></g>
<g transform="translate(113 116)" fill="${INK}"><ellipse cx="0" cy="5" rx="8" ry="6.5"/><circle cx="-10" cy="-2" r="3.4"/><circle cx="-4" cy="-7" r="3.6"/><circle cx="4" cy="-7" r="3.6"/><circle cx="10" cy="-2" r="3.4"/></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M192 128c-3-14 8-22 20-20 8 1 14 8 18 18-8 6-28 8-38 2z" fill="#b9c2cd" stroke-width="3.8"/><circle cx="212" cy="107" r="6" fill="#ffd0c4" stroke-width="3"/><path d="M192 126c-8 2-10-6-16-3" fill="none" stroke-width="3.2"/><path d="M222 119h.1" stroke-width="4.5"/></g>
${t ? tag(142, 7, 5, '£35 to win', 146, 40) : ''}`);

  /* Hartshill Tiles: a wall of patterned tiles, and a placard from the factory floor. */
  const tiles = t => {
    const one = (x, y, k) => `<g transform="translate(${x} ${y})"><rect width="36" height="36" fill="${k ? W : B}" stroke="${INK}" stroke-width="3"/>${k ? `<path d="M18 4 32 18 18 32 4 18z" fill="${Y}" stroke="${INK}" stroke-width="2.4"/><circle cx="18" cy="18" r="5" fill="${R}" stroke="${INK}" stroke-width="2"/>` : `<path d="M0 0a18 18 0 0 0 18 18A18 18 0 0 0 0 36M36 0a18 18 0 0 1-18 18 18 18 0 0 1 18 18" fill="${W}" stroke="${INK}" stroke-width="2.4"/>`}</g>`;
    let wall = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (!(r === 0 && c === 2)) wall += one(20 + c * 36, 24 + r * 36, (r + c) % 2);
    return svg(`${shadow()}
${wall}
<path d="M56 60l9 10-5 9 10 8" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="rotate(14 112 130)"><rect x="96" y="98" width="36" height="36" fill="${Y}" stroke="${INK}" stroke-width="4"/><path d="M114 103l12 13-12 13-12-13z" fill="${B}" stroke="${INK}" stroke-width="2.4"/></g>
<path d="M184 74v62" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M184 74v62" stroke="#d9a066" stroke-width="4.5" stroke-linecap="round"/>
<g transform="rotate(5 184 48)"><rect x="142" y="22" width="84" height="54" rx="4" fill="${W}" stroke="${INK}" stroke-width="4.8"/><text x="184" y="46" text-anchor="middle" font-size="17" font-weight="900" fill="${R}">2 YEARS</text><text x="184" y="65" text-anchor="middle" font-size="15" font-weight="900" fill="${INK}">NO RISE</text></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-width="3.6"><path d="M172 100c0-6 5-8 9-8h10c4 0 6 3 6 6s-2 5-2 5c2 1 2 6-1 7 1 2 0 6-3 6h-11c-5 0-8-4-8-9z" fill="#c98a4b"/></g><path d="M183 101h10M183 109h9" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
${t ? tag(22, 3, 3, '40 staff', 34, 26) : ''}`);
  };

  /* Babelbrook Translations: speech bubbles in three languages, and a small robot joining in. */
  const translate = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M22 30h92a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H58l-20 18 3-18H22a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill="${B}" stroke-width="4.8"/><path d="M128 52h84a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-12l4 15-19-15h-57a8 8 0 0 1-8-8V60a8 8 0 0 1 8-8z" fill="${W}" stroke-width="4.8"/></g>
<text x="68" y="65" text-anchor="middle" font-size="26" font-weight="900" fill="${W}">Hello</text><text x="170" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="${R}">¡Hola!</text>
<g stroke="${INK}" stroke-linejoin="round"><path d="M96 98v-9" stroke-width="4" stroke-linecap="round"/><circle cx="96" cy="86" r="4.5" fill="${R}" stroke-width="3"/><rect x="70" y="98" width="52" height="38" rx="8" fill="${Y}" stroke-width="4.6"/><path d="M66 110v14M126 110v14" stroke-width="6" stroke-linecap="round"/><circle cx="85" cy="114" r="5" fill="${W}" stroke-width="3"/><circle cx="107" cy="114" r="5" fill="${W}" stroke-width="3"/><path d="M84 127h24" stroke-width="3.6" stroke-linecap="round"/></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M132 116h38a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-38l-9-9z" fill="${W}" stroke-width="3.8"/></g><text x="153" y="131" text-anchor="middle" font-size="13" font-weight="900" fill="${INK}">Ciao</text>
${t ? tag(114, 9, 5, 'In 10 seconds', 106, 32) : ''}`);

  /* Emberfold Pottery: the kiln with its door open, packed with pots, and one huge planter. */
  const pottery = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M62 28h30v-14h20v14" fill="#8d97a5" stroke-width="4"/><path d="M30 30h112a8 8 0 0 1 8 8v98H22V38a8 8 0 0 1 8-8z" fill="#d2693c" stroke-width="4.8"/><path d="M22 56h16M22 82h16M22 108h16M134 56h16M134 82h16M134 108h16M34 30v14M58 30v12M86 30v12M114 30v12M138 30v14" stroke-width="2.2" opacity=".5"/><rect x="38" y="46" width="96" height="84" rx="4" fill="#5a1f10" stroke-width="4.2"/><rect x="42" y="50" width="88" height="76" rx="2" fill="${R}" stroke-width="0" opacity=".85"/><path d="M40 86h92" stroke-width="5"/></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-width="3.4"><path d="M64 68h9c4 0 5 9-1 9h-8" fill="none"/><rect x="48" y="64" width="17" height="19" rx="2.5" fill="${W}"/><path d="M99 68h9c4 0 5 9-1 9h-8" fill="none"/><rect x="83" y="64" width="17" height="19" rx="2.5" fill="${B}"/><path d="M110 70h18c0 9-3 13-9 13s-9-4-9-13z" fill="${Y}"/><path d="M50 98h72l-9 28H59z" fill="#e8a477"/><path d="M46 94h80v9H46z" fill="#e8a477"/></g>
<path d="M66 110l10 6 10-6 10 6 10-6" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M164 96h58l-9 40h-40z" fill="#e8a477" stroke-width="4.6"/><path d="M159 84h68v13h-68z" fill="#e8a477" stroke-width="4.4"/><path d="M193 84c-2-16-1-24 0-34" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M193 66c-16 2-24-6-26-20 16-1 25 6 26 20zM194 56c2-14 11-20 26-18-1 14-10 20-26 18z" fill="#3fa564" stroke-width="3.8"/></g><path d="M176 112l9 7 9-7 9 7 8-7" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
${t ? tag(158, 22, -6, '£40 each', 163, 86) : ''}`);

  /* Hollowmere Estate: a grand house with a wet roof, a wedding, and a goat on the lawn. */
  const estate = t => svg(`${shadow()}
<path d="M4 124c40-14 190-14 232 0v10c0 3-3 4-6 4H10c-3 0-6-1-6-4z" fill="#8fd3a8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M46 44h14v-16H46zM150 44h14v-16h-14z" fill="${R}" stroke-width="3.6"/><path d="M22 58h166l-14-18H36z" fill="#5d6b7c" stroke-width="4.2"/><rect x="28" y="58" width="154" height="66" fill="#f3e3c0" stroke-width="4.6"/><path d="M74 58 105 32l31 26z" fill="${W}" stroke-width="4.2"/><circle cx="105" cy="49" r="4.5" fill="${B}" stroke-width="2.6"/><path d="M80 60h50v8H80z" fill="${W}" stroke-width="3"/><path d="M83 68h8v56h-8zM119 68h8v56h-8z" fill="${W}" stroke-width="3.2"/><path d="M96 124V92c0-12 18-12 18 0v32z" fill="${B}" stroke-width="3.6"/><path d="M36 68h12v16H36zM58 68h12v16H58zM140 68h12v16h-12zM162 68h12v16h-12zM36 96h12v16H36zM58 96h12v16H58zM140 96h12v16h-12zM162 96h12v16h-12z" fill="#9fd0ff" stroke-width="2.8"/></g>
<path d="M97 124c-10 6-26 8-34 13h84c-8-5-24-7-34-13z" fill="#f3e3c0" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<g fill="none" stroke="${INK}" stroke-width="2"><path d="M28 60c24 10 38 10 52 2M130 62c14 8 28 8 52-2"/></g><g stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"><path d="M38 64l4 8 5-6zM132 63l5 8 4-6z" fill="${R}"/><path d="M52 66l4 8 5-8zM148 67l5 8 4-8z" fill="${Y}"/><path d="M164 66l5 7 4-9z" fill="${B}"/></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M192 118v16M200 120v14M214 120v14M222 118v16" stroke-width="4.5"/><path d="M188 104c2-8 10-10 18-9 10 0 16 2 18 8 1 8-2 16-6 18h-22c-6-2-9-10-8-17z" fill="${W}" stroke-width="4"/><path d="M190 106c-8 2-12-2-13-8-1-8 5-14 12-14 6 0 10 5 9 12z" fill="${W}" stroke-width="4"/><path d="M186 85c-1-8-6-11-11-11M192 85c1-8-2-12-6-14" fill="none" stroke-width="3.6"/><path d="M196 88l8-3-2 8z" fill="${W}" stroke-width="2.8"/><path d="M181 104l-1 9 5-7z" fill="${W}" stroke-width="2.6"/><path d="M224 100l7-6" stroke-width="4"/><path d="M185 93h.1" stroke-width="4.5"/></g>
${t ? tag(103, 4, 5, 'Weddings, goats', 105, 32) : ''}`);

  /* Buttercup Custard: the old yellow tin, the new grey pouch, and a pudding that needs some. */
  const custard = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M22 46v80c0 14 84 14 84 0V46z" fill="${Y}" stroke-width="4.8"/><path d="M22 66c0 13 84 13 84 0v26c0 13-84 13-84 0z" fill="${B}" stroke-width="3.6"/><ellipse cx="64" cy="45" rx="42" ry="12.5" fill="#dfe4ea" stroke-width="4.8"/><ellipse cx="64" cy="44" rx="31" ry="7.5" fill="#b9c2cd" stroke-width="2.6"/></g>
<text x="64" y="94" text-anchor="middle" font-size="11.5" font-weight="900" fill="${W}" textLength="70" lengthAdjust="spacingAndGlyphs">BUTTERCUP</text><text x="64" y="121" text-anchor="middle" font-size="13.5" font-weight="900" fill="${INK}">CUSTARD</text>
<g stroke="${INK}" stroke-linejoin="round"><path d="M125 38h62l5 92c-16 7-56 7-72 0z" fill="#b4bac3" stroke-width="4.6"/><path d="M124 34h64v12h-64z" fill="#99a1ac" stroke-width="4"/></g><path d="M130 40h.1M138 40h.1M146 40h.1M154 40h.1M162 40h.1M170 40h.1M178 40h.1" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>
<path d="M132 56c-1 20-2 40-3 60" stroke="${W}" stroke-width="4" stroke-linecap="round" opacity=".45" fill="none"/><text x="157" y="82" text-anchor="middle" font-size="7.5" font-weight="600" fill="${INK}" opacity=".7">buttercup</text>
<g stroke="${INK}" stroke-linejoin="round"><path d="M178 112c2-28 48-28 50 0z" fill="#c27a3e" stroke-width="4"/><path d="M181 102c4-20 40-20 44 0 3 6-1 11-4 7-2 9-8 9-9 1-3 6-8 6-10 0-3 8-9 7-10-1-5 6-13 1-11-7z" fill="${Y}" stroke-width="3.2"/><path d="M168 112h70c-2 16-13 24-35 24s-33-8-35-24z" fill="${W}" stroke-width="4.6"/><path d="M176 121h54" stroke="${B}" stroke-width="3.4" stroke-linecap="round"/></g>
<path d="M196 74c-4-6 4-9 0-15M210 74c-4-6 4-9 0-15" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".45"/>
${t ? tag(118, 10, 5, 'Same recipe', 132, 36) : ''}`);

  /* Orpheum Picture House: the front of an old cinema, its sign lit up, and one loyal pigeon. */
  const cinema = t => {
    let bulbs = '';
    for (let i = 0; i < 12; i++) bulbs += `<circle cx="${35 + i * 13.6}" cy="86" r="3.4" fill="${Y}" stroke="${INK}" stroke-width="1.8"/>`;
    return svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M28 136V52h30V38h26V22h52v16h26v14h30v84z" fill="#f3e3c0" stroke-width="4.8"/><path d="M98 34v24M110 30v28M122 34v24" stroke="${B}" stroke-width="5" stroke-linecap="round"/><path d="M40 92h30v32H40zM150 92h30v32h-30z" fill="${W}" stroke-width="3.4"/></g>
<path d="M44 96h22v15H44z" fill="${R}"/><path d="M154 96h22v15h-22z" fill="${B}"/><path d="M47 116h16M157 116h16" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity=".6"/><circle cx="55" cy="103" r="4.5" fill="${Y}"/><path d="M165 98l5 10h-10z" fill="${W}"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M80 136V94h60v42z" fill="${R}" stroke-width="4"/><path d="M110 94v42" stroke-width="3.6"/><path d="M87 101h15v22H87zM118 101h15v22h-15z" fill="#cfe6ff" stroke-width="2.8"/><path d="M106 112v8M114 112v8" stroke="${Y}" stroke-width="3.2" stroke-linecap="round"/><path d="M20 60h180v24H20z" fill="${W}" stroke-width="4.8"/><path d="M20 82h180v8H20z" fill="${INK}" stroke-width="3"/></g>
<text x="110" y="78" text-anchor="middle" font-size="19" font-weight="900" fill="${INK}" letter-spacing="3">ORPHEUM</text>${bulbs}
<g transform="translate(-139 -8)" stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M178 56v4M184 56v4" stroke="${R}" stroke-width="2.6"/><path d="M166 47c4-1 7-4 9-9 1-5 9-6 11-1l4 2-4 2c2 8-1 15-9 15-6 0-10-3-16-3z" fill="#8d97a5" stroke-width="3.4"/><path d="M182 37h.1" stroke-width="3.6"/></g>
<g stroke="${INK}" stroke-linejoin="round"><path d="M200 104c-5-3-3-11 4-10 1-7 11-8 14-3 5-4 13 0 12 6 6 1 6 9 0 10z" fill="${W}" stroke-width="3.4"/><path d="M196 106h40l-5 30h-30z" fill="${W}" stroke-width="4.2"/><path d="M204 106l3 30M216 106v30M228 106l-3 30" stroke="${R}" stroke-width="5"/><path d="M196 106h40l-5 30h-30z" fill="none" stroke-width="4.2"/></g>
${t ? tag(140, 7, 5, '£9 any day', 134, 28) : ''}`);
  };

  /* Slumberwold: a quilted mattress, a sale sticker that never comes off, and a clock that never stops. */
  const mattress = t => {
    let burst = '';
    for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14 - .1, q = i % 2 ? 29 : 37; burst += `${i ? 'L' : 'M'}${(56 + q * Math.cos(a)).toFixed(1)} ${(46 + q * Math.sin(a)).toFixed(1)}`; }
    return svg(`${shadow(116, 108)}
<path d="M26 122v12M168 122v12M206 96v12" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M14 104h164v20H14z" fill="#c98a4b" stroke-width="4.4"/><path d="M178 104l40-34v20l-40 34z" fill="#a86d34" stroke-width="4.4"/><path d="M20 78 68 46h146a6 6 0 0 1 4 10l-36 24z" fill="${W}" stroke-width="4.6"/><path d="M14 84a6 6 0 0 1 6-6h156a6 6 0 0 1 6 6v20H14z" fill="#dbe6ff" stroke-width="4.6"/><path d="M182 82l38-30v20l-38 32z" fill="#b9ccff" stroke-width="4.6"/></g>
<path d="M18 91h160M182 91l36-29" stroke="${B}" stroke-width="3.6"/><path d="M62 78 104 47M104 78l38-31M146 78l36-31M44 64h150M56 56h150" stroke="${INK}" stroke-width="2" opacity=".28"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M136 62c-5-8 2-16 12-15l40 1c10 0 14 8 8 15-14 5-46 5-60-1z" fill="${W}" stroke-width="4.2"/><path d="M144 55c12 4 30 4 42 0" fill="none" stroke-width="2.4" opacity=".4" stroke-linecap="round"/></g>
<path d="${burst}z" fill="${R}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><g transform="rotate(-8 56 46)" text-anchor="middle" font-weight="900" fill="${W}"><text x="56" y="43" font-size="16">HALF</text><text x="56" y="58" font-size="14.5">PRICE</text></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M208 88v-6M201 82h14M224 94l4-4" stroke-width="4.4"/><circle cx="208" cy="112" r="23" fill="${W}" stroke-width="4.8"/><path d="M208 112V96A16 16 0 0 0 194 104z" fill="${Y}" stroke-width="0"/><path d="M208 112V98M208 112l-11-7" stroke-width="4"/><path d="M208 94h.1M226 112h.1M208 130h.1M190 112h.1" stroke-width="3.6"/></g>
${t ? tag(118, 10, 5, 'Was £899?', 112, 47) : ''}`);
  };

  /* Zipwheel Couriers: a rider in a hurry, with somebody's dinner on their back. */
  const courier = t => svg(`${shadow(122, 100)}
<path d="M12 60h26M4 78h30M14 96h20" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".4"/>
<g fill="none" stroke="${INK}"><circle cx="74" cy="112" r="23" stroke-width="6.5"/><circle cx="186" cy="112" r="23" stroke-width="6.5"/><path d="M74 89v46M51 112h46M58 96l32 32M90 96l-32 32M186 89v46M163 112h46M170 96l32 32M202 96l-32 32" stroke-width="1.6" opacity=".4"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M74 112l34-36h58l20 36M108 76l18 36 40-36M74 112h52" stroke="${INK}" stroke-width="10"/><path d="M74 112l34-36h58l20 36M108 76l18 36 40-36M74 112h52" stroke="${Y}" stroke-width="4"/><path d="M166 76l-4-14M158 60h14c6 0 7 6 3 9" stroke="${INK}" stroke-width="5.5"/><path d="M98 68h20" stroke="${INK}" stroke-width="8"/></g>
<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M112 64l30 16-12 30" stroke="${INK}" stroke-width="17"/><path d="M112 64l30 16-12 30" stroke="#3b4a66" stroke-width="9.5"/><path d="M112 62 136 34" stroke="${INK}" stroke-width="28"/><path d="M112 62 136 34" stroke="${R}" stroke-width="20"/><path d="M137 40l8 20 20 2" stroke="${INK}" stroke-width="13"/><path d="M137 40l8 20 20 2" stroke="${R}" stroke-width="6.5"/></g>
<path d="M124 116h16" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="126" cy="112" r="5" fill="${W}" stroke="${INK}" stroke-width="3"/>
<g stroke="${INK}" stroke-linejoin="round"><circle cx="156" cy="24" r="12" fill="#c98a4b" stroke-width="4"/><path d="M141 23c-1-19 30-22 32-3l-3 2c-10-3-19-3-29 1z" fill="${B}" stroke-width="4"/><path d="M150 13l2 6M160 11v6" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/><path d="M162 26h.1" stroke-width="4" stroke-linecap="round"/><path d="M158 32h6" stroke-width="2.6" stroke-linecap="round"/></g>
<g transform="rotate(38 96 38)" stroke="${INK}" stroke-linejoin="round"><rect x="70" y="14" width="48" height="46" rx="5" fill="${B}" stroke-width="4.8"/><path d="M70 26h48" stroke-width="3"/><path d="M97 30 86 44h9l-4 12 13-16h-9z" fill="${Y}" stroke-width="2.6"/></g>
${t ? tag(178, 40, 8, '£4.10', 170, 60) : ''}`);

  /* Tollgate Haulage: a lorry that isn't going anywhere, with a padlock nobody has the key to. */
  const lorry = t => {
    const wh = x => `<circle cx="${x}" cy="122" r="14" fill="${INK}"/><circle cx="${x}" cy="122" r="6" fill="${W}"/>`;
    const link = (x, y, a) => `<rect x="${x - 9}" y="${y - 5.5}" width="18" height="11" rx="5.5" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${INK}" stroke-width="7.5"/><rect x="${x - 9}" y="${y - 5.5}" width="18" height="11" rx="5.5" transform="rotate(${a} ${x} ${y})" fill="none" stroke="#c3cbd5" stroke-width="3.2"/>`;
    let chain = '';
    for (let i = 0; i < 9; i++) if (i < 3 || i > 5) { const x = 18 + i * 17.2, y = 86 - Math.sin(i * Math.PI / 8) * -10; chain += link(x, y, i < 4 ? 14 : -14); }
    return svg(`${shadow(120, 112)}
<g stroke="${INK}" stroke-linejoin="round"><path d="M10 108h160v8H10z" fill="#5d6b7c" stroke-width="3.6"/><rect x="8" y="30" width="158" height="80" rx="4" fill="${W}" stroke-width="4.8"/><path d="M8 34a4 4 0 0 1 4-4h150a4 4 0 0 1 4 4v24H8z" fill="${B}" stroke-width="4"/>
<path d="M172 116V56a8 8 0 0 1 8-8h22c5 0 8 2 10 7l12 27c5 2 8 5 8 11v23z" fill="${R}" stroke-width="4.8"/><path d="M186 58h15c3 0 4 1 5 4l9 20h-29z" fill="#cfe6ff" stroke-width="3.6"/><path d="M186 92h9" stroke-width="4" stroke-linecap="round"/><path d="M222 94h10v8h-10z" fill="${Y}" stroke-width="3"/><path d="M168 38h12v12h-12z" fill="${INK}" stroke-width="3"/></g>
<text x="87" y="51" text-anchor="middle" font-size="18" font-weight="900" fill="${W}" letter-spacing="2">TOLLGATE</text>
${wh(34)}${wh(66)}${wh(144)}${wh(206)}
${chain}
<g stroke="${INK}" stroke-linejoin="round"><path d="M74 84v-9c0-17 26-17 26 0v9" fill="none" stroke-width="11"/><path d="M74 84v-9c0-17 26-17 26 0v9" fill="none" stroke="#c3cbd5" stroke-width="4"/><rect x="62" y="82" width="50" height="38" rx="6" fill="${Y}" stroke-width="4.8"/><circle cx="87" cy="97" r="5.5" fill="${INK}" stroke-width="0"/><path d="M87 98v12" stroke-width="5" stroke-linecap="round"/></g>
${t ? tag(136, 6, 6, 'tollgate1', 126, 30) : ''}`);
  };

  /* Wildroam Campers: a camper van with its roof up, one wheel short, and more waiting behind it. */
  const camper = t => svg(`${shadow(120, 112)}
<g stroke="${INK}" stroke-linejoin="round" opacity=".55"><path d="M8 92V62c0-8 5-12 12-12h30v42z" fill="${W}" stroke-width="3.6"/><path d="M16 60h20v14H16z" fill="#cfe6ff" stroke-width="2.6"/><path d="M196 50h16c8 0 12 6 15 14l6 14v14h-37z" fill="${W}" stroke-width="3.6"/><path d="M206 58h8c4 0 5 2 7 6l4 10h-19z" fill="#cfe6ff" stroke-width="2.6"/></g>
<g stroke="${INK}" stroke-linejoin="round"><path d="M60 44 72 14h94l-14 30z" fill="${W}" stroke-width="4"/><path d="M75 42 85 16M97 43l8-27M119 43l6-27M140 42l6-26" stroke="${R}" stroke-width="7"/><path d="M60 44 72 14h94l-14 30z" fill="none" stroke-width="4"/><path d="M66 6h104a4 4 0 0 1 4 4v6H62v-6a4 4 0 0 1 4-4z" fill="${W}" stroke-width="4.4"/></g>
<g stroke="${INK}" stroke-linejoin="round"><path d="M30 116V58a14 14 0 0 1 14-14h122c12 0 18 5 23 15l13 25c8 2 12 7 12 15v17z" fill="${W}" stroke-width="4.8"/><path d="M30 88h173c7 2 11 6 11 13v15H30z" fill="#4fb8a8" stroke-width="4.4"/><path d="M44 54h38v24H44zM92 54h38v24H92z" fill="#cfe6ff" stroke-width="3.6"/><path d="M142 54h20c8 0 11 2 14 8l10 18h-44z" fill="#cfe6ff" stroke-width="3.6"/><path d="M44 54h10c0 10-3 17-10 20zM82 54H72c0 10 3 17 10 20z" fill="${Y}" stroke-width="2.6"/><path d="M136 48v66M88 48v66" stroke-width="3"/><circle cx="205" cy="98" r="5" fill="${Y}" stroke-width="3"/></g>
<circle cx="180" cy="118" r="17" fill="${INK}"/><circle cx="180" cy="118" r="7.5" fill="${W}"/>
<path d="M42 116a18 18 0 0 1 36 0z" fill="${INK}"/><g stroke="${INK}" stroke-linejoin="round" stroke-width="3"><rect x="44" y="126" width="32" height="10" fill="${R}"/><rect x="48" y="116" width="24" height="10" fill="${R}"/></g>
<circle cx="124" cy="98" r="8.5" fill="${W}" stroke="${INK}" stroke-width="2.8" stroke-dasharray="4 3"/><text x="124" y="103" text-anchor="middle" font-size="13" font-weight="900" fill="${R}">?</text>
${t ? tag(166, 22, 8, '£48,000', 160, 44) : ''}`);

  /* Butterwick Tea Rooms: a very English teapot in a very Australian hat, and a scone. */
  const tearoom = t => svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M142 84c18-20 30 2 14 18-6 6-12 8-18 8" fill="none" stroke-width="14"/><path d="M142 84c18-20 30 2 14 18-6 6-12 8-18 8" fill="none" stroke="${W}" stroke-width="6"/><path d="M46 94C28 90 30 70 16 64l10-8c16 8 18 18 28 22z" fill="${W}" stroke-width="4.6"/><path d="M50 72c22-12 68-12 90 0 16 22 8 48-14 60H64c-22-12-30-38-14-60z" fill="${W}" stroke-width="4.8"/><path d="M62 132h66v6H62z" fill="${B}" stroke-width="3.6"/></g>
<g fill="${B}"><path d="M95 96a7 7 0 0 1 12 5 7 7 0 0 1-7 12 7 7 0 0 1-11 0 7 7 0 0 1-6-12 7 7 0 0 1 12-5z"/></g><circle cx="95" cy="104" r="4.5" fill="${Y}" stroke="${INK}" stroke-width="2"/><path d="M66 96c-4 6-4 12 0 18M124 96c4 6 4 12 0 18" stroke="${B}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M66 62c-2-26 4-40 14-40 6 0 8 4 15 4s9-4 15-4c10 0 16 14 14 40z" fill="#c98a4b" stroke-width="4.6"/><path d="M66 50h58v11H66z" fill="${INK}" stroke-width="2"/><path d="M34 60c14 8 34 6 61 6s47 2 61-6c4 10-14 18-61 18S30 70 34 60z" fill="#c98a4b" stroke-width="4.6"/><path d="M42 70v12M60 75v11M130 75v11M148 70v12" stroke-width="2.2"/></g><g fill="#f0d2a4" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"><rect x="38" y="82" width="8" height="10" rx="2"/><rect x="56" y="86" width="8" height="10" rx="2"/><rect x="126" y="86" width="8" height="10" rx="2"/><rect x="144" y="82" width="8" height="10" rx="2"/></g>
<g stroke="${INK}" stroke-linejoin="round"><ellipse cx="200" cy="131" rx="37" ry="7" fill="${W}" stroke-width="4"/><path d="M169 126v-22c0-7 36-7 36 0v22c0 5-36 5-36 0z" fill="#e8b45f" stroke-width="4"/><path d="M168 106c-2-10 8-14 19-14s21 4 19 14c-6 5-32 5-38 0z" fill="#c98a4b" stroke-width="4"/><path d="M170 116c5 4 9-2 14 1 5 2 6 3 9 2" fill="none" stroke-width="2.6" stroke-linecap="round" opacity=".6"/><path d="M194 130v-9c0-6 40-6 40 0v9c0 6-40 6-40 0z" fill="#e8b45f" stroke-width="4"/><path d="M194 120c0-8 40-8 40 0 0 5-5 2-7 6-2 5-6 3-7-1-3-2-5 6-9 4-4-1-2-6-7-5-4 1-10 2-10-4z" fill="${R}" stroke-width="3.2"/><path d="M203 118c-6-5-1-11 5-10 1-8 14-9 16-1 7-1 9 8 3 11-7 4-18 4-24 0z" fill="${W}" stroke-width="3.6"/></g><path d="M212 113c2-3 7-3 8 0" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".45"/>
${t ? tag(130, 14, 5, 'Open 10 to 6', 121, 34) : ''}`);

  /* Slurpsmith Noodles: a steaming bowl of noodles, and the sticker in the window that's putting everybody off. */
  const noodles = t => {
    const strands = [0, 1, 2, 3, 4].map(i => `M${66 + i * 7} ${46 - i * 1.6}c-5 7 4 11 0 17s1 8-1 13`).join('');
    return svg(`${shadow()}
<path d="M30 58c-6-7 5-11 0-19M118 54c-6-7 5-10 0-18M136 60c-5-6 4-9 0-16" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".4"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M12 74h140c-1 30-20 47-42 53v9H54v-9C32 121 13 104 12 74z" fill="${B}" stroke-width="4.8"/><path d="M19 95l12 9 13-9 13 9 12-9 13 9 13-9 12 9 13-9 13 9 12-9" fill="none" stroke="${W}" stroke-width="4.6" stroke-linecap="round"/><ellipse cx="82" cy="74" rx="70" ry="14" fill="${W}" stroke-width="4.8"/><ellipse cx="82" cy="75" rx="59" ry="9.5" fill="#e79a3c" stroke-width="3"/></g>
<g fill="none" stroke-linecap="round"><path d="M32 76c8-7 13 5 21-1s11 6 18 1M92 79c7-6 12 4 19-1" stroke="${INK}" stroke-width="7"/><path d="M32 76c8-7 13 5 21-1s11 6 18 1M92 79c7-6 12 4 19-1" stroke="${Y}" stroke-width="3.2"/></g>
<g stroke="${INK}" stroke-linejoin="round"><ellipse cx="123" cy="71" rx="14" ry="9" transform="rotate(-10 123 71)" fill="${W}" stroke-width="3.4"/><circle cx="123" cy="71" r="5" fill="${Y}" stroke-width="2.6"/><path d="M104 66l6-3M40 69l6 3" stroke="#3fa564" stroke-width="5" stroke-linecap="round"/></g>
<g fill="none" stroke-linecap="round"><path d="${strands}" stroke="${INK}" stroke-width="7.4"/><path d="${strands}" stroke="${Y}" stroke-width="3.8"/></g>
<g stroke-linecap="round"><path d="M14 14 106 44M22 4l82 34" stroke="${INK}" stroke-width="8"/><path d="M14 14 106 44M22 4l82 34" stroke="${R}" stroke-width="3.4"/></g>
<g transform="translate(196 88) rotate(6)"><rect x="-30" y="-42" width="60" height="84" rx="7" fill="${W}" stroke="${INK}" stroke-width="4.8"/><path d="M-30-23v-12a7 7 0 0 1 7-7h46a7 7 0 0 1 7 7v12z" fill="#3fa564" stroke="${INK}" stroke-width="4"/><text x="0" y="-28" text-anchor="middle" font-size="11" font-weight="900" fill="${W}" textLength="48" lengthAdjust="spacingAndGlyphs">HYGIENE</text><circle cx="0" cy="1" r="17" fill="${R}" stroke="${INK}" stroke-width="3.6"/><text x="0" y="10" text-anchor="middle" font-size="26" font-weight="900" fill="${W}">1</text><text x="0" y="34" text-anchor="middle" font-size="11.5" font-weight="900" fill="${INK}">out of 5</text></g>
${t ? tag(107, 8, 4, 'Plenty of seats', 101, 62) : ''}`);
  };

  /* Swotosaurus: a dinosaur that has done its homework, and yours. */
  const dino = t => {
    const parts = `<path d="M66 116C46 132 18 126 8 102c16 10 32 4 44-16z"/><ellipse cx="82" cy="99" rx="31" ry="34"/><path d="M58 86 84 40l36 10-10 48z"/><path d="M82 38c0-11 9-18 22-18h34c14 0 23 8 23 19 0 9-6 13-14 13H82z"/><path d="M88 48l48 8c6 1 8 4 7 8-2 6-10 9-20 9H92z"/><path d="M56 112h24v23H54zM86 112h24v23H86z"/>`;
    return svg(`${shadow()}
<g fill="${Y}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"><path d="M81 34 66 34l12 14zM74 50 57 53l13 11zM64 68 46 75l14 7z"/></g>
<g fill="#3fa564" stroke="${INK}" stroke-width="9" stroke-linejoin="round">${parts}</g><g fill="#3fa564">${parts}</g>
<ellipse cx="91" cy="104" rx="17" ry="23" fill="#bfe8c9"/><path d="M79 96h24M77 106h28M80 116h22" stroke="${INK}" stroke-width="2.2" opacity=".35" stroke-linecap="round"/>
<path d="M112 53l40-1-10 8z" fill="${R}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M118 53l4 6 4-6zM129 53l4 6 4-6zM140 53l3 5 4-5z" fill="${W}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M60 135v-6M67 135v-6M92 135v-6M99 135v-6" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M154 32h.1" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
<path d="M112 33H88" stroke="${INK}" stroke-width="3.4"/><circle cx="121" cy="34" r="10.5" fill="${W}" stroke="${INK}" stroke-width="3.8"/><circle cx="124" cy="35" r="4" fill="${INK}"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M92 17v7c8 6 24 6 32 0v-7z" fill="${INK}" stroke-width="3"/><path d="M70 14 108 3l38 11-38 11z" fill="#2b3350" stroke-width="4"/><path d="M108 14 78 19v13" fill="none" stroke-width="5.5" stroke-linecap="round"/><path d="M108 14 78 19v13" fill="none" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/></g>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M112 84c10 6 20 5 30 0" fill="none" stroke-width="15"/><path d="M112 84c10 6 20 5 30 0" fill="none" stroke="#3fa564" stroke-width="7"/></g>
<g transform="translate(180 88) rotate(7)"><rect x="-29" y="-46" width="58" height="92" rx="9" fill="${INK}"/><rect x="-23" y="-37" width="46" height="72" rx="3" fill="${W}"/><path d="M-23-34a3 3 0 0 1 3-3h40a3 3 0 0 1 3 3v12h-46z" fill="${Y}"/><path d="M-16-29h20" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M-14 4-4 14 15-10" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 4-4 14 15-10" fill="none" stroke="#3fa564" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 26h28" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".45"/></g>
<path d="M142 83l12-3M143 88h12" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M138 85l16-5M140 87l15 1" stroke="#3fa564" stroke-width="4.4" stroke-linecap="round"/>
<path d="M216 52l8-7M221 64l11-2M208 41l3-9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
${t ? tag(178, 10, 6, 'Free!', 184, 42) : ''}`);
  };

  /* Inkling & Oak: a bakery's website, and what the client thinks of it so far. */
  const studio = t => {
    const note = (x, y, r, c, a, b) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-25-17h50v26l-9 9h-41z" fill="${c}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="M16 18v-9h9" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><text x="0" y="${b ? -4 : 3}" text-anchor="middle" font-size="10.5" font-weight="900" fill="${INK}">${a}</text>${b ? `<text x="-3" y="8" text-anchor="middle" font-size="10" font-weight="900" fill="${INK}">${b}</text>` : ''}</g>`;
    return svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M88 110h36l5 22H83z" fill="#99a1ac" stroke-width="4.2"/><path d="M68 131h76v6H68z" fill="#c3cbd5" stroke-width="4"/><rect x="26" y="20" width="160" height="94" rx="8" fill="${INK}" stroke-width="4"/><rect x="33" y="27" width="146" height="78" rx="2" fill="${W}" stroke-width="0"/><path d="M33 27h146v12H33z" fill="${B}" stroke-width="0"/></g><circle cx="41" cy="33" r="2.6" fill="${R}"/><circle cx="50" cy="33" r="2.6" fill="${Y}"/><circle cx="59" cy="33" r="2.6" fill="${W}"/><path d="M70 33h84" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
<path d="M44 53h42" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M44 65h46M44 73h38" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".4"/><rect x="42" y="82" width="38" height="14" rx="7" fill="${Y}" stroke="${INK}" stroke-width="3"/>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M101 88c-3-20 10-36 31-36 20 0 34 15 32 35-2 8-11 8-13 1-2-9-9-14-19-14s-17 5-18 14c-2 8-11 8-13 0z" fill="#e79a3c" stroke-width="4.2"/><path d="M115 58l6 17M132 52v22M149 58l-6 17M104 74l12 6M161 74l-12 6" stroke-width="3" fill="none"/></g>
<path d="M138 78l3 23 6-6 6 10 6-3-6-10 9-2z" fill="${W}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
${note(206, 46, 8, Y, 'Bigger')}${note(203, 86, -7, '#ffb3c8', 'No,', 'smaller')}${note(30, 112, -8, '#9fd0ff', 'Try it', 'in blue')}${note(192, 122, 6, Y, 'Bigger', 'again')}
${t ? tag(98, 6, 4, '1 tiny change', 88, 24) : ''}`);
  };

  /* Meadowsuds: the honest bottle, and the one with a dolphin on it. */
  const suds = t => {
    const star = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
    const bottle = (x, c, cap) => `<g transform="translate(${x} 0)" stroke="${INK}" stroke-linejoin="round"><path d="M-7 14h14l3 14h-20z" fill="${cap}" stroke-width="3.8"/><path d="M-14 28h28v11h-28z" fill="${cap}" stroke-width="4"/><path d="M-13 39h26c2 10 20 12 20 28v60a9 9 0 0 1-9 9h-48a9 9 0 0 1-9-9V67c0-16 18-18 20-28z" fill="${c}" stroke-width="4.8"/></g>`;
    return svg(`${shadow()}
${bottle(48, W, B)}${bottle(134, '#3fa564', Y)}
<g stroke="${INK}" stroke-linejoin="round"><rect x="24" y="72" width="48" height="50" rx="3" fill="#f3e3c0" stroke-width="3.2"/><path d="M48 95c-8-1-11-6-11-12 5-1 9 0 11 4 2-4 6-5 11-4 0 6-3 11-11 12z" fill="#3fa564" stroke-width="2.8"/></g><text x="48" y="107" text-anchor="middle" font-size="10" font-weight="800" fill="${INK}">soap</text><text x="48" y="117" text-anchor="middle" font-size="7.5" font-weight="600" fill="${INK}" opacity=".75">(see back)</text>
<g stroke="${INK}" stroke-linejoin="round"><rect x="106" y="66" width="56" height="60" rx="3" fill="#cfe6ff" stroke-width="3.2"/><circle cx="151" cy="77" r="6" fill="${Y}" stroke-width="2.4"/><path d="M108 92l8-17 8 17z" fill="#3fa564" stroke-width="2.4"/><path d="M127 86l-3-10c7 1 12 4 14 9z" fill="#8fa3bd" stroke-width="2.8"/><path d="M113 103c4-13 14-20 26-19 8 1 13 5 15 11l6 4-7 2c-3 3-7 3-11 1-7-5-16-4-23 2l1 7-7-4-6 3 1-6-2-5z" fill="#8fa3bd" stroke-width="3"/><path d="M107.6 110c7-5 11 4 18 0s11 4 18 0 11 4 16.8 0v14.4h-52.8z" fill="${B}" stroke-width="2.4"/></g><path d="M147 93h.1" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><text x="134" y="122" text-anchor="middle" font-size="9.5" font-weight="900" fill="${W}" textLength="46" lengthAdjust="spacingAndGlyphs">100% ECO</text>
<g stroke="${INK}" stroke-linejoin="round"><path d="M178 112h50a5 5 0 0 1 5 5v13a6 6 0 0 1-6 6h-48a6 6 0 0 1-6-6v-13a5 5 0 0 1 5-5z" fill="${Y}" stroke-width="4.4"/><path d="M178 112h50a5 5 0 0 1 5 5v3h-60v-3a5 5 0 0 1 5-5z" fill="#3fa564" stroke-width="3.4"/></g><path d="M186 129h.1M198 127h.1M210 130h.1M222 128h.1" stroke="${INK}" stroke-width="3.6" stroke-linecap="round" opacity=".45"/>
<g fill="${W}" stroke="${INK}" stroke-width="3.2"><path d="M182 113c-6-3-3-12 4-11 1-8 13-9 16-2 5-4 13 0 12 6 6 0 6 7 1 8z"/><circle cx="222" cy="92" r="6.5"/><circle cx="208" cy="80" r="4"/><circle cx="90" cy="46" r="6"/><circle cx="84" cy="28" r="3.6"/><circle cx="13" cy="46" r="6.5"/><circle cx="22" cy="26" r="4"/></g>
${star(180, 74, 9)}${star(91, 92, 8)}
${t ? tag(150, 24, 6, 'Says who?', 141, 33) : ''}`);
  };

  /* The Neon Heron: the club's front, a rope for the queue, and no queue. */
  const heron = t => {
    const bird = 'M69 84C52 70 86 58 78 41 75 33 63 34 63 42M63 40 38 46l25 3M76 34c7-1 12 2 17 8M69 84c14-12 40-6 54 10-16 7-44 9-54-1-4-4-3-7 0-9zM86 97v30M99 97v14l-10 16M84 84c9 0 20 3 27 9';
    let mirror = '';
    for (let i = 0; i < 3; i++) mirror += `<path d="M${191 + (i === 1 ? -1 : 2)} ${34 + i * 10}h${i === 1 ? 32 : 26}" stroke-width="1.8"/>`;
    return svg(`${shadow()}
<path d="M206 2v20" stroke="${INK}" stroke-width="3.4"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M16 136V30h158v106z" fill="#2b2f5a" stroke-width="4.8"/><path d="M10 20h170v13H10z" fill="#454b86" stroke-width="4.4"/><path d="M118 136V80h46v56z" fill="${R}" stroke-width="4.4"/><path d="M141 80v56" stroke-width="3.4"/><path d="M124 88h11v18h-11zM147 88h11v18h-11z" fill="${Y}" stroke-width="2.6"/><path d="M135 114v8M147 114v8" stroke="${Y}" stroke-width="3.4" stroke-linecap="round"/><path d="M110 70h62l6 12h-74z" fill="${Y}" stroke-width="3.8"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-12 2)"><path d="${bird}" stroke="#ff5fa2" stroke-width="13" opacity=".28"/><path d="${bird}" stroke="${INK}" stroke-width="7.4"/><path d="${bird}" stroke="#ff7fb6" stroke-width="4"/><circle cx="71" cy="39" r="1.8" fill="${W}"/></g>
<g font-weight="900" text-anchor="middle" font-size="20" letter-spacing="1.5"><text x="129" y="60" fill="none" stroke="#5fd0ff" stroke-width="3" opacity=".35">HERON</text><text x="129" y="60" fill="#bfeaff">HERON</text></g>
<g stroke="${INK}"><circle cx="206" cy="44" r="21" fill="#c3cbd5" stroke-width="4.4"/><path d="M186 38h40M186 50h40M206 23c-11 12-11 30 0 42M206 23c11 12 11 30 0 42M206 23v42" fill="none" stroke-width="2"/></g><path d="M196 39h8v9h-8zM208 51h8v8h-6z" fill="${W}"/><path d="M190 28l-6-6M222 28l7-7M187 60l-6 5" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M192 104c8 17 26 17 34 0" fill="none" stroke-width="9" stroke-linecap="round"/><path d="M192 104c8 17 26 17 34 0" fill="none" stroke="${R}" stroke-width="3.6" stroke-linecap="round"/><path d="M189 100h6v34h-6zM223 100h6v34h-6z" fill="${Y}" stroke-width="3.2"/><path d="M184 132h16v5h-16zM218 132h16v5h-16z" fill="${Y}" stroke-width="3"/><circle cx="192" cy="97" r="4.5" fill="${Y}" stroke-width="3"/><circle cx="226" cy="97" r="4.5" fill="${Y}" stroke-width="3"/></g>
${t ? tag(66, 2, 2, 'Room for 700', 48, 21) : ''}`);
  };

  /* Hedgepip: the original hedgehog lemon squeezer, and a cheap grey copy looking up at it. */
  const hedgehog = t => {
    const spikes = (n, cx, cy, r, len, a0, a1) => {
      let d = '';
      for (let i = 0; i < n; i++) {
        const a = a0 + (a1 - a0) * i / (n - 1), w = .13;
        d += `M${(cx + r * Math.cos(a - w)).toFixed(1)} ${(cy + r * Math.sin(a - w)).toFixed(1)}L${(cx + (r + len) * Math.cos(a)).toFixed(1)} ${(cy + (r + len) * Math.sin(a)).toFixed(1)} ${(cx + r * Math.cos(a + w)).toFixed(1)} ${(cy + r * Math.sin(a + w)).toFixed(1)}z`;
      }
      return d;
    };
    return svg(`${shadow()}
<g stroke="${INK}" stroke-linejoin="round"><path d="M18 116h140c0 14-12 20-28 20H46c-16 0-28-6-28-20z" fill="${W}" stroke-width="4.8"/><path d="M28 122h118" stroke="${Y}" stroke-width="7"/></g>
<g stroke="${INK}" stroke-linejoin="round" fill="${B}"><path d="${spikes(9, 98, 104, 38, 16, -2.75, -.12)}" stroke-width="3.6"/><path d="M58 116c-2-30 14-52 42-52s44 22 42 52z" stroke-width="4.8"/></g>
<path d="M80 84l5 8M98 76v10M116 84l-5 8M88 100l3 7M108 100l-3 7M126 100l-5 6" stroke="${W}" stroke-width="3.8" stroke-linecap="round" opacity=".85"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M68 92c-10 2-22 8-40 20 14 6 30 6 42 4 6-8 4-18-2-24z" fill="#f3e3c0" stroke-width="4.4"/><circle cx="27" cy="111" r="5" fill="${INK}" stroke-width="2"/><path d="M46 112c4 3 8 3 11 0" fill="none" stroke-width="2.8" stroke-linecap="round"/><circle cx="72" cy="88" r="7" fill="#f3e3c0" stroke-width="3.6"/></g><circle cx="52" cy="103" r="3.2" fill="${INK}"/>
<g transform="rotate(14 108 38)"><path d="M70 46c0-24 16-36 38-36s38 12 38 36z" fill="${Y}" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/><path d="M104 11l4-7 5 7" fill="${Y}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/><ellipse cx="108" cy="46" rx="38" ry="8" fill="${W}" stroke="${INK}" stroke-width="4.4"/><ellipse cx="108" cy="46.5" rx="30" ry="4.5" fill="#ffe98a"/></g>
<g fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"><path d="M64 60c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9zM152 74c3 5 4 7 4 9a4 4 0 0 1-8 0c0-2 1-4 4-9z"/></g>
<g stroke="${INK}" stroke-linejoin="round"><path d="${spikes(7, 206, 122, 19, 9, -2.7, -.1)}" fill="#b9c2cd" stroke-width="3"/><path d="M186 134c-2-18 6-30 21-30s23 12 21 30z" fill="#b9c2cd" stroke-width="4"/><path d="M192 118c-7 1-13 5-20 11 7 5 15 6 23 5 3-5 1-12-3-16z" fill="#dfe4ea" stroke-width="3.6"/><circle cx="172" cy="128" r="3.2" fill="${INK}" stroke-width="1.5"/><path d="M181 131c2-2 5-2 7 0" fill="none" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="184" cy="124" r="2" fill="${INK}"/>
<g transform="rotate(8 210 90)"><rect x="186" y="78" width="48" height="19" rx="4" fill="${R}" stroke="${INK}" stroke-width="3.4"/><text x="210" y="92" text-anchor="middle" font-size="13" font-weight="900" fill="${W}">£4.99</text></g>
${t ? tag(157, 28, 6, 'Original', 141, 82) : ''}`);
  };

  /* Tarnside Buses: a country bus with nobody to drive it, and a sheep that has given up waiting. */
  const bus = t => {
    const wh = x => `<circle cx="${x}" cy="121" r="15" fill="${INK}"/><circle cx="${x}" cy="121" r="6.5" fill="${W}"/>`;
    return svg(`${shadow(120, 112)}
<path d="M5 100V66l30-46 22 28 26-34 40 54 34-20 40 20 38 24v12z" fill="#7cc79a" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/><path d="M35 20 25 35l8 4 6-5 6 6 4-3zM83 14 71 30l7 5 6-5 6 5 7-3z" fill="${W}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M5 88h230v16H5z" fill="#9fd0ff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M5 103h230v28a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z" fill="#a9dfb9" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/><path d="M172 96h12M206 94h14" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
<g stroke="${INK}" stroke-linejoin="round"><path d="M14 118V56a9 9 0 0 1 9-9h122a9 9 0 0 1 9 8l4 32v31z" fill="${R}" stroke-width="4.8"/><path d="M14 89h144v10H14z" fill="#f3e3c0" stroke-width="3.4"/><path d="M22 55h22v25H22zM50 55h22v25H50zM78 55h22v25H78z" fill="#cfe6ff" stroke-width="3.4"/><path d="M106 55h18v60h-18z" fill="#cfe6ff" stroke-width="3.4"/><path d="M115 55v60" stroke-width="2.6"/><path d="M131 61h16l4 23h-20z" fill="#cfe6ff" stroke-width="3.4"/><path d="M98 36h56v14H98z" fill="${INK}" stroke-width="3.4"/></g><text x="126" y="47" text-anchor="middle" font-size="11.5" font-weight="900" fill="${Y}" letter-spacing="1.5">SORRY</text>
<circle cx="152" cy="107" r="4" fill="${Y}" stroke="${INK}" stroke-width="2.6"/>${wh(42)}${wh(134)}
<path d="M197 58v78" stroke="${INK}" stroke-width="7"/><path d="M197 60v74" stroke="#c3cbd5" stroke-width="2.6"/><g stroke="${INK}" stroke-linejoin="round"><circle cx="197" cy="54" r="17" fill="${W}" stroke-width="4.4"/><path d="M180 49h34v11h-34z" fill="${B}" stroke-width="3"/></g><text x="197" y="58" text-anchor="middle" font-size="9.5" font-weight="900" fill="${W}">BUS</text>
<g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"><path d="M203 122v13M210 124v11M219 124v11M226 122v13" stroke-width="4.6"/><path d="M198 117c-6-4-3-12 4-12 1-8 12-10 16-4 5-5 14-1 13 6 6 3 5 12-1 13-3 6-11 6-14 2-5 4-14 2-18-5z" fill="${W}" stroke-width="4"/><path d="M187 103c-6 2-8 8-6 14 2 5 9 6 13 2 4-5 3-13-1-16z" fill="${INK}" stroke-width="3"/><path d="M195 105l7 1-5 5z" fill="${INK}" stroke-width="2.4"/></g><circle cx="187" cy="110" r="2.4" fill="${W}"/>
<path d="M12 8l-5 12M60 8l-5 12M110 12l-5 12M225 44l-5 12M170 62l-5 12M230 72l-5 12" stroke="${B}" stroke-width="3.6" stroke-linecap="round" opacity=".75"/>
${t ? tag(129, 7, 5, '8.15, or not', 118, 37) : ''}`);
  };

  /* Drawstring Hoodies (the tutorial): a leavers' hoodie, and a pile of folded ones waiting to be printed. */
  const hoodie = t => {
    const fold = (y, c) => `<rect x="166" y="${y}" width="58" height="17" rx="7" fill="${c}" stroke="${INK}" stroke-width="3.5"/><path d="M180 ${y + 8.5}h30" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" opacity=".45"/>`;
    return svg(`${shadow(122, 104)}
<path d="M72 46 34 98l19 15 19-24v44h72V89l19 24 19-15-38-52z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M41 89 60 104M175 89 156 104M72 122h72" stroke="${INK}" stroke-width="3"/>
<path d="M78 50C68 8 148 8 138 50c-8 14-52 14-60 0z" fill="${B}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
<path d="M90 47c-4-24 40-24 36 0-6 9-30 9-36 0z" fill="${INK}"/>
<path d="M98 56v17M118 56v17" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/><path d="M98 56v17M118 56v17" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
<text x="108" y="93" text-anchor="middle" font-size="14" font-weight="800" fill="${Y}" style="stroke:none">LEAVERS</text>
<path d="M90 101h36l7 17H83z" fill="${W}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
${fold(116, W)}${fold(99, Y)}${fold(82, R)}
${t ? tag(160, 28, 8, '£20 each', 137, 40) : ''}`);
  };

  return { bike, van, game, bread, coffee, beer, sauce, pizza, pool, socks, fryer, pop, cards, hotel, wrench, coach, girder, crate, phone, bricks, tent, pens, yoghurt, boot, caravan, flapjack, carwash, gift, salon, printer, takeaway, nursery, coldstore, robot, football, florist, musicshop, cafe, garden, crisps, charity, furniture,
    signs, doughnut, dress, window, shortbread, grill, vets,
    pub, fabric, catbox, tiles, translate, pottery, estate,
    custard, cinema, mattress, courier, lorry, camper, tearoom,
    noodles, dino, studio, suds, heron, hedgehog, bus,
    hoodie };
})();
if (typeof module !== 'undefined') module.exports = ART;
