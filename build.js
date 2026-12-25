// Build Turnaround into one self-contained page: dist/index.html.
// Each game's CSS is scoped to its own view (.v-case, .v-jargon, ...), and each game's content
// is wrapped in its own namespace (CASEMOD, JGMOD, ...) so the two engines called ENGINE never meet.
const fs = require('fs');
const path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const has = f => fs.existsSync(path.join(__dirname, 'src', f));
/* a content file without its Node export line */
const lib = f => R(f).replace(/\nif \(typeof module[^\n]*\n?\s*$/, '\n').trim();

/* ---------- CSS ---------- */
/* light-dark() tokens become a light :root, a dark media query and data-theme overrides, for older browsers */
function darkTokens(css) {
  return css.replace(/:root\{([^}]*)\}/, (m, body) => {
    const light = [], dark = [];
    for (const decl of body.split(';')) {
      const mm = decl.match(/^\s*(--[\w-]+)\s*:\s*light-dark\(\s*([^,]+?)\s*,\s*([^)]+?)\s*\)\s*$/);
      if (mm) { light.push(mm[1] + ':' + mm[2]); dark.push(mm[1] + ':' + mm[3]); }
      else if (decl.trim()) light.push(decl.trim());
    }
    /* the viewer can force a theme with data-theme on the root; otherwise the device decides */
    const D = dark.join(';');
    return `:root{${light.join(';')}}\n:root[data-theme=light]{color-scheme:light}\n:root[data-theme=dark]{color-scheme:dark;${D}}\n@media(prefers-color-scheme:dark){:root:not([data-theme=light]){${D}}}`;
  });
}
const splitSel = sel => { const out = []; let d = 0, cur = ''; for (const c of sel) { if (c === '(' || c === '[') d++; if (c === ')' || c === ']') d--; if (c === ',' && !d) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map(s => s.trim()).filter(Boolean); };
function scopeSel(s, pre) {
  if (s.includes(':scope')) return s.replace(/:scope/g, pre);
  const m = s.match(/^(html|body|:root)([^\s>+~]*)\s+(.+)$/);
  if (m) return `${m[1]}${m[2]} ${pre} ${m[3]}`;
  if (/^(html|body|:root)([^\s>+~]*)$/.test(s)) return s;
  return `${pre} ${s}`;
}
/* prefix every selector with the view's class, down through @media; keyframes pass through.
   Everything after a comment starting "@unscoped" is left as it is. */
function scopeCSS(css, pre) {
  let tail = '';
  const k = css.indexOf('/* @unscoped');
  if (k >= 0) { tail = css.slice(k); css = css.slice(0, k); }
  const strip = t => t.replace(/\/\*[\s\S]*?\*\//g, '');
  function walk(src) {
    let out = '', i = 0;
    while (i < src.length) {
      const open = src.indexOf('{', i);
      if (open < 0) { out += src.slice(i).trim(); break; }
      const head = src.slice(i, open).trim();
      let depth = 1, j = open + 1;
      while (j < src.length && depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
      const body = src.slice(open + 1, j - 1);
      if (/^@(media|supports|container|layer)/.test(head)) out += `${head}{${walk(body)}}\n`;
      else if (head.startsWith('@')) out += `${head}{${body}}\n`;
      else out += `${splitSel(head).map(s => scopeSel(s, pre)).join(',')}{${body.trim()}}\n`;
      i = j;
    }
    return out;
  }
  return walk(strip(css)) + strip(tail).trim();
}
const VIEWS = [['case', 'case.css'], ['jargon', 'jargon.css'], ['shock', 'shock.css'], ['brk', 'brk.css'], ['gap', 'gap.css'],
  ['mix', 'mix.css'], ['rank', 'rank.css'], ['staff', 'staff.css'], ['path', 'path.css'], ['tut', 'tutorial.css'], ['rematch', 'rematch.css']];
/* Rematch asks old questions on the same cards, so these games' styles reach its view too */
const SHARED = ['shock', 'brk', 'gap', 'mix', 'rank', 'staff', 'path'];
const scope = id => (SHARED.includes(id) ? `:is(.v-${id},.v-rematch)` : '.v-' + id);
const css = [
  darkTokens(R('css/base.css')),
  R('css/hub.css'),
  has('css/extras.css') ? R('css/extras.css') : '',
  has('css/badges.css') ? R('css/badges.css') : '',
  has('css/friends.css') ? R('css/friends.css') : '',
  ...VIEWS.filter(([, f]) => has('css/' + f)).map(([id, f]) => `/* ${id} */\n` + scopeCSS(R('css/' + f), scope(id)))
].join('\n');

/* ---------- JS ---------- */
const mod = (name, files, names) => `const ${name} = (() => {\n${files.map(lib).join('\n')}\nreturn { ${names.join(', ')} };\n})();`;
/* the free Pitch judge (worker/); empty until it is set up, and then Pitch stays hidden */
const PITCH_URL = String(process.env.TURNAROUND_PITCH_URL || (JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8')).turnaround || {}).pitchUrl || '');
const js = [
  mod('CASEMOD', ['case/engine.js', 'case/cases.js', 'case/cases2.js', 'case/cases3.js', 'case/cases4.js', 'case/cases5.js', 'case/cases6.js', 'case/words.js', 'case/words2.js', 'case/words3.js', 'case/words4.js', 'case/words5.js', 'case/words6.js', 'case/art.js'], ['ENGINE', 'CASES', 'CASES2', 'CASES3', 'CASES4', 'CASES5', 'CASES6', 'WORDS', 'WORDS2', 'WORDS3', 'WORDS4', 'WORDS5', 'WORDS6', 'ART']),
  mod('JGMOD', ['jargon/words.js', 'jargon/engine.js'], ['ENGINE', 'GLOSSARY', 'DAILY']),
  ...['order.js', 'excl.js', 'shock/data.js', 'brk/data.js', 'gap/calc.js', 'gap/data.js', 'mix/data.js', 'rank/data.js', 'staff/data.js', 'path/data.js', 'tutorial/case.js'].filter(has).map(lib),
  `const PITCH_URL = ${JSON.stringify(PITCH_URL)};`,
  R('core.js'),
  has('friends.js') ? R('friends.js') : '',
  R('hub.js'),
  has('badges.js') ? R('badges.js') : '',
  has('extras.js') ? R('extras.js') : '',
  R('case/game.js'),
  R('tutorial/game.js'),
  ...['jargon/game.js', 'shock/game.js', 'brk/game.js', 'gap/game.js', 'mix/game.js', 'rank/game.js', 'staff/game.js', 'path/game.js', 'rematch/ask.js', 'rematch/game.js'].filter(has).map(R),
  `/* games not built yet show a placeholder */
const Stub = (id, name, icon) => ({ id, name, icon: U.ic(icon, 22), status: () => ({ state: 'new', done: false, line: 'Coming soon', say: 'coming soon' }),
  mount(el) { Shell.head({ title: name }); el.innerHTML = '<div class="cs" style="padding:24px"><h1 tabindex="-1">' + name + '</h1><p>Coming soon.</p></div>'; }, unmount() {} });
Shell.boot({
  case: CaseGame,
  tut: Tutorial,
  jargon: typeof JargonGame !== 'undefined' ? JargonGame : Stub('jargon', 'Jargon', 'note'),
  shock: typeof ShockGame !== 'undefined' ? ShockGame : Stub('shock', 'Shockwave', 'bolt'),
  brk: typeof BreakGame !== 'undefined' ? BreakGame : Stub('brk', 'Breakpoint', 'cross'),
  gap: typeof GapGame !== 'undefined' ? GapGame : Stub('gap', 'Cash Gap', 'grid'),
  /* the four More games; any not built yet are simply left out */
  ...(typeof MixGame !== 'undefined' ? { mix: MixGame } : {}),
  ...(typeof RankGame !== 'undefined' ? { rank: RankGame } : {}),
  ...(typeof StaffGame !== 'undefined' ? { staff: StaffGame } : {}),
  ...(typeof PathGame !== 'undefined' ? { path: PathGame } : {}),
  /* the weekly round of questions the player got wrong */
  ...(typeof Rematch !== 'undefined' ? { rematch: Rematch } : {})
});`
].filter(Boolean).join('\n\n');

let html = R('index.template.html');
html = html.replace('/*__CSS__*/', () => css).replace('/*__JS__*/', () => js);
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
if (require.main === module) console.log('built dist/index.html', (html.length / 1024).toFixed(1) + ' KB');
module.exports = { scopeCSS, darkTokens };
