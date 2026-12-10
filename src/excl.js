/* Turnaround: the exclusive slot on the Today screen. One special game is featured for a whole period (a month, or a
   week) and then the next game in the rotation takes over. The cadence is this one setting: 'month' or 'week'.
   Period 0 is the one that holds launch day (December 2026, or its first week), and the rotation then repeats. */
const EXCL = (() => {
  const EVERY = 'month'; /* 'month' or 'week' */
  const ROTATION = ['mix', 'rank', 'staff', 'path'];
  const LAUNCH = [2026, 11, 7];
  const DAY = 864e5;
  const noun = () => (EVERY === 'week' ? 'Weekly' : 'Monthly');
  const dim = (y, m) => new Date(y, m + 1, 0).getDate();
  /* the period holding day i (days are counted from launch day): its number, first and last day, and the game */
  function period(i) {
    const d = new Date(LAUNCH[0], LAUNCH[1], LAUNCH[2] + i);
    let n, from, to;
    if (EVERY === 'week') { n = Math.floor(i / 7); from = n * 7; to = from + 6; }
    else {
      n = (d.getFullYear() - LAUNCH[0]) * 12 + (d.getMonth() - LAUNCH[1]);
      from = i - (d.getDate() - 1); to = i + (dim(d.getFullYear(), d.getMonth()) - d.getDate());
    }
    const k = ((n % ROTATION.length) + ROTATION.length) % ROTATION.length;
    return { n, from, to, id: ROTATION[k], next: ROTATION[(k + 1) % ROTATION.length], left: to - i + 1, length: to - from + 1 };
  }
  const dateOf = i => new Date(LAUNCH[0], LAUNCH[1], LAUNCH[2] + i);
  return { EVERY, ROTATION, noun, period, dateOf, DAY };
})();
if (typeof module !== 'undefined') module.exports = EXCL;
