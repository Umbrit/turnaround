// Plays one Jargon: some typing, two wrong guesses, then the right answer.
module.exports = async (p, snap) => {
  const ans = await p.evaluate(() => JGMOD.ENGINE.puzzle(Shell.sel).e.term);
  for (const c of 'profit') await p.keyboard.press(c);
  await snap('jargon-typing');
  await p.keyboard.press('Escape');
  await p.keyboard.type('revenue'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  await p.keyboard.type('cash flow'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  await snap('jargon-2miss');
  await p.keyboard.type(ans.toLowerCase()); await p.keyboard.press('Enter'); await p.waitForTimeout(1300);
  await snap('jargon-won');
};
