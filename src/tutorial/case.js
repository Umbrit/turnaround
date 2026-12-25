/* Turnaround: the tutorial's one small case, and what the guide says while you play it. Drawstring Hoodies and its
   people are made up. K is the numbers (see case/engine.js), W the words for the case screens (see case/words.js) and
   SAY the guide's lines. It is not part of the calendar: src/tutorial/game.js plays it and nothing about it is saved. */
const TUT = (() => {
  /* Bank loan: 40,000 over 3 years at 9%, lands in month 3, repaid monthly from month 4. */
  const LOAN = (() => {
    const amount = 40000, rate = 0.09 / 12, n = 36;
    const pay = Math.round(amount * rate / (1 - Math.pow(1 + rate, -n)));
    let bal = amount, interest = 0;
    for (let m = 4; m <= 6; m++) { const i = Math.round(bal * rate); interest += i; bal -= pay - i; }
    return { amount, pay, interest };
  })();

  /* The order: 6,000 hoodies at £20 is £120,000. Plain hoodies cost about £8.30 each and printing £5, £80,000 in all. */
  const K = {
    id: 'tut', start: 25000, limit: -30000, headroom: 30000, pool: 40000, maxPicks: 1, best: ['deposit'], calc: { LOAN },
    diag: [{ id: 'costs', pts: 0 }, { id: 'timing', pts: 20 }, { id: 'demand', pts: 0 }],
    moves: [
      { id: 'loan', lost: LOAN.interest },
      { id: 'later', people: 4 },
      { id: 'deposit' },
      { id: 'cancel', lost: 40000, people: 8 }
    ],
    cb: [{ month: 2 }],
    labels: {
      trade: 'Normal trading', blanks: 'Order: plain hoodies', blanksLate: 'Order: plain hoodies, paid late', print: 'Order: printing',
      schools: 'The schools pay', half1: 'The schools pay half up front', half2: 'The schools pay the other half',
      repair: 'Printer repair and outside help', loanin: 'Bank loan arrives', repay: 'Loan repayments'
    },
    cash({ has, cb, add, each }) {
      each('trade', 5000);
      if (!has('cancel')) {
        if (has('later')) add(2, 'blanksLate', -50000); else add(1, 'blanks', -50000);
        add(2, 'print', -30000);
        if (has('deposit')) { add(1, 'half1', 60000); add(3, 'half2', 60000); } else add(3, 'schools', 120000);
      }
      if (cb(1)) add(2, 'repair', -9000);
      if (has('loan')) { add(3, 'loanin', LOAN.amount); each('repay', -LOAN.pay, 4, 6); }
    }
  };

  const W = ({ gbp }) => ({
    day: 'Any day', level: 'Tutorial', pips: 0, mins: 2,
    company: 'Drawstring Hoodies', name: 'Drawstring', art: 'hoodie', chart: { lo: -60000, hi: 100000 },
    pills: ['Hoodie printer', '12 staff', 'Trading 6 years'],
    hook: 'It has just won its biggest order ever, and it could sink the business.',
    lede: 'Drawstring prints hoodies for school leavers. It has just won its biggest order ever: 6,000 hoodies for a group of 40 schools.',
    feature: { h: 'The big order', p: 'Each hoodie sells for £20 and costs about £13 to make. That’s £40,000 profit on the whole order.',
      rows: [['Month 1', 'Buy the plain hoodies', '−£50,000'], ['Month 2', 'Print them', '−£30,000'], ['Month 3', 'The schools pay', '+£120,000', 'in']] },
    numbers: [['Cash in the bank', '£25,000'], ['{{overdraft|Overdraft}} limit', '£30,000'], ['Normal trading', '+£5,000 a month']],
    fcNote: 'Bank balance at the end of each month. The stripes are the {{overdraft|overdraft}} limit, £30,000 below zero.',
    notes: [['The big printer is making that noise again. I don’t think it’ll last the summer.', 'Kofi, print room']],
    rule: 'If the balance ends any month below −£30,000, the bank pulls the overdraft and Drawstring goes into {{administration|administration}}.',
    job: 'Keep Drawstring going for six months, and keep as much of its profit and goodwill as you can.',
    glance: [['Cash now', '£25,000'], ['Overdraft limit', '−£30,000'], ['Normal trading', '+£5,000 a month'], ['Order bills, months 1 and 2', '£50k, £30k'], ['The schools pay, month 3', '£120,000'], ['The big printer', 'On its last legs']],
    diag: {
      costs: ['Each hoodie costs too much to make, so it loses money', 'High costs', 'bad', 'Not this', 'Each hoodie costs about £13 to make and sells for £20, so every one makes money.'],
      timing: ['The bills arrive before the schools pay', 'Cash flow timing', 'good', 'Spot on', 'The bills land in months 1 and 2, and the schools don’t pay until month 3.'],
      demand: ['Not enough schools want its hoodies', 'Falling demand', 'bad', 'Not this', 'It has just won its biggest order ever, so demand isn’t the problem.']
    },
    judge: { timing: 'You named the real problem: cash flow timing.', costs: 'The real problem was cash flow timing, not costs.', demand: 'The real problem was cash flow timing, not demand.' },
    moves: {
      loan: { t: 'Take out a bank loan', short: 'Bank loan', d: `£40,000 over three years at 9% interest. Approval takes eight weeks, so the money lands in month 3. Repayments of ${gbp(LOAN.pay)} a month start in month 4.`, w: 'Month 3', term: ['loan', 'How do loans work?'] },
      later: { t: 'Pay for the plain hoodies later', short: 'Pay later', d: 'The supplier agrees to wait one month for its £50,000. You pay in month 2, along with the printing.', w: 'Month 2', term: ['credit', 'What’s trade credit?'], who: 'the hoodie supplier' },
      deposit: { t: 'Ask the schools for half up front', short: 'Half up front', d: 'The schools pay £60,000 now and the other £60,000 in month 3. A deposit is normal when things are made to order.', w: 'Now' },
      cancel: { t: 'Cancel the big order', short: 'Cancel the order', d: 'No £80,000 of bills, but no £120,000 either. The schools will have to find another printer.', w: 'Now', who: 'the schools' }
    },
    clash: {},
    cb: [{
      text: 'The big printer has broken down, just as Kofi feared. The repair, and paying another firm to print for a week, costs £9,000.',
      status: 'Month 2: the big printer breaks', past: 'The big printer broke down in month 2 and cost £9,000.',
      line(h, past) {
        if (h('deposit')) return past ? 'Half the schools’ money was already in the bank, so it could pay.' : 'Half the schools’ money is already in the bank, so you can pay it.';
        if (h('cancel')) return past ? 'With no big bills to pay, it could cover it.' : 'With no big bills to pay, you can cover it.';
        if (h('loan')) return past ? 'The loan was still a month away.' : 'And the loan is still a month away.';
        return past ? 'The hoodie bill and the printing bill were due that month too.' : 'And the hoodie bill and the printing bill are due this month too.';
      }
    }],
    marks({ ph, seen, has }) {
      const pay = has('cancel') ? [] : [{ at: 3, label: has('deposit') ? 'The other half' : 'Schools pay' }];
      return seen && ph !== 'fc' && ph !== 'mini' ? [{ at: 2, label: 'Printer breaks' }, ...pay] : pay;
    },
    everyone: 'staff, schools and suppliers', pool: 'the order’s £40,000 profit', poolShort: 'the order’s profit',
    words: ['overdraft', 'administration', 'credit', 'loan']
  });

  /* What the guide says. A line is one or two short sentences: the bubble has room for about 110 characters on a small phone. */
  const SAY = {
    brief: [
      'Hello! This company is about to run out of cash. You’ve got six months to turn it around.',
      'This is its bank balance if you do nothing. If a month ends below the stripes, it goes under.',
      'Here’s what causes that dip. Look at the month each payment lands in.',
      'Always read the notes. They warn you about what could go wrong.'
    ],
    diag: {
      ask: 'So what makes the line dip? Pick the real problem.',
      costs: 'Not this one. A hoodie costs about £13 to make and sells for £20, so each one makes money. Try again.',
      demand: 'Not this one. It has just won its biggest order ever. Look at the months again, and have another go.',
      timing: 'Spot on! The bills land in months 1 and 2, but the schools don’t pay until month 3.'
    },
    moves: {
      ask: 'Now fix it. Get some money in before the bills are due.',
      tap: 'Now fix it. Get some money in before the bills are due. Tap ? to read more about a move.',
      loan: 'Good idea, but too slow. The loan lands in month 3, and the cash runs out in month 2.',
      later: 'That only moves the bill. Both bills would land in month 2, before the schools pay.',
      deposit: 'Nice. £60,000 lands in month 1, just as the bills start.',
      cancel: 'Safe, but it throws away £40,000 of profit. Can you do better?'
    },
    stake: 'Now stake part of your Fund on your plan. Score over 50 and it grows. Go under and it’s gone. This go is just practice.',
    sim: { go: 'Here goes! Keep the line above the stripes.', ok: 'It made it through! Now see how you scored.', bad: 'It ran out of cash. Don’t worry, you can try another move.' },
    end: {
      best: 'Perfect! Right problem, right fix, and room for a surprise.',
      cancel: 'It survived, but you gave up £40,000 of profit and let the schools down.',
      saved: 'Only your stake kept it alive, and a rescue scores 50 at most. A better move would do it alone.',
      bad: 'It lasted one month, and each month scores 5. Try a move that gets money in sooner.'
    }
  };
  return { K, W, SAY };
})();
if (typeof module !== 'undefined') module.exports = TUT;
