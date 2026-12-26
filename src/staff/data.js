/* Staffroom: three people at work say what's on their mind. For each, two questions: first, which idea is behind it
   (from one of the 18 kinds below: theories, leadership, pay, needs, job design, training, contracts, structure, hiring,
   managing people, leaving, flexible work, rights, communication, unions, staff figures, culture and change), then what
   should happen next. One go at each; every answer comes with its reason. 56 days, levels by weekday: Monday gentle,
   Saturday the hardest. The law and the figures are the UK's, as of December 2026. Everyone and every firm here is made
   up. New days always go at the end: a saved game keeps its day's place in this list. */
const STAFF = (() => {
/* the ideas of each kind, in the order they always show, so players learn where to look: theories by date,
   leadership styles from most to least control, pay from fixed to shared, needs up Maslow's ladder, hiring from first
   step to last, a dispute from talking to an outsider's ruling. An idea's name belongs to one kind only */
const KINDS = {
  theory: ['Which theory explains this?', [['Taylor', 'money motivates'], ['Mayo', 'teams and attention'], ['Maslow', 'a ladder of needs'], ['Herzberg', 'hygiene and motivators']]],
  style: ['Which leadership style is this?', [['Autocratic', 'the boss decides'], ['Paternalistic', 'the boss decides, caring for staff'], ['Democratic', 'the team has a say'], ['Laissez-faire', 'staff decide']]],
  pay: ['Which kind of pay or reward is this?', [['Salary', 'the same pay each month'], ['Piece rate', 'pay per item made'], ['Commission', 'a share of each sale'], ['Bonus', 'extra for hitting a target'], ['Profit sharing', 'a slice of the firm’s profit'], ['Fringe benefits', 'perks, like a gym pass']]],
  need: ['Which of Maslow’s needs is this about?', [['Physiological', 'food, warmth, rest'], ['Safety', 'security and a safe job'], ['Social', 'friends and belonging'], ['Esteem', 'respect and recognition'], ['Self-actualisation', 'reaching your potential']]],
  method: ['What is this way of working called?', [['Job rotation', 'moving between tasks'], ['Job enlargement', 'more tasks, same level'], ['Job enrichment', 'harder work, more responsibility'], ['Empowerment', 'the power to decide']]],
  train: ['Which kind of training is this?', [['Induction', 'getting new staff started'], ['On-the-job', 'learning while working'], ['Off-the-job', 'courses away from work'], ['Self-learning', 'studying on your own']]],
  contract: ['Which kind of contract is this?', [['Full-time', 'a full working week'], ['Part-time', 'fewer, regular hours'], ['Zero-hours', 'no set hours'], ['Temporary', 'for a fixed time'], ['Freelance', 'self-employed, paid per job']]],
  structure: ['Which idea is this about?', [['Span of control', 'how many report to one boss'], ['Chain of command', 'the line of authority'], ['Delayering', 'removing a layer of managers'], ['Delegation', 'passing work and authority down'], ['Centralised', 'decisions made at the top'], ['Decentralised', 'decisions made lower down']]],
  hire: ['Which part of hiring is this?', [['Job description', 'what the job involves'], ['Person spec', 'the skills and experience needed'], ['Job advert', 'telling people about the vacancy'], ['Shortlisting', 'choosing who to meet'], ['Interview', 'meeting and asking questions'], ['Reference', 'a past employer’s view']]],
  people: ['Which part of managing people is this?', [['Workforce planning', 'working out the staff you’ll need'], ['Probation', 'a trial period in a new job'], ['Mentoring', 'advice from an experienced person'], ['Appraisal', 'a review of how you’re doing']]],
  exit: ['How is this job ending?', [['Resignation', 'the worker chooses to go'], ['Redundancy', 'the job isn’t needed'], ['Dismissal', 'sacked for conduct or ability'], ['Retirement', 'stopping work for good']]],
  flex: ['Which way of working is this?', [['Flexitime', 'choosing when to start and finish'], ['Job share', 'two people split one job'], ['Shift work', 'teams cover different times'], ['Compressed hours', 'a full week in fewer days'], ['Annualised hours', 'hours set over a whole year'], ['Home working', 'working away from the office']]],
  rights: ['Which law or right is this about?', [['Minimum wage', 'the least an hour can pay'], ['Equal pay', 'the same pay for equal work'], ['Working time', 'limits on hours, and rest'], ['Health and safety', 'a safe place to work'], ['Discrimination', 'unfair treatment for who you are'], ['Unfair dismissal', 'sacked without a fair reason']]],
  comms: ['What’s the barrier to communication?', [['Jargon', 'words only experts know'], ['Overload', 'too many messages'], ['Wrong channel', 'sent the wrong way'], ['No feedback', 'no reply, no chance to ask'], ['Long chain', 'passed through too many people']]],
  voice: ['What is this called?', [['Trade union', 'speaks up for its members'], ['Works council', 'staff and managers meet to talk'], ['Overtime ban', 'no extra hours'], ['Work to rule', 'only what the contract says'], ['Strike', 'refusing to work'], ['Conciliation', 'an outsider helps them agree'], ['Arbitration', 'an outsider decides']]],
  perf: ['Which figure is this about?', [['Labour turnover', 'how many staff leave'], ['Retention rate', 'how many staff stay'], ['Absence rate', 'time lost to staff being off'], ['Productivity', 'output per worker']]],
  culture: ['Which kind of culture is this?', [['Power culture', 'a few at the centre decide'], ['Role culture', 'rules and job titles'], ['Task culture', 'teams form around a project'], ['Person culture', 'the experts come first']]],
  change: ['Why is this person against the change?', [['Self-interest', 'afraid of losing out'], ['Misunderstanding', 'has the wrong idea about it'], ['Different view', 'thinks it’s wrong for the firm'], ['Fear of change', 'finds anything new hard']]]
};
/* each person: what they say, the idea behind it (a) and why, then a second question as [ask, [best, two others], why].
   ask overrides the first question; opts picks the four ideas to show when a kind has more than four */
const DAYS = [
  /* ---------- week 1 ---------- */
  { lvl: 1, rounds: [
    { who: 'Priya', role: 'Packer at a warehouse', say: 'If I got paid for every box I packed, I’d pack twice as many.',
      kind: 'theory', a: 'Taylor', why: 'Taylor said workers are driven mainly by money, so pay linked to output gets more done.',
      then: ['What should her manager try?', ['Pay per box, with quality checks', 'A shift bonus if the team hits target', 'A bigger basic wage for everyone'], 'A piece rate links pay to her own output, and checks stop rushed work. A team bonus or flat rise doesn’t.'] },
    { who: 'Gail', role: 'Owner of a call centre', say: 'I make every decision here. Staff just do as they’re told.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader decides alone and gives orders, with little input from staff.',
      then: ['Her best staff keep leaving. What should she try?', ['Ask the team for ideas before deciding', 'Set tighter rules and closer checks', 'A thank-you bonus for staying'], 'A more democratic style makes skilled staff feel valued, so they stay. Stricter rules or a bonus give them no say.'] },
    { who: 'Ellie', role: 'New receptionist at a dental surgery', say: 'On day one they showed me round, went through the fire drill and introduced me to everyone.',
      kind: 'train', a: 'Induction', why: 'Induction training gets new staff started: the building, the rules, safety and the people.',
      then: ['Why is a good induction worth it?', ['New staff settle in, and stay longer', 'She learns every skill in week one', 'The surgery needs fewer receptionists'], 'Staff who feel welcome get up to speed and are less likely to leave early. Induction doesn’t replace later training.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Tom', role: 'Barista at a café chain', say: 'The pay’s fine. But in two years, nobody has ever said well done.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said pay is a hygiene factor: it stops people being unhappy, but praise and responsibility are what motivate.',
      then: ['What would motivate Tom most?', ['Praise, and more responsibility', 'A pay rise to match rival cafés', 'A better staff room and longer breaks'], 'Recognition and responsibility are Herzberg’s motivators. Pay and a better staff room only stop dissatisfaction.'] },
    { who: 'Mia', role: 'Sales rep for a solar panel firm', say: 'I’d stay late every night if I got a share of what I sell.',
      kind: 'pay', a: 'Commission', opts: ['Salary', 'Piece rate', 'Commission', 'Profit sharing'], ask: 'Which way of paying does she want?', why: 'Commission pays a share of each sale, so it rewards selling more.',
      then: ['How should it be set up?', ['Commission on top of a basic wage', 'Commission only, with a high rate', 'A fixed wage, plus a yearly bonus'], 'A basic wage gives her security, and commission a reason to sell. Commission only leaves her with nothing in a bad month.'] },
    { who: 'Kwame', role: 'Worker at a car factory', say: 'Every week I move to a different part of the line, so I never get bored.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff between tasks for variety. The tasks themselves are no harder.',
      then: ['What else does the factory gain?', ['Staff who can cover for each other', 'Less training for every new starter', 'Faster work on every single task'], 'When people can do several jobs, the line keeps running when someone is off. Rotation doesn’t cut training or speed up tasks.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Sam', role: 'New starter at a hotel, no fixed hours', say: 'I just need to know there’ll be shifts next month. Then I’ll worry about the rest.',
      kind: 'need', a: 'Safety', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs is Sam missing?', why: 'Safety needs are about security, like steady work and income. Sam can’t think about higher needs until that’s sorted.',
      then: ['What would help Sam most?', ['A contract with set hours', 'A path to supervisor within a year', 'A team lunch every month'], 'Set hours meet his need for security. Promotion and team socials meet higher needs, which come later.'] },
    { who: 'Lena', role: 'Worker at a biscuit factory', say: 'Since we started working in teams and managers actually listen, I like coming in.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found people work better when they belong to a team and someone takes an interest in them.',
      then: ['How can the factory keep this up?', ['Keep the teams, and meet them often', 'Reward the best individual each month', 'Rotate people between teams weekly'], 'It protects the social side Mayo found so powerful. Rewarding one person or shuffling teams could break it up.'] },
    { who: 'Ravi', role: 'Designer at a games studio', say: 'My manager leaves us to get on with it. I love the freedom.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader hands decisions to the team and steps back.',
      then: ['When does this style work best?', ['With skilled staff and clear goals', 'With a new team that’s still forming', 'When a deadline is only hours away'], 'Freedom suits experts who know the target. New teams and tight deadlines need clear direction.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Hannah', role: 'Sales assistant at a garden centre', say: 'The owner decides everything, but she always asks after our families and looks after us.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader makes the decisions, but with staff welfare in mind, like a parent.',
      then: ['Hannah has ideas to boost sales. What’s the snag?', ['Staff rarely get a real say', 'Nobody feels looked after', 'Staff compete against each other'], 'Staff feel cared for, but still get no say, so ideas from the shop floor can be missed.'] },
    { who: 'Dev', role: 'Delivery driver for a parcel firm', say: 'I get £1.20 for every parcel I drop off, so I go as fast as I can.',
      kind: 'pay', a: 'Piece rate', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A piece rate pays for each item done, so more parcels means more pay.',
      then: ['What problem might this cause?', ['Rushing, so parcels get damaged', 'Slower drops, to be extra careful', 'Drivers quitting to find fixed pay'], 'Paying per parcel rewards speed, not care. The firm needs checks so quality doesn’t slip.'] },
    { who: 'Zainab', role: 'Assistant at a bakery', say: 'I work 16 hours a week, the same days every week, so I can study too.',
      kind: 'contract', a: 'Part-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'Part-time staff work fewer hours than full-time, usually on a regular pattern.',
      then: ['Why might the bakery want part-time staff?', ['Extra hands for the busiest times', 'They never need any training', 'They can be paid less per hour'], 'Part-timers cover the lunchtime rush, so it isn’t paying for quiet hours. They still need training and the same hourly pay.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Josh', role: 'Call handler at an insurance firm', say: 'I answer the same five questions all day. I’m bored stiff.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said interesting work and a sense of achievement are motivators. Josh has neither.',
      then: ['What should his manager try?', ['Let him take the tricky cases too', 'A bonus for the most calls a day', 'A quieter desk by the window'], 'That’s job enrichment: more challenge and responsibility. A bonus per call just rushes the same dull calls.'] },
    { who: 'Mrs Okafor', role: 'Manager of a care home', say: 'Before we change the rota, let’s all vote on it.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader involves the team in decisions, here by a vote.',
      then: ['A resident falls ill at night. Should staff vote on what to do?', ['No: one person must decide, fast', 'Yes, but a quick show of hands', 'No: wait for the day manager at 9am'], 'In an emergency, a clear autocratic call is safest. Even a quick vote wastes time, and waiting is dangerous.'] },
    { who: 'Farid', role: 'Area manager for a chain of gyms', say: 'Fourteen gym managers report to me. I can’t get round them all.',
      kind: 'structure', a: 'Span of control', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'Span of control is how many people report to one manager. Farid’s is very wide.',
      then: ['What would help most?', ['Split the gyms into two areas', 'Let each gym set its own targets', 'Swap calls for a monthly report'], 'Two areas, each with a manager, narrow the span so every gym gets support. Own targets or reports don’t give him more time.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Bea', role: 'Nurse at a private clinic', say: 'I’ve run this ward for years, but the new consultant talks over me as if I’m a student.',
      kind: 'need', a: 'Esteem', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Esteem needs are about respect and status. Being talked over attacks both, even though Bea’s job is secure.',
      then: ['What should the clinic do?', ['Have the consultant ask for her view', 'Offer her a pay rise as a thank you', 'Invite her to the staff summer party'], 'Respect is the missing need, so it has to come from how she’s treated. Money or social events don’t fix that.'] },
    { who: 'Owen', role: 'Engineer at a water company', say: 'They cut the middle managers. Now I report straight to a director, and decisions are quicker.',
      kind: 'structure', a: 'Delayering', opts: ['Span of control', 'Chain of command', 'Delayering', 'Centralised'], ask: 'What has the company done?', why: 'Delayering removes a layer of management. The chain of command gets shorter, so decisions move faster.',
      then: ['What’s the risk for the director?', ['Too many people for him to manage', 'Orders take longer to reach staff', 'The firm pays more in wages'], 'With the middle layer gone, more people report to each director: a wider span, which can overload them. The chain gets shorter.'] },
    { who: 'Amara', role: 'Software tester at a bank', say: 'I plan my own week, choose my tools and fix problems without asking first.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the authority to decide how they do their work.',
      then: ['What does the bank need for this to work?', ['Train her well, and trust her calls', 'Check her decisions each morning', 'Give her the power but no training'], 'Empowerment only works if staff have the skills to decide well, and managers let those decisions stand.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Callum', role: 'Chef at a hotel restaurant', say: 'If the kitchen hits its food-waste target this month, we all get £100 extra.',
      kind: 'pay', a: 'Bonus', opts: ['Piece rate', 'Commission', 'Bonus', 'Profit sharing'], why: 'A bonus is extra pay, on top of wages, for hitting a target.',
      then: ['How could this backfire?', ['Smaller portions, to cut waste', 'Cooks wasting more on purpose', 'Cooks refusing to work as a team'], 'Targets often get hit the easiest way. Smaller portions cut waste but upset diners, so targets need thought.'] },
    { who: 'Freya', role: 'Trainee accountant at a law firm', say: 'The firm pays for my college course, one day a week away from the office.',
      kind: 'train', a: 'Off-the-job', why: 'Off-the-job training happens away from the workplace, like a college course.',
      then: ['Once she qualifies, what’s the firm’s biggest worry?', ['A rival tempts her away with more pay', 'She forgets what she learned', 'She wants less responsibility'], 'Training makes staff more valuable, to rivals too. Many firms ask staff to stay a set time or repay the fees.'] },
    { who: 'Kai', role: 'Picker at an online shop’s warehouse', say: 'Eight weeks of work over Christmas, then my contract ends.',
      kind: 'contract', a: 'Temporary', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'A temporary contract lasts a fixed time, which suits a busy season.',
      then: ['Why use temporary staff at Christmas?', ['Orders jump, then fall back', 'They never need any training', 'Permanent staff dislike the rush'], 'Demand is seasonal, so extra staff are only needed for the rush. They still need training, and the temp work isn’t about dislike.'] }
  ] },
  /* ---------- week 2 ---------- */
  { lvl: 1, rounds: [
    { who: 'Lucy', role: 'Cleaner at an office block', say: 'Our team has a laugh, we look out for each other, and the supervisor always stops for a chat.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found that belonging to a team, and managers taking an interest, makes people work better.',
      then: ['How can the firm keep this going?', ['Keep the team together, as it is', 'Rotate cleaners round the whole site', 'Pay a bonus for the cleanest floor'], 'Mayo showed that close, happy teams work harder. Rotating people breaks the bond, and a prize for one floor sets teams against each other.'] },
    { who: 'Marcus', role: 'Manager of a shoe shop', say: 'I get the same £2,600 every month, however busy the shop is.',
      kind: 'pay', a: 'Salary', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A salary is a fixed amount a year, paid in equal monthly parts.',
      then: ['Why might a firm choose salaries?', ['Steady pay, easy to budget for', 'It rewards the fastest workers', 'It pays more in busy months'], 'A salary gives staff security and makes wage costs easy to plan. It doesn’t reward extra effort, though.'] },
    { who: 'Aisha', role: 'Waiter at a pizza restaurant', say: 'I don’t have set hours. They text me when they need me, and some weeks it’s nothing.',
      kind: 'contract', a: 'Zero-hours', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'A zero-hours contract has no set hours: staff work when they’re asked.',
      then: ['What’s good about it for the restaurant?', ['Staff only when it’s busy', 'Staff who always say yes', 'Loyal staff who never leave'], 'The restaurant only pays for the hours it needs. But staff with no steady income may leave for a steadier job.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Ben', role: 'Labourer on a building site', say: 'The site’s unsafe. I don’t care about a bonus, I just want to go home in one piece.',
      kind: 'need', a: 'Safety', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Safety needs include a safe place to work. Until that’s met, a bonus means little.',
      then: ['What should the site manager do first?', ['Fix the safety problems first', 'Offer a bigger bonus for finishing early', 'Run a team-building day on site'], 'Maslow said lower needs come first. A bonus or a team day won’t help while people feel unsafe.'] },
    { who: 'Rosa', role: 'Manager of a sandwich bar', say: 'Staff used to just make sandwiches. Now they take orders, work the till and clean up too.',
      kind: 'method', a: 'Job enlargement', why: 'Job enlargement adds more tasks at the same level, for variety.',
      then: ['What’s the risk?', ['Staff see it as just more work', 'Staff get bored of one task', 'Staff lose the chance to specialise'], 'More tasks at the same level add variety, but with no more pay or say, staff may see it as more work for the same money.'] },
    { who: 'Jamal', role: 'Supervisor at a supermarket', say: 'The store manager asked me to sort out the staff rota, and gave me the final say on it.',
      kind: 'structure', a: 'Delegation', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'Delegation is passing a task, and the authority to do it, down to someone else.',
      then: ['How does this help the store manager?', ['More time for bigger decisions', 'He no longer has to supervise', 'Staff get a pay rise automatically'], 'Delegating frees the manager for bigger jobs, and gives Jamal a chance to grow. He still supervises.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Chloe', role: 'Accounts clerk at a builders’ merchant', say: 'Eight years of the same invoices. I want something that stretches me.',
      kind: 'need', a: 'Self-actualisation', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Self-actualisation is the top of Maslow’s ladder: growing and reaching your potential.',
      then: ['What would help most?', ['Train her to run the accounts', 'A pay rise, and the same job', 'More invoices, to keep her busy'], 'A bigger challenge with training lets Chloe grow. A pay rise or more of the same work won’t.'] },
    { who: 'Tariq', role: 'Manager at a printing firm', say: 'Before we buy the new press, I want to hear from everyone who’ll use it.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader involves staff in decisions and listens to their views.',
      then: ['Staff choose a press that’s over budget. What now?', ['Share the budget, decide together', 'Pick the cheaper press, and tell them', 'Buy their choice and find the money'], 'Democratic leaders share the facts so the team can decide well. Picking for them, even politely, undoes the trust.'] },
    { who: 'Nadia', role: 'Trainee hairdresser', say: 'I watch the senior stylist, then try it on real customers while she checks.',
      kind: 'train', a: 'On-the-job', why: 'On-the-job training happens at work: learning by doing, with someone experienced.',
      then: ['Why might the salon prefer this?', ['She earns while she learns the trade', 'Customers love being practised on', 'It needs no one to supervise her'], 'She earns money for the salon while learning. The risk is mistakes with real customers, so she needs close checks.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Isaac', role: 'Manager at a recycling plant', say: 'We tried brighter lights, then dimmer ones. Output rose both times. I think staff just felt noticed.',
      kind: 'theory', a: 'Mayo', why: 'Mayo’s Hawthorne studies found the same: output rose because workers felt someone cared, not because of the lights.',
      then: ['How can Isaac keep output up?', ['Keep showing a real interest', 'Brighten the lights even further', 'Move to pay per tonne sorted'], 'It was the attention that mattered. Brighter lights or pay per tonne would miss the point.'] },
    { who: 'Grace', role: 'Manager of a charity shop', say: 'I run the shop, but head office decides the prices, the layout and even the window.',
      kind: 'structure', a: 'Centralised', opts: ['Chain of command', 'Delegation', 'Centralised', 'Decentralised'], why: 'In a centralised firm, the big decisions are made at the top, by head office.',
      then: ['What does the charity gain?', ['Every shop looks the same', 'Each shop suits its own town', 'Shop managers feel trusted'], 'Central control keeps the brand the same everywhere. The cost: local managers can’t adapt to their own customers.'] },
    { who: 'Leo', role: 'Cook at a burger chain', say: 'Every year, the company shares part of its profit among all of us.',
      kind: 'pay', a: 'Profit sharing', opts: ['Salary', 'Commission', 'Bonus', 'Profit sharing'], why: 'Profit sharing gives staff a slice of the firm’s profit, so they gain when it does well.',
      then: ['Why might it not change how hard Leo works?', ['His effort barely moves the total', 'He gets it whatever his effort is', 'It rewards only the senior managers'], 'In a big firm, one cook hardly changes the total profit, so the link is weak. It does build loyalty.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Sophie', role: 'Usher at a cinema', say: 'I get a free gym pass, free films and a staff discount. The pay’s still low, though.',
      kind: 'pay', a: 'Fringe benefits', opts: ['Salary', 'Bonus', 'Profit sharing', 'Fringe benefits'], why: 'Fringe benefits are perks on top of pay, like free films, a gym pass or discounts.',
      then: ['Will the perks keep Sophie?', ['Not if her wages are too low', 'Yes: perks matter more than pay', 'Only if she gets even more perks'], 'Perks help, but pay that’s too low is a problem perks can’t fix. Herzberg would call it a hygiene factor.'] },
    { who: 'Ade', role: 'Team leader at a warehouse', say: 'The boss says do it her way, no questions. It’s quick, but nobody suggests anything any more.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader gives orders and expects them followed. It’s fast, but it shuts down ideas.',
      then: ['When is her style the right choice?', ['A forklift crash to sort now', 'Planning next year’s layout', 'Settling a rota dispute calmly'], 'In a crisis, fast, clear orders help. For planning, staff ideas lead to better decisions.'] },
    { who: 'Ruby', role: 'Assistant at a phone shop', say: 'I used to just serve on the till. Now I train new starters and run the Saturday shift.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives more challenging work and responsibility, not just more of the same.',
      then: ['How is this different from job enlargement?', ['Harder tasks, not just more tasks', 'It always comes with a pay rise', 'It means swapping jobs each week'], 'Enlargement adds tasks at the same level. Enrichment adds responsibility, which Herzberg said motivates.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Hugo', role: 'Mechanic at a car dealer', say: 'They doubled our bonus, but people still quit. It’s the shouting manager and the broken kit.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said poor hygiene factors, like a bad manager or broken kit, make people unhappy. Money can’t make up for them.',
      then: ['What should the dealer fix first?', ['The manager, and the kit', 'The bonus scheme, to make it bigger', 'The training courses on offer'], 'Poor hygiene factors must be fixed before anything can motivate. A bigger bonus or more courses won’t help.'] },
    { who: 'Mei', role: 'Head of design at a fashion brand', say: 'I set the season’s theme. After that, the designers choose the fabrics, colours and styles.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader sets the goal, then lets skilled staff make the decisions.',
      then: ['A new designer keeps missing deadlines. What should Mei do?', ['Give him clearer direction', 'Leave him to it, like the others', 'Pair him with a strict deputy'], 'Good leaders adapt. Freedom suits experienced staff, but a new starter may need more guidance at first.'] },
    { who: 'Ollie', role: 'Depot manager at a builders’ merchant', say: 'Each depot now sets its own prices to match local rivals. We don’t ask head office.',
      kind: 'structure', a: 'Decentralised', opts: ['Chain of command', 'Delegation', 'Centralised', 'Decentralised'], ask: 'How is the firm organised?', why: 'A decentralised firm passes decisions down to managers closer to their customers.',
      then: ['What’s the risk for the firm?', ['Prices vary between depots', 'Depots can’t respond to local needs', 'Fewer managers are needed'], 'Local decisions are quicker and suit local markets, but the firm loses some control and consistency.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Ivy', role: 'Worker at a chocolate factory', say: 'Each of us does one tiny task, over and over, the way the manager says is fastest.',
      kind: 'theory', a: 'Taylor', why: 'Taylor split work into small, simple tasks, each done the one best way, with pay linked to output.',
      then: ['What’s the downside?', ['Dull work leaves staff unhappy', 'Pay becomes too high to afford', 'Staff demand to run the factory'], 'It can raise output, but dull, repeated work with no say can leave staff bored and unhappy.'] },
    { who: 'Elijah', role: 'Sales assistant at a bike shop', say: 'I learn about new bikes from videos and guides on my phone, whenever it suits me.',
      kind: 'train', a: 'Self-learning', why: 'Self-learning means staff study on their own, using guides, videos or online courses.',
      then: ['What’s the catch?', ['Some staff won’t keep it up alone', 'It’s the dearest kind of training', 'It can only teach basic facts'], 'It’s cheap and flexible, but it relies on staff staying motivated, and nobody checks they’ve understood.'] },
    { who: 'Pippa', role: 'Web designer', say: 'Three firms use me, but none of them employ me. They pay me per project.',
      kind: 'contract', a: 'Freelance', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], ask: 'How does Pippa work?', why: 'Freelancers are self-employed. Firms pay them per job, with no wages, holiday or sick pay.',
      then: ['Why would a firm use her?', ['Skills exactly when needed', 'She must do whatever they say', 'She’s always cheaper per hour'], 'A firm gets expert skills for a project with no wage to pay all year. Freelancers often cost more per hour.'] }
  ] },
  /* ---------- week 3 ---------- */
  { lvl: 1, rounds: [
    { who: 'Kofi', role: 'Driver at a bus company', say: 'My boss lets the team make all the decisions. She hardly ever steps in.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader leaves the decisions to the team.',
      then: ['Two drivers keep arguing over shifts. What should she do?', ['Step in and settle it fairly', 'Wait to see if they sort it out', 'Ask the other drivers to vote'], 'Hands-off leaders still need to step in when things go wrong, or problems grow. Waiting or a vote just lets them fester.'] },
    { who: 'Maisie', role: 'Assistant at a sports shop', say: 'If our shop beats its sales target this month, we all get an extra £200.',
      kind: 'pay', a: 'Bonus', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A bonus is a one-off payment for hitting a target.',
      then: ['Why set the target for the whole shop?', ['Staff pull together as a team', 'It rewards the best seller most', 'It cuts the shop’s wage bill'], 'A shop-wide target gets everyone helping each other, rather than competing for sales. It doesn’t cut wages.'] },
    { who: 'Yusuf', role: 'Packer at a frozen food factory', say: 'It’s freezing in here and we get one break in eight hours. I can’t think about anything else.',
      kind: 'need', a: 'Physiological', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Physiological needs are the most basic: warmth, food and rest. Maslow said they come first.',
      then: ['What should the factory do first?', ['Warmer kit and proper breaks', 'A worker of the month award', 'A staff social every month'], 'Basic needs must be met before awards or team days can motivate.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Nell', role: 'Admin assistant at a school', say: 'The head praised my work in front of everyone. I felt ten feet tall.',
      kind: 'need', a: 'Esteem', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Esteem needs are about respect and recognition, and public praise meets them.',
      then: ['What’s a cheap way to keep this going?', ['Regular, honest praise for good work', 'A small bonus each December', 'A free hot lunch on Fridays'], 'Recognition costs little, and it meets esteem needs again and again. A bonus or a free lunch is soon forgotten.'] },
    { who: 'Hamza', role: 'Worker at a drinks factory', say: 'Now I fill, cap and label the bottles, not just fill them. It’s more variety.',
      kind: 'method', a: 'Job enlargement', why: 'Job enlargement adds more tasks at the same level.',
      then: ['Why might output dip at first?', ['He’s learning the new tasks', 'The new tasks are too easy', 'He has fewer tasks to do'], 'Learning new tasks takes time. Once he’s up to speed, the variety can help.'] },
    { who: 'Gemma', role: 'Owner of a florist', say: 'I make the decisions, but I always explain why, and I make sure everyone’s looked after.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader decides, but explains and puts staff welfare first.',
      then: ['One of her staff suggests Sunday opening. What fits her style?', ['She listens, then decides herself', 'She hands the decision to staff', 'She decides on her own, no asking'], 'Paternalistic leaders may ask for views, but keep the final say, aiming to do what’s best for staff.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Liam', role: 'Technician at a car repair chain', say: 'To get new tools, I ask my supervisor, who asks the manager, who asks the area boss.',
      kind: 'structure', a: 'Chain of command', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'The chain of command is the line of authority, from the top of a firm to the bottom.',
      then: ['Why does it take weeks to get the tools?', ['Too many levels to go through', 'His supervisor has too few staff', 'The firm has too few suppliers'], 'Every level adds delay. A shorter chain, or letting supervisors spend small sums, would be quicker.'] },
    { who: 'Ayo', role: 'Care worker at a nursing home', say: 'I can’t think about promotion while I’m worried about paying the rent.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said needs come in levels. Basic needs, like a home, must be met before higher ones, like promotion, motivate.',
      then: ['What should the home check first?', ['That pay covers living costs', 'That she’s on the promotion list', 'That she enjoys team events'], 'Lower needs come first. Until pay covers the basics, promotion won’t motivate her.'] },
    { who: 'Shreya', role: 'Pharmacist at a chemist’s', say: 'I work 37 hours a week, Monday to Friday, with a pension, sick pay and holidays.',
      kind: 'contract', a: 'Full-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Freelance'], why: 'Full-time staff work a full week, usually 35 hours or more, with set hours and benefits.',
      then: ['Why does the chemist want her full-time?', ['A pharmacist must be there daily', 'Full-time staff cost less per hour', 'Then she can’t take holidays'], 'By law, a chemist’s can’t trade without a pharmacist in charge, so it needs steady, reliable cover all week.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Bilal', role: 'Worker at a sandwich factory', say: 'I spend a month on each line: salads, then wraps, then baguettes. Then it starts again.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff from task to task. Each task is no harder, but there’s more variety.',
      then: ['What’s the limit of job rotation?', ['Each task stays just as simple', 'It makes staff less flexible', 'Staff soon forget the first job'], 'Moving between simple tasks adds variety, but Herzberg would say it adds no real challenge or responsibility.'] },
    { who: 'Holly', role: 'Estate agent', say: 'I earn 10% of our fee on every house I sell.',
      kind: 'pay', a: 'Commission', opts: ['Salary', 'Piece rate', 'Commission', 'Profit sharing'], why: 'Commission is a share of what each sale brings in.',
      then: ['House sales slow down in winter. What’s Holly’s problem?', ['Her pay falls when sales do', 'She has to work longer hours', 'Her commission rate is cut'], 'When pay depends on sales, a quiet season hits income hard. A bigger basic wage, with a smaller share of each sale, would smooth it out.'] },
    { who: 'Rhys', role: 'New starter at a council office', say: 'My first week was meeting the team, getting set up on the computers and learning the rules.',
      kind: 'train', a: 'Induction', why: 'Induction training introduces new staff to the workplace, its people and its rules.',
      then: ['What would make his induction better?', ['A buddy to ask questions', 'A thick manual to read alone', 'A test on his first day'], 'A friendly buddy helps new staff settle in quickly, and makes them less likely to leave.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Fatima', role: 'Machinist at a clothes factory', say: 'Our team agrees how fast to work. Anyone who races ahead soon gets told to slow down.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found that groups set their own unwritten rules about work, which can matter more than pay.',
      then: ['The firm wants more output. What’s likely to work?', ['Win the team over on a target', 'Pay the fastest worker a bonus', 'Time each worker with a stopwatch'], 'Working with the group works better than going round it. Singling out one worker may backfire.'] },
    { who: 'Josie', role: 'Bank clerk who works from home', say: 'Since we moved online, I hardly talk to anyone. I miss the chat and being part of a team.',
      kind: 'need', a: 'Social', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Social needs are about belonging: friends, and being part of a team.',
      then: ['What could her manager do?', ['Team calls, and some office days', 'A bigger home-working allowance', 'A better laptop and a faster line'], 'The missing need is belonging, so contact with the team helps. Money for kit or more work doesn’t.'] },
    { who: 'Ewan', role: 'Manager of a DIY store', say: 'Head office scrapped the assistant managers. Now all 25 staff report to me.',
      kind: 'structure', a: 'Delayering', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], ask: 'What has head office done?', why: 'Delayering means removing a layer of management, here the assistant managers.',
      then: ['What’s the main gain for the firm?', ['Lower costs and faster messages', 'Closer contact with every worker', 'More managers to share the work'], 'Fewer managers saves wages and shortens the chain of command. But Ewan’s span of control is now much wider.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Rafael', role: 'Owner of a family hotel', say: 'I decide the rotas, the menu and the prices. But I pay well, and I know every staff birthday.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader keeps the decisions, but acts like a caring parent, putting staff welfare first.',
      then: ['His head chef wants to plan the menu. What if Rafael says no?', ['A talented chef may well leave', 'Guests will complain about the food', 'Staff will feel uncared for'], 'Skilled staff want a say as well as care. Without it, the best ones may go elsewhere.'] },
    { who: 'Martha', role: 'Claims handler at an insurance firm', say: 'Not more of the same: now I handle complex claims from start to finish, and train the juniors.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives a whole, more challenging job with more responsibility, not just more tasks.',
      then: ['What should come with it?', ['Training, and recognition for it', 'A promise of no more changes', 'A stricter script for every call'], 'Harder work motivates if staff are trained for it and feel valued. Without support, it can feel like overload.'] },
    { who: 'Omar', role: 'Steward at a football stadium', say: 'I’m an employee, but no hours are promised. Some weeks I get 40, some weeks none.',
      kind: 'contract', a: 'Zero-hours', opts: ['Part-time', 'Zero-hours', 'Temporary', 'Freelance'], why: 'A zero-hours contract makes him an employee, but with no set hours. Work is offered when it’s needed.',
      then: ['Omar wants to plan his money. What would help most?', ['A contract with some set hours', 'Moving to a temporary contract', 'A bonus for every match worked'], 'Guaranteed hours give a steady income. A temporary contract ends, and a bonus doesn’t guarantee future work.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Carmen', role: 'Manager at a call centre', say: 'I’ve timed every part of a call. Staff follow the script exactly, and the fastest earn a bonus.',
      kind: 'theory', a: 'Taylor', why: 'Taylor broke jobs into timed steps, set one best way to do them, and linked pay to output.',
      then: ['Customer complaints are rising. Why?', ['Scripts leave no time to help', 'Staff have too much freedom', 'The training course was too long'], 'Taylor’s methods can raise speed but cut quality. Staff need some freedom to actually solve problems.'] },
    { who: 'Ali', role: 'Machinist at a furniture workshop', say: 'I’m paid £1.50 for every chair leg I make. On a good day, I earn well.',
      kind: 'pay', a: 'Piece rate', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A piece rate pays a set amount for each item made.',
      then: ['A machine breaks for a day. What happens to Ali’s pay?', ['It drops, through no fault of his', 'It stays the same, whatever happens', 'He gets extra for the bother'], 'A piece rate pays for output, so a breakdown hits his pay. While he’s kept waiting at work, he must still get at least the minimum wage.'] },
    { who: 'Wren', role: 'Junior chef at a seafood restaurant', say: 'The head chef shows me a dish, then I cook it during service while she watches.',
      kind: 'train', a: 'On-the-job', why: 'On-the-job training is learning by doing the real job, with an expert watching.',
      then: ['What’s the risk on a busy night?', ['Mistakes reach real customers', 'Course fees and travel costs', 'She learns nothing practical'], 'Learning on real service is cheap and practical, but mistakes happen in front of paying diners.'] }
  ] },
  /* ---------- week 4 ---------- */
  { lvl: 1, rounds: [
    { who: 'Nina', role: 'Assistant at a fast-food restaurant', say: 'The manager tells us exactly what to do, and never asks what we think.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader makes every decision and gives orders.',
      then: ['A new starter makes a mistake. What fits this style?', ['Show him the right way, firmly', 'Ask the team what went wrong', 'Let him work it out alone'], 'Autocratic leaders give clear instructions. That can suit a new starter learning a set routine.'] },
    { who: 'Toby', role: 'Student who works at a bowling alley', say: 'I work Friday and Saturday nights, 12 hours a week, around my studies.',
      kind: 'contract', a: 'Part-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Freelance'], why: 'Part-time work is fewer hours than a full week, often on a regular pattern.',
      then: ['Toby asks for a holiday. What is he owed?', ['Holiday in proportion to hours', 'Nothing: part-timers get none', 'The same days as full-time staff'], 'Part-time staff have the same rights, worked out in proportion to their hours.'] },
    { who: 'Bella', role: 'Receptionist at a hotel', say: 'If a guest has a problem, I can fix it on the spot: a free dinner, a better room, whatever it takes.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the power to make decisions without asking a manager.',
      then: ['Why does the hotel like this?', ['Guests’ problems get fixed fast', 'The hotel needs fewer receptionists', 'Every guest gets the same answer'], 'Quick fixes keep guests happy. The hotel must trust staff and set sensible limits.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Dylan', role: 'Manager of a car wash', say: 'First I make sure everyone’s paid fairly and safe. Then I help them feel part of the team.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said needs come in a set order, from basic ones up to belonging, respect and growth.',
      then: ['The team’s close now. What should Dylan offer next?', ['Praise, and a chance to step up', 'A fun team night each month', 'A job for life, in writing'], 'Next on Maslow’s ladder is esteem: recognition and respect. Socials and job security meet needs the team already has.'] },
    { who: 'Saskia', role: 'Team leader at a phone company', say: 'There are 3 people in my team. My manager looks after 20 team leaders like me.',
      kind: 'structure', a: 'Span of control', opts: ['Span of control', 'Chain of command', 'Delayering', 'Centralised'], why: 'Span of control is how many people one manager is directly in charge of.',
      then: ['What’s the problem for Saskia’s manager?', ['Too many leaders to support', 'Too few people to manage', 'Too many levels above him'], 'A span of 20 is wide, so each team leader gets less of his time.'] },
    { who: 'Amir', role: 'Accountant at a supermarket’s head office', say: 'I get £3,000 a month, paid on the last Friday, whatever happens.',
      kind: 'pay', a: 'Salary', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A salary is a fixed amount a year, paid in equal monthly parts.',
      then: ['Why does a salary suit his job?', ['His output is hard to count', 'Accountants don’t like bonuses', 'It lets him work fewer hours'], 'It’s hard to pay an accountant per item, so a steady salary makes sense, and it gives him security.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Imogen', role: 'Head teacher at a primary school', say: 'We’re changing the timetable. I want every teacher’s view before we choose.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader asks staff for their views and involves them in decisions.',
      then: ['Why might it lead to a better timetable?', ['Teachers know what works in class', 'It’s quicker than deciding alone', 'The head teacher has less work'], 'The people doing the work spot problems early, and they back a plan they helped shape.'] },
    { who: 'Felix', role: 'New worker at a warehouse', say: 'I keep to myself at breaks. I don’t really know anyone yet, and I feel left out.',
      kind: 'need', a: 'Social', opts: ['Physiological', 'Social', 'Esteem', 'Self-actualisation'], ask: 'Which of Maslow’s needs is Felix missing?', why: 'Social needs are about belonging and friendship at work.',
      then: ['What could his manager do?', ['Pair him with a buddy', 'Give him a pay rise', 'Send him on more courses'], 'A buddy helps new staff make friends and fit in, which meets the need he’s missing.'] },
    { who: 'Tess', role: 'Sales assistant at a camera shop', say: 'Twice a year, the firm sends me on a three-day course at the camera maker’s school.',
      kind: 'train', a: 'Off-the-job', why: 'Off-the-job training happens away from the workplace, often run by experts.',
      then: ['What does it cost the shop, apart from fees?', ['Her time on the shop floor', 'Her skills, which get worse', 'Her place on the rota, for good'], 'Courses take staff away from work as well as costing money, but they bring in expert knowledge.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Leah', role: 'Developer at a games firm', say: 'They bought a fancy new coffee machine. Nice, but what I really want is credit for my work.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said things like working conditions only stop people being unhappy. Recognition is what motivates.',
      then: ['What’s the cheapest way to motivate Leah?', ['Credit her by name for her work', 'A second coffee machine', 'A better desk and chair'], 'Recognition is one of Herzberg’s motivators, and it costs very little.'] },
    { who: 'Mo', role: 'Assistant at a sports centre', say: 'One week I’m on reception, the next I’m a lifeguard, then I’m running the café.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff between different jobs at a similar level.',
      then: ['What does Mo need before he lifeguards?', ['Proper training for that job', 'A shorter shift for the first week', 'A new contract for the new role'], 'Rotation only works if staff are trained for every role, above all one with safety risks. A new contract isn’t needed.'] },
    { who: 'Gus', role: 'Teacher at a secondary school', say: 'I’m covering for a teacher on maternity leave. My contract ends in July.',
      kind: 'contract', a: 'Temporary', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], why: 'A temporary contract lasts a set time, here to cover someone’s leave.',
      then: ['Why does the school use a temporary contract?', ['The cover ends when she returns', 'Temporary staff need no training', 'Temporary staff have no rights'], 'The job is only open until she returns, so a fixed-term contract fits. Temporary staff still have rights.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Noor', role: 'Owner of a tech start-up', say: 'Free lunches got everyone in the door. Now they’re asking for promotion and training.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said once a need is met, it stops motivating, and people move up to the next one.',
      then: ['What should Noor do now?', ['Offer training and promotion', 'Add free breakfasts as well', 'Offer a pay rise for everyone'], 'Lower needs are met, so more food or pay won’t motivate. Esteem and growth come next.'] },
    { who: 'Harriet', role: 'Worker at a family-owned department store', say: 'When the store does well, all of us get a share of the profit, from cleaners to directors.',
      kind: 'pay', a: 'Profit sharing', opts: ['Salary', 'Commission', 'Bonus', 'Profit sharing'], why: 'Profit sharing gives every member of staff a slice of the firm’s profit.',
      then: ['Profits fall after a bad Christmas. What happens?', ['The share is smaller or nothing', 'Everyone’s basic wages are cut', 'The share stays the same as before'], 'Profit sharing rises and falls with profit, so a bad year means a small share. Wages stay the same.'] },
    { who: 'Kian', role: 'Junior designer at an advertising agency', say: 'My ideas go to the senior designer, then the creative director, then the client director.',
      kind: 'structure', a: 'Chain of command', opts: ['Span of control', 'Chain of command', 'Delegation', 'Decentralised'], why: 'The chain of command is the route decisions and messages take through the levels of a firm.',
      then: ['What’s one good thing about all those levels?', ['Work gets checked on the way', 'Ideas reach the client faster', 'Staff feel closer to the boss'], 'Each level can catch mistakes, though it slows things down.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Selin', role: 'Manager of a bookshop in a chain', say: 'Head office lets me pick the stock, set the displays and run events. They just check my results.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the authority to make their own decisions, judged on results.',
      then: ['Why is this good for the chain?', ['Each shop suits its own area', 'Every shop is exactly the same', 'Head office can cut her pay'], 'Managers on the spot know local customers best, and the freedom motivates them.'] },
    { who: 'Gabriel', role: 'Senior engineer at a robotics firm', say: 'I’m paid well and respected. What I want now is to build something that’s truly mine.',
      kind: 'need', a: 'Self-actualisation', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Self-actualisation is the top of Maslow’s ladder: reaching your full potential. His lower needs, even esteem, are met.',
      then: ['What might keep Gabriel at the firm?', ['Leading his own project at last', 'A pay rise of £10,000 a year', 'A job title with “Chief” in it'], 'Pay and titles meet needs he’s already met. Only a real chance to create will motivate him.'] },
    { who: 'Rob', role: 'Head chef at a seaside restaurant', say: 'My sous chef now plans the weekly menu. She decides, and I back her.',
      kind: 'structure', a: 'Delegation', opts: ['Chain of command', 'Delayering', 'Delegation', 'Decentralised'], ask: 'What has Rob done?', why: 'Delegation passes a task, and the authority to decide, down to someone more junior.',
      then: ['Her first menu has a dish that flops. What should Rob do?', ['Talk it over, keep her in charge', 'Take the menu back for a month', 'Let her carry on, with no feedback'], 'Delegation needs trust and feedback. Taking it back after one mistake would undermine her, and saying nothing helps nobody.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Esme', role: 'Adviser at an energy firm', say: 'I used to just take calls. Now I own each complaint from start to finish, follow-up included.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives staff a whole job with more responsibility, not just extra tasks.',
      then: ['What does Esme need to do this well?', ['Training, and power to fix things', 'A strict script, read word for word', 'A target of more calls an hour'], 'Owning complaints needs skills and authority. A script or a calls target would undo the point.'] },
    { who: 'Jonah', role: 'Assistant at a garden centre', say: 'I’m teaching myself about plants, from online videos and the books in the staff room.',
      kind: 'train', a: 'Self-learning', why: 'Self-learning is when staff learn on their own, at their own pace.',
      then: ['How can his manager help?', ['Give him time, then check progress', 'Ban the videos, and buy a manual', 'Make him learn in his own time'], 'Self-learning is cheap, but it works best with time set aside and someone checking progress.'] },
    { who: 'Alys', role: 'Photographer', say: 'Firms book me for a day’s shoot. I send an invoice and sort out my own tax.',
      kind: 'contract', a: 'Freelance', opts: ['Part-time', 'Zero-hours', 'Temporary', 'Freelance'], ask: 'How does Alys work?', why: 'Freelancers are self-employed: paid per job, and they sort out their own tax.',
      then: ['What’s the risk for Alys?', ['No sick pay or paid holiday at all', 'Firms must give her set hours', 'She can only work for one firm'], 'Freelancers choose their work but carry the risks: no work means no pay.'] }
  ] },
  /* ---------- week 5 ---------- */
  { lvl: 1, rounds: [
    { who: 'Daisy', role: 'Cashier at a supermarket', say: 'I’ve told them I’m off in two weeks. I’ve found a job nearer home.',
      kind: 'exit', a: 'Resignation', why: 'Resigning is the worker’s own choice. With redundancy or dismissal, it’s the firm that ends the job.',
      then: ['What should the supermarket do before she goes?', ['Ask why she’s leaving, and learn from it', 'Double her pay so that she stays', 'Take her off the rota straight away'], 'An exit interview shows what to fix, so fewer people leave. Doubling her pay would upset everyone else on the tills.'] },
    { who: 'Erin', role: 'Waiter at a busy restaurant, aged 22', say: 'I get £9 an hour. The owner says the tips make up the rest.',
      kind: 'rights', a: 'Minimum wage', opts: ['Minimum wage', 'Equal pay', 'Working time', 'Health and safety'], why: 'By law, basic pay has to reach the minimum wage by itself. Tips can’t be used to make it up.',
      then: ['What should Erin do first?', ['Raise it, and get free advice from Acas', 'Work more hours to make up the money', 'Keep the tips and say nothing'], 'Underpaying is against the law, and the owner can be made to pay it back. More hours at £9 is just more underpaid work.'] },
    { who: 'Theo', role: 'Works in an online shop’s office', say: 'I start at 10 and finish at 6, so I can take my little brother to school.',
      kind: 'flex', a: 'Flexitime', opts: ['Flexitime', 'Job share', 'Shift work', 'Home working'], why: 'Flexitime lets staff choose when they start and finish, as long as the hours get done.',
      then: ['What rule would help it work for the whole team?', ['Everyone is in between 10 and 3', 'Everyone starts at 9, with no exceptions', 'Nobody has to say when they’ll be in'], 'Core hours mean there’s always a time to meet and to help customers. A fixed 9 o’clock start would end the flexibility.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Arjun', role: 'Applying to be a veterinary nurse', say: 'There’s a page listing the skills and exams they want. I’ve got all of them but one.',
      kind: 'hire', a: 'Person spec', opts: ['Job description', 'Person spec', 'Job advert', 'Reference'], why: 'A person specification lists what the right candidate needs. A job description lists what the job involves.',
      then: ['He can’t drive yet, and that’s listed as “nice to have”. What now?', ['Apply, and say that he’s learning', 'Wait until he’s passed his test', 'Apply, and hope nobody asks'], 'The essentials are a must, but “nice to have” isn’t. Being honest about a gap beats hiding it.'] },
    { who: 'Simone', role: 'Stylist at a hair salon', say: 'If we get 50 five-star reviews this month, we each get £100.',
      kind: 'pay', a: 'Bonus', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A bonus is extra pay for hitting a target, on top of normal pay.',
      then: ['What could go wrong with this target?', ['Staff get friends to write reviews', 'Staff stop caring what clients think', 'The salon has to pay them every week'], 'People chase whatever gets measured. The salon should check that the reviews come from real clients.'] },
    { who: 'Femi', role: 'New manager at a cinema', say: 'On Fridays I have coffee with Sue. She’s run cinemas for 20 years, and I can ask her anything.',
      kind: 'people', a: 'Mentoring', why: 'A mentor is someone experienced who gives advice and support over time, not a boss checking up.',
      then: ['Who makes the best mentor for Femi?', ['Someone who isn’t also his boss', 'Whoever has the most free time', 'Someone hired in the same week as him'], 'With nobody marking him, he can admit what he’s finding hard. Another new starter doesn’t have the experience to share.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Yara', role: 'New admin assistant at a train company', say: 'The email said “RCA on the DMU by COP”. I had to ask three people what it meant.',
      kind: 'comms', a: 'Jargon', opts: ['Jargon', 'Overload', 'Wrong channel', 'No feedback'], why: 'Jargon is specialist words and initials. It saves experts time, but shuts everyone else out.',
      then: ['How should the sender word it next time?', ['In plain English, with no initials', 'The same way, but copied to more people', 'With a list of 200 terms attached'], 'Plain words get understood first time. A long list of terms is one more thing that nobody will read.'] },
    { who: 'Idris', role: 'Driver for a bus company', say: 'We haven’t walked out. We’re just doing what our contracts say, and not one thing more.',
      kind: 'voice', a: 'Work to rule', opts: ['Works council', 'Overtime ban', 'Work to rule', 'Strike'], why: 'In a work to rule, staff do only what’s in their contracts. With no favours or goodwill, everything slows down.',
      then: ['Why might they choose this and not a strike?', ['They usually still get paid', 'It settles the dispute within a day', 'It has no effect on the timetable'], 'Strikers lose their wages. Working to rule still puts pressure on the firm, as buses run late without the usual goodwill.'] },
    { who: 'Clara', role: 'Sales assistant at a clothes shop', say: 'I get 30% off, a free uniform and cheap gym membership.',
      kind: 'pay', a: 'Fringe benefits', opts: ['Salary', 'Bonus', 'Profit sharing', 'Fringe benefits'], why: 'Fringe benefits are extras on top of pay, like staff discounts and gym membership.',
      then: ['Why might the shop prefer this to a pay rise?', ['It costs less than it’s worth to her', 'Perks don’t cost the shop anything', 'Staff can’t leave once they’ve used them'], 'A coat that sells for £100 might cost the shop £45. At 30% off it still makes money, and Clara saves £30.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Naomi', role: 'Receptionist at a hotel', say: 'One week I’m on earlies, the next I’m on nights. The desk is never empty.',
      kind: 'flex', a: 'Shift work', opts: ['Flexitime', 'Job share', 'Shift work', 'Compressed hours'], why: 'Shift work means different staff cover different times, so a hotel can stay open day and night.',
      then: ['What would make it easier to live with?', ['A rota shared weeks ahead', 'Swapping the hours round each morning', 'Giving every night to the newest person'], 'People can plan sleep, childcare and a social life around a rota they know. Last-minute changes make that impossible.'] },
    { who: 'George', role: 'Owner of a small bakery', say: 'Before I sign her up, I’ll ring her last boss and ask what she was like.',
      kind: 'hire', a: 'Reference', opts: ['Job advert', 'Shortlisting', 'Interview', 'Reference'], why: 'A reference is a past employer’s view of someone. It helps to check what they said at interview.',
      then: ['Her old boss will only confirm her dates. What should George do?', ['Offer her the job, with a trial period', 'Assume the worst and turn her down', 'Ask her best friend for a view instead'], 'Many firms only ever confirm dates, so it isn’t a warning sign. A trial period lets both sides see if the job fits.'] },
    { who: 'Sanjay', role: 'Worker at a solar panel factory', say: 'They pushed our benches together so we can chat. Funny thing is, we’re getting more done.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found that contact with workmates can lift output, because people like to feel part of a group.',
      then: ['A new manager wants to ban chatting. What’s the risk?', ['Morale drops, and output with it', 'Staff get more done in silence', 'There isn’t one, as only pay matters'], 'The chat is part of why they work well. Taylor might have banned it, but Mayo’s studies showed that team spirit pays.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Zara', role: 'Salesperson at a car dealer', say: 'The new app lets people order a car without me. So what happens to my commission?',
      kind: 'change', a: 'Self-interest', why: 'Zara fears she’ll lose out personally. Kotter and Schlesinger listed self-interest as one reason people resist change.',
      then: ['What would win her over?', ['Show her how her pay will work', 'Tell her how well the app is selling', 'Remind her that the decision is final'], 'Her worry is her own pay, so deal with that first. Good news about the app, or an order, leaves the worry where it was.'] },
    { who: 'Luca', role: 'Designer at an advertising agency', say: 'For each job we pull in whoever has the right skills. Nobody cares who’s senior.',
      kind: 'culture', a: 'Task culture', why: 'In a task culture, teams form around a project, and skill counts for more than rank.',
      then: ['When could this cause trouble?', ['When two projects want the same person', 'When a client asks for something new', 'When people have different skills'], 'With no clear line of command, projects can fight over the best people. New ideas and mixed skills are its strengths.'] },
    { who: 'Beth', role: 'HR manager at a hotel group', say: 'We had 80 staff on average last year, and 44 of them handed in their notice.',
      kind: 'perf', a: 'Labour turnover', why: 'Labour turnover is leavers as a share of average staff. Here it’s 44 out of 80, or 55%.',
      then: ['What should Beth find out first?', ['When people leave, and why', 'What it costs to advertise each job', 'How many staff rival hotels have'], 'If most go within weeks, the fix is better hiring and induction, not just more pay. The cause points to the cure.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Mr Adeyemi', role: 'Founder of a fast-growing delivery firm', say: 'Nothing big happens here unless I’ve said yes. That’s why we move so fast.',
      kind: 'culture', a: 'Power culture', why: 'In a power culture, one or two people at the centre decide everything. It’s quick, while the firm is small.',
      then: ['He now has 300 staff. What’s the danger?', ['Decisions pile up, waiting for him', 'Teams form and break up too fast', 'Rules and job titles slow it all down'], 'One person can’t judge everything in a big firm, so work stalls. Rules and job titles are the trouble with a role culture.'] },
    { who: 'Petra', role: 'Team leader at a software firm', say: 'We gave everyone a 10% rise in May. By August, morale was right back where it started.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said pay stops people being unhappy, but it doesn’t motivate them for long.',
      then: ['What should Petra try next?', ['Give people projects of their own to run', 'Promise another 5% in the new year', 'Bring in free lunches and a games room'], 'Achievement and responsibility are motivators. More pay or free lunches are hygiene factors, so the lift would fade again.'] },
    { who: 'Nikhil', role: 'Union rep at a parcel depot', say: 'Talks are stuck. Both sides will accept whatever the independent expert decides.',
      kind: 'voice', a: 'Arbitration', opts: ['Works council', 'Strike', 'Conciliation', 'Arbitration'], why: 'In arbitration, an outsider decides and both sides accept it. A conciliator only helps them find their own deal.',
      then: ['Why might the depot still rather settle it by talking?', ['It keeps a say in the final deal', 'Talks always end in the firm’s favour', 'The expert would have to side with staff'], 'Once an outsider decides, the firm must live with the result, whatever it is. Talks let both sides shape the deal.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Hazel', role: 'Nurse at a city hospital', say: 'I do my full week in four long days, so I’ve always got Fridays off.',
      kind: 'flex', a: 'Compressed hours', opts: ['Flexitime', 'Job share', 'Compressed hours', 'Annualised hours'], why: 'Compressed hours fit a full week’s work into fewer days. The pay and the total hours stay the same.',
      then: ['What should her ward watch out for?', ['Mistakes at the end of a long day', 'Paying her for a day she doesn’t work', 'Losing a fifth of her hours'], 'Tired people slip up, so breaks matter more. She still works all of her hours, so the ward doesn’t lose any time or money.'] },
    { who: 'Oscar', role: 'Chef at a chain of noodle bars', say: 'Head office picks every recipe, price and poster. I can’t even swap a noodle.',
      kind: 'structure', a: 'Centralised', opts: ['Span of control', 'Delegation', 'Centralised', 'Decentralised'], why: 'In a centralised firm, decisions are made at the top, so every branch works the same way.',
      then: ['What does the chain gain from this?', ['The same meal in every branch', 'Menus that suit each town', 'Quicker answers to local problems'], 'Customers know what they’ll get, and buying in bulk is cheaper. Local menus and quick local fixes need decisions lower down.'] },
    { who: 'Sadia', role: 'Adviser at a building society', say: 'Mark gets £2,000 more than me. Same job, same start date, same results.',
      kind: 'rights', a: 'Equal pay', opts: ['Minimum wage', 'Equal pay', 'Working time', 'Unfair dismissal'], why: 'By law, women and men must be paid the same for equal work, unless there’s a genuine reason for the gap.',
      then: ['What’s her best first step?', ['Ask for the reason, in writing', 'Post both payslips on social media', 'Do less work until it’s put right'], 'There may be a genuine reason. If there isn’t, a written answer helps her case. The other two could cost her the job.'] }
  ] },
  /* ---------- week 6 ---------- */
  { lvl: 1, rounds: [
    { who: 'Rosie', role: 'Hoping for a job at a theme park', say: 'They asked why I wanted the job, and what I’d do if a guest got angry. I was so nervous!',
      kind: 'hire', a: 'Interview', opts: ['Job advert', 'Shortlisting', 'Interview', 'Reference'], why: 'An interview lets an employer meet people, ask questions and compare their answers.',
      then: ['How can the park make sure it’s fair?', ['Ask everyone the same questions', 'Pick whoever is most like the team', 'Let friends of staff skip this stage'], 'The same questions make it easy to compare the answers. Picking people just like the team can shut good ones out.'] },
    { who: 'Wes', role: 'Kitchen porter at a café', say: 'I’m on my feet from 7 till 4 with nothing to eat. By 3 I can’t think straight.',
      kind: 'need', a: 'Physiological', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], why: 'Food and rest are basic physical needs, at the bottom of Maslow’s pyramid.',
      then: ['What should the café sort out first?', ['A proper break, with a meal', 'An employee of the month award', 'A staff night out in town'], 'Basic needs come first. By law, a shift of more than six hours should include a break of at least 20 minutes.'] },
    { who: 'Denise', role: 'Manager of a petrol station', say: 'I caught him taking money from the till, so I had to let him go.',
      kind: 'exit', a: 'Dismissal', why: 'Dismissal is when the firm ends the job because of how someone behaved or performed.',
      then: ['What should she do before making a decision like this?', ['Look into it, and hear his side', 'Tell the other staff what he did', 'Keep his wages for the last week'], 'A fair process means checking the facts and letting him answer. Without one, he could claim that it was unfair.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Kasia', role: 'Site manager at a warehouse', say: 'I get 140 emails a day. I missed the one that said the fire door was broken.',
      kind: 'comms', a: 'Overload', opts: ['Jargon', 'Overload', 'Wrong channel', 'No feedback'], why: 'With too many messages, the important ones get lost. That’s information overload.',
      then: ['How should urgent safety news reach her?', ['A phone call, or a word in person', 'An email with “URGENT” in capitals', 'A notice on the canteen wall'], 'Urgent news needs a channel she can’t miss. One more email, even in capitals, just joins the pile.'] },
    { who: 'Osman', role: 'Apprentice plumber', say: 'I’ve learned most of it by fixing real boilers next to Karen.',
      kind: 'train', a: 'On-the-job', why: 'On-the-job training means learning while you do the work, with someone experienced beside you.',
      then: ['What’s the risk of only training him this way?', ['He could copy Karen’s bad habits', 'He never gets to use real tools', 'He spends too long in a classroom'], 'You learn what your trainer does, good or bad. That’s one reason apprentices spend time at college as well.'] },
    { who: 'Lola', role: 'Usher at a cinema', say: 'I used to just check tickets. Now I check tickets, sell popcorn and clean the screens.',
      kind: 'method', a: 'Job enlargement', why: 'Job enlargement adds more tasks at the same level. There’s more variety, but no more responsibility.',
      then: ['Why might Lola not thank them for it?', ['It’s more work for the same pay', 'She’s been given too much power', 'She has less to do than before'], 'Extra tasks don’t always feel like a reward. More responsibility, or more pay, would make it feel like a step up.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Adam', role: 'Manager of a call centre', say: 'On a normal Monday, nine of my 60 staff ring in sick.',
      kind: 'perf', a: 'Absence rate', why: 'The absence rate is the share of working time lost. Nine in 60 is 15%, against about 2% across the UK.',
      then: ['What should Adam try first?', ['A short chat when they come back', 'A rule against being off on a Monday', 'A cash prize for coming in while ill'], 'A chat finds the cause, such as stress, boredom or a problem at home. Paying ill people to come in just spreads the bugs.'] },
    { who: 'Fergus', role: 'Ranger at a nature reserve', say: 'Every March I sit down with my boss, go over last year’s goals and set some new ones.',
      kind: 'people', a: 'Appraisal', why: 'An appraisal looks back at how someone has done, then agrees goals and training for the year ahead.',
      then: ['What would make it more useful?', ['Short chats during the year as well', 'A list of everything he got wrong', 'Keeping the notes secret from him'], 'Feedback works best soon after the event. A yearly list of faults comes late, and puts people on the defensive.'] },
    { who: 'Vince', role: 'Welder at a shipyard', say: 'The order’s late, so they told us not to bother with masks. The fumes are awful.',
      kind: 'rights', a: 'Health and safety', opts: ['Minimum wage', 'Working time', 'Health and safety', 'Discrimination'], why: 'By law, employers must protect staff from harm, and that includes giving them the safety kit they need for free.',
      then: ['What should Vince do?', ['Stop, and report it to a manager', 'Carry on, but buy his own mask', 'Work faster to get it over with'], 'Staff can refuse work that puts them in serious danger. If nothing changes, the Health and Safety Executive can step in.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Jade', role: 'Practice manager at a vet’s', say: 'I work until Wednesday lunchtime, then Asif takes over. It’s one role between two of us.',
      kind: 'flex', a: 'Job share', opts: ['Flexitime', 'Job share', 'Shift work', 'Compressed hours'], why: 'In a job share, two people split one full-time job, along with its hours and its pay.',
      then: ['What do Jade and Asif need most?', ['A clear handover every Wednesday', 'Two desks and two sets of keys', 'Exactly the same way of working'], 'Whatever one starts, the other has to finish. Without good notes, things fall into the gap between them.'] },
    { who: 'Reuben', role: 'Packer at a tea factory', say: 'They timed me with a stopwatch, then showed me a quicker way to fill the boxes.',
      kind: 'theory', a: 'Taylor', why: 'Taylor studied each task to find the one best way, trained workers to use it and paid them by results.',
      then: ['What might the factory lose by working like this?', ['Ideas from the people who do the job', 'A record of how long each job takes', 'The extra speed it has just gained'], 'When managers do all the thinking, workers stop offering ideas. Some get bored too, and leave.'] },
    { who: 'Eilidh', role: 'Adviser at a phone shop', say: 'I get £8 every time someone takes the insurance, so I mention it five times.',
      kind: 'pay', a: 'Commission', opts: ['Piece rate', 'Commission', 'Bonus', 'Profit sharing'], why: 'Commission pays staff for each sale they make, so it rewards selling, whether or not the customer needs it.',
      then: ['Customers have started to complain. What should change?', ['Link some of her pay to good reviews', 'Raise it to £12 for each policy sold', 'Ask customers to read the small print'], 'Staff do what they’re paid to do. Rewarding happy customers cools the hard sell. A higher rate would make it worse.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Bruno', role: 'Baker at a bread factory', say: 'I heard the new robots mean we’re shutting by spring. Nobody’s told us any different.',
      kind: 'change', a: 'Misunderstanding', why: 'A rumour has filled the silence. People resist a change when they don’t understand it, or don’t trust who’s behind it.',
      then: ['There’s no plan to close. What should managers do?', ['Meet the staff and take questions', 'Wait for the rumour to die down', 'Print the facts in the yearly report'], 'Face to face, people can ask about what worries them. Silence feeds rumours, and few staff will read a report.'] },
    { who: 'Gwen', role: 'Office manager for a group of barristers', say: 'Each barrister here works for themselves. I just run the building and the diary.',
      kind: 'culture', a: 'Person culture', why: 'In a person culture, the experts come first, and the organisation is only there to support them.',
      then: ['She wants them all on one booking system. What will work best?', ['Show each of them the time it saves', 'Tell them to start using it on Monday', 'Write it into their job descriptions'], 'She isn’t their boss, so orders won’t stick. They’ll only change if there’s something in it for each of them.'] },
    { who: 'Malik', role: 'Technician at a train depot', say: 'With overtime I’ve averaged 55 hours a week since summer. Nobody asked if I minded.',
      kind: 'rights', a: 'Working time', opts: ['Minimum wage', 'Equal pay', 'Working time', 'Unfair dismissal'], why: 'In the UK, the average week can’t go over 48 hours unless the worker has agreed to it in writing.',
      then: ['What’s the best fix for the depot?', ['Hire more people to share the hours', 'Pay Malik double, and carry on', 'Stop writing down his extra hours'], 'Tired staff make mistakes, which is dangerous on a railway. More money doesn’t make 55 hours safe, and hiding them is illegal.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Lewis', role: 'Chief executive of a chain of sports shops', say: 'Each shop picks its own stock, prices and staff. We just set the budget.',
      kind: 'structure', a: 'Decentralised', opts: ['Span of control', 'Delayering', 'Centralised', 'Decentralised'], why: 'In a decentralised firm, branches make big decisions for themselves, so each one can suit its own area.',
      then: ['What will be harder because of this?', ['Getting big discounts from suppliers', 'Stocking what local people want', 'Reacting to a new rival next door'], 'Shops that all order different things can’t buy in bulk as cheaply. Local stock and quick reactions are why firms do it.'] },
    { who: 'Una', role: 'Machine operator at a crisp factory', say: 'Twelve of us, from the shop floor to the top, meet each month to talk over the big plans.',
      kind: 'voice', a: 'Works council', opts: ['Trade union', 'Works council', 'Conciliation', 'Arbitration'], why: 'A works council brings staff and managers together to discuss plans. A trade union speaks for workers only.',
      then: ['Why would a firm choose to set one up?', ['Problems surface before they turn into rows', 'It means staff can’t join a union', 'It takes the decisions off managers'], 'Hearing worries early costs less than a strike. It doesn’t replace a union, and managers still make the final call.'] },
    { who: 'Dominic', role: 'Production manager at a bike factory', say: 'Last year 40 of us made 9,600 bikes. This year 45 of us made 9,900.',
      kind: 'perf', a: 'Productivity', ask: 'Which figure got worse?', why: 'Output per worker fell from 240 bikes to 220. The factory makes more in total, but each person makes less.',
      then: ['Which cause fits these figures best?', ['Five new people are still learning', 'A new machine has sped up the line', 'Bike shops are ordering fewer bikes'], 'New staff take time to get up to speed. A faster line would lift output per worker, and total output went up, not down.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Cem', role: 'Technician at a computer repair shop', say: 'Our boss says “sort it out between you”. Last week, three of us ordered the same part.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader leaves staff to decide. With nobody steering, people can end up doing the same job twice.',
      then: ['What’s the smallest fix that keeps their freedom?', ['A shared list of who’s doing what', 'The boss signs off every order', 'A rule book for each kind of repair'], 'A simple list stops the clashes, and staff still run their own work. Signing off everything swings to the other extreme.'] },
    { who: 'Anya', role: 'Data entry clerk at an estate agent', say: 'New software does everything I do, so there’s no post for me after March.',
      kind: 'exit', a: 'Redundancy', why: 'Redundancy is when the job itself is no longer needed. It isn’t about how well the person did it.',
      then: ['What should the firm do before it decides?', ['See if there’s another job she could do', 'Find someone cheaper for the same post', 'Tell her on the day that she has to go'], 'A fair process means talking to staff and looking for other roles. Hiring someone cheaper would show the job still exists.'] },
    { who: 'Robbie', role: 'Fruit picker on a strawberry farm', say: 'I get 75p for every kilo. In last week’s rain, that worked out at £8 an hour.',
      kind: 'pay', a: 'Piece rate', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A piece rate pays for each item made or picked, so pay goes up and down with output.',
      then: ['What must the farm do about last week?', ['Top him up to the minimum wage', 'Nothing, as he agreed to the rate', 'Move him to a drier part of the farm'], 'When the farm sets the hours, pay must reach the legal minimum for each one. A wet week is its risk, not his.'] }
  ] },
  /* ---------- week 7 ---------- */
  { lvl: 1, rounds: [
    { who: 'Blessing', role: 'New carer at a nursing home', say: 'My first three months are a trial. If it goes well, the job’s mine for good.',
      kind: 'people', a: 'Probation', why: 'A probation period lets both sides see if the job fits before it becomes permanent.',
      then: ['How should the home use the three months?', ['Give her feedback every few weeks', 'Say nothing until the last day', 'Give her the jobs nobody else wants'], 'Regular feedback gives her the chance to improve. A surprise on the last day is unfair, and wastes the cost of hiring her.'] },
    { who: 'Harvey', role: 'Elf at a garden centre’s grotto', say: 'I’m only here until Christmas Eve. Then the grotto packs up, and so do I.',
      kind: 'contract', a: 'Temporary', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], why: 'A temporary contract runs for a set time, such as the weeks before Christmas.',
      then: ['Why not hire permanent elves?', ['The work only lasts a few weeks', 'Temporary staff don’t need training', 'Elves don’t have to be paid'], 'Paying people all year for a December job would waste money. Temporary staff still need training, fair pay and holiday pay.'] },
    { who: 'Suki', role: 'Assistant at a toy shop', say: 'I sent head office an idea in May. I’ve never heard a thing.',
      kind: 'comms', a: 'No feedback', opts: ['Jargon', 'Overload', 'Wrong channel', 'No feedback'], why: 'Communication should go both ways. With no reply, she can’t tell if anyone has even read it.',
      then: ['What will happen if this carries on?', ['Staff will stop sending in ideas', 'Head office will get better ideas', 'Staff will work faster in the shop'], 'When ideas vanish, people stop bothering. Even a quick “not this time, and here’s why” keeps them coming.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Tilly', role: 'Claims adviser at an insurance firm', say: 'My commute is 14 steps. I do miss the gossip, though.',
      kind: 'flex', a: 'Home working', opts: ['Flexitime', 'Job share', 'Shift work', 'Home working'], why: 'Home working saves travel and office space, but it can leave people feeling cut off.',
      then: ['How can the firm help with the downside?', ['A day each week when the whole team comes in', 'A camera on her desk that’s always on', 'Longer hours, to keep her busy'], 'A shared day brings back the chat and the teamwork. Watching her all day would just show that nobody trusts her.'] },
    { who: 'Pavel', role: 'Owner of a family restaurant', say: 'There’s a card in the window and a post in the town’s online group: chef wanted.',
      kind: 'hire', a: 'Job advert', opts: ['Job description', 'Job advert', 'Shortlisting', 'Interview'], why: 'A job advert tells people about a vacancy, and gives them a reason to apply.',
      then: ['He’s had no replies. What should he add?', ['The pay and the hours', 'The history of the restaurant', 'A warning that it’s hard work'], 'Pay and hours are what most people look for first. Many scroll straight past a job that doesn’t say what it pays.'] },
    { who: 'Kirsty', role: 'Manager of a swimming pool', say: 'I’ve handed the weekend rota over to Jess. She plans it, and I just take a quick look.',
      kind: 'structure', a: 'Delegation', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'Delegation is passing a task, and the authority to do it, to someone below you.',
      then: ['Jess leaves a gap in the rota. What should Kirsty do?', ['Help her fix it, and let her do the next one', 'Take the rota back for good', 'Say nothing, to spare her feelings'], 'People learn by doing. Taking the job away knocks her confidence, and saying nothing leaves a shift with no lifeguard.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Ines', role: 'Trainee pilot at an airline', say: 'I’m in a simulator all week. I haven’t touched one of the real planes yet.',
      kind: 'train', a: 'Off-the-job', why: 'Off-the-job training happens away from the real work, here in a simulator.',
      then: ['Why is it worth the cost here?', ['She can practise emergencies safely', 'She’ll never need to fly with a trainer', 'It’s the cheapest way to train anyone'], 'A mistake in a simulator hurts nobody. It’s dear, but far cheaper than one in the air, and training on real flights comes next.'] },
    { who: 'Emeka', role: 'Forklift driver at a toy warehouse', say: 'They said I’m too young to lead a team. I’m 24, and I’ve been here five years.',
      kind: 'rights', a: 'Discrimination', opts: ['Equal pay', 'Working time', 'Discrimination', 'Unfair dismissal'], why: 'Treating someone worse because of their age, sex, race, religion or disability is discrimination, and it’s illegal.',
      then: ['How should the firm choose its team leaders?', ['Score everyone on the same skills', 'Pick whoever has worked there longest', 'Ask the team who they like the most'], 'A skills test gives every age a fair chance. Going by years of service can shut younger people out all over again.'] },
    { who: 'Niamh', role: 'HR manager at an animal charity', say: 'Two years ago there were 30 of us. Of those 30, 27 are still here.',
      kind: 'perf', a: 'Retention rate', why: 'Retention is the share of staff who stay. Here it’s 27 out of 30, or 90%. It’s the flip side of labour turnover.',
      then: ['What does the charity gain from this?', ['Skills and know-how stay in the team', 'It never has to train anybody', 'New faces keep the ideas fresh'], 'People who stay know the job, so less goes on hiring. With few new faces, though, it has to look elsewhere for fresh ideas.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Eddie', role: 'Bin lorry driver for a council', say: 'I pay £15 a month, and they deal with the bosses for all 400 of us.',
      kind: 'voice', a: 'Trade union', opts: ['Trade union', 'Works council', 'Conciliation', 'Arbitration'], why: 'A trade union represents its members, so they can bargain together and not one by one.',
      then: ['Why does bargaining as a group help?', ['The council can’t ignore 400 people', 'It means nobody can ever be sacked', 'Each member gets a pay deal of their own'], 'One driver is easy to turn down. Collective bargaining gets one deal for everyone, with far more weight behind it.'] },
    { who: 'Rachel', role: 'Lab assistant at a paint maker', say: 'I used to wash the test jars. Now I run the tests and sign off the results.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives someone harder work with more responsibility, not just more of the same.',
      then: ['What must the firm do to make it work?', ['Train her for the new tasks', 'Check every result she signs off', 'Keep jar washing as her main job'], 'Responsibility without training sets her up to fail. Checking everything she does takes the responsibility away again.'] },
    { who: 'Sean', role: 'Car cleaner at a hire firm', say: 'I found out I’d lost my bonus in the team’s group chat. All 20 of us read it.',
      kind: 'comms', a: 'Wrong channel', opts: ['Jargon', 'Overload', 'Wrong channel', 'Long chain'], why: 'Bad news about pay needs a private talk. A group chat is the wrong channel, however quick it is.',
      then: ['When is a group chat the right choice?', ['A last-minute change to today’s rota', 'A warning about someone’s work', 'The terms of a new contract'], 'Chats suit short, urgent news that everyone needs. Personal and legal matters need privacy and a proper record.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Quinn', role: 'Engineer at a large machine maker', say: 'In a good year we all get a slice. In a bad year there’s nothing extra.',
      kind: 'pay', a: 'Profit sharing', opts: ['Commission', 'Bonus', 'Profit sharing', 'Fringe benefits'], why: 'Profit sharing splits part of the firm’s profit between the staff, so they all gain when it does well.',
      then: ['Why might it not make Quinn work any harder?', ['One person’s effort hardly moves the total', 'The money arrives every single week', 'The best workers get nothing at all'], 'With hundreds of staff, slacking or shining barely changes your share. It builds loyalty more than daily effort.'] },
    { who: 'Mina', role: 'Buyer at a fashion chain', say: 'They think faster delivery will win people back. I asked our customers. They want better quality.',
      kind: 'change', a: 'Different view', why: 'Mina has looked at the facts and come to another conclusion. It isn’t fear, and she has nothing to lose.',
      then: ['How should the bosses respond?', ['Look at her evidence before going ahead', 'Promise her that her job is safe', 'Give her time to get used to the idea'], 'She could be right, and it’s cheap to find out now. The other two answer worries she doesn’t have.'] },
    { who: 'Jaya', role: 'Manager of a bank branch', say: 'They’ve got rid of all the area managers, so now I report straight to head office.',
      kind: 'structure', a: 'Delayering', opts: ['Span of control', 'Delayering', 'Delegation', 'Decentralised'], why: 'Delayering takes out a layer of managers. Costs fall, and messages have fewer steps to travel.',
      then: ['What’s the hidden cost for those who are left?', ['Wider spans and heavier workloads', 'More layers between them and the top', 'Fewer decisions to make by themselves'], 'The work of the people who left has to go somewhere. Without training and support, the ones who stay can burn out.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Elif', role: 'Case worker at a tax office', say: 'Everyone knows what their post covers. If it isn’t in the manual, we don’t do it.',
      kind: 'culture', a: 'Role culture', why: 'A role culture runs on rules, job titles and set duties. It’s steady and fair, but slow to change.',
      then: ['When does this culture struggle most?', ['When something new needs a fast answer', 'When the same task comes up every day', 'When everyone has to be treated alike'], 'Rules written for last year can’t cover a surprise. Routine work and equal treatment are what it does best.'] },
    { who: 'Joel', role: 'Upholsterer at a furniture factory', say: 'There’s £50 for beating the usual number. Nobody does. You’d never hear the end of it.',
      kind: 'theory', a: 'Mayo', why: 'Mayo’s studies found that groups set their own pace. Fitting in with workmates can matter more than a bonus.',
      then: ['What might work better?', ['A bonus the whole team can earn', 'Raising it to £100 a person', 'Naming the slowest worker each week'], 'A team target gets the group pulling the same way. A bigger solo prize or public shaming sets people against each other.'] },
    { who: 'Vera', role: 'Manager of a chain of dentists', say: 'Six of our dentists turn 65 by 2029, and training new ones takes years. I’m starting now.',
      kind: 'people', a: 'Workforce planning', why: 'Workforce planning means working out how many staff, with which skills, a firm will need in future.',
      then: ['What should she do first?', ['Work out how big the gap will really be', 'Advertise six jobs this afternoon', 'Ask all six to retire on the same day'], 'Some may work past 65, and the number of patients may change. Six adverts today could be too many, or too few.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Pearl', role: 'Coach driver for a tour company', say: 'I do 45 hours a week in summer and 25 in winter, but I get the same pay every month.',
      kind: 'flex', a: 'Annualised hours', opts: ['Flexitime', 'Shift work', 'Compressed hours', 'Annualised hours'], why: 'Annualised hours set a total for the year, so staff work more at busy times and less at quiet ones.',
      then: ['What does the tour company gain?', ['Less overtime to pay in the summer', 'The same number of staff in every week', 'Staff who work fewer hours in all'], 'The busy weeks come out of the yearly total, so it needs less overtime and fewer temps. The hours move, but they don’t shrink.'] },
    { who: 'Kenji', role: 'Pastry chef at a hotel', say: 'I got a pay rise, but they left my name off the award. Guess which one I remember.',
      kind: 'need', a: 'Esteem', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Esteem is about respect and recognition. The pay rise was welcome, but he wanted the credit for his work.',
      then: ['How can the hotel put it right?', ['Give him the credit, in public', 'Offer him a second pay rise', 'Send him on a team-building day'], 'Recognition is what was missing, so that’s what to give. More money or a day out answers a need he didn’t mention.'] },
    { who: 'Tanya', role: 'Recruiter at a bank', say: 'We had 212 CVs. The software cut them to ten, and all ten went to the same two universities.',
      kind: 'hire', a: 'Shortlisting', opts: ['Person spec', 'Job advert', 'Shortlisting', 'Interview'], why: 'Shortlisting cuts a pile of applications down to the few worth interviewing.',
      then: ['What should Tanya do about it?', ['Check the software’s choices for bias', 'Interview those ten, to save time', 'Ask for more CVs from those two places'], 'Software can copy old habits about who gets hired. Good people may have been ruled out unfairly, which can break the law.'] }
  ] },
  /* ---------- week 8 ---------- */
  { lvl: 1, rounds: [
    { who: 'Gloria', role: 'School cook for 31 years', say: 'I’m 67, and Friday’s my last day. Then it’s grandchildren and gardening.',
      kind: 'exit', a: 'Retirement', why: 'Retirement is when someone stops work for good, usually later in life, and often with a pension.',
      then: ['What should the school do before Friday?', ['Get her to pass on what she knows', 'Wait until term ends to look for a cook', 'Ask her to work one more year for free'], 'After 31 years she knows every recipe, supplier and allergy. Once she’s gone, all of that goes with her.'] },
    { who: 'Zac', role: 'Driver for a fruit and veg firm', say: 'I get £2,300 a month, whether we’re busy or quiet.',
      kind: 'pay', a: 'Salary', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A salary is a yearly sum, paid in equal parts each month.',
      then: ['What’s the drawback for the firm?', ['Working harder doesn’t earn him more', 'It can’t tell what its wage bill will be', 'He never knows what he’ll be paid'], 'A salary is steady for both sides, but hard work and coasting pay the same. Praise or a bonus can fill that gap.'] },
    { who: 'Maja', role: 'Swimming teacher at a leisure centre', say: 'Our manager asked all of us how to plan the summer timetable, and used our ideas.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader asks the team, and takes their views into account.',
      then: ['What’s the downside of asking everyone?', ['It takes longer to decide', 'Staff feel left out', 'Good ideas get missed'], 'Meetings take time. But staff tend to back a plan they helped to make, so it’s often worth the wait.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Ryan', role: 'Icer at a cake factory', say: 'Last year each of us iced 90 cakes an hour. With the new nozzle, it’s 120.',
      kind: 'perf', a: 'Productivity', why: 'Productivity is output per worker. It has gone up by a third, from 90 to 120.',
      then: ['What’s the main gain for the factory?', ['Each cake costs less to make', 'Each cake sells for a higher price', 'It needs more people on the line'], 'The same wages now cover more cakes, so the labour cost of each one falls. Shoppers don’t pay more for faster icing.'] },
    { who: 'Sunita', role: 'Bus driver in a big city', say: 'None of us is going in on Thursday. We’ll lose a day’s pay, but the buses won’t run.',
      kind: 'voice', a: 'Strike', opts: ['Trade union', 'Overtime ban', 'Work to rule', 'Strike'], why: 'In a strike, workers refuse to work, and give up their pay, to put pressure on their employer.',
      then: ['Why might the bus company want to settle fast?', ['It’s losing fares, and passengers’ trust', 'It has to pay the drivers double', 'It has more drivers than it needs'], 'Each day without buses costs it fares, and some passengers won’t come back. It doesn’t have to pay anyone on strike.'] },
    { who: 'Haris', role: 'Shelf stacker at a DIY store', say: 'The canteen’s nicer and the pay’s up. I’m less fed up, but I’m no keener.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said pay and conditions are hygiene factors. Getting them right stops complaints, but doesn’t motivate.',
      then: ['What might make Haris keener?', ['Running the paint section himself', 'A smarter uniform and a bigger locker', 'Another 20p an hour'], 'Responsibility is one of Herzberg’s motivators. A locker, a uniform and 20p are just more hygiene factors.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Paige', role: 'Sacked from a furniture store', say: 'I was off ill for two days, and they got rid of me by text. I’d been there four years.',
      kind: 'rights', a: 'Unfair dismissal', opts: ['Minimum wage', 'Working time', 'Health and safety', 'Unfair dismissal'], why: 'To sack someone, a firm needs a fair reason and a fair process. Two days off ill and a text is neither.',
      then: ['What should Paige do first?', ['Appeal in writing, and contact Acas', 'Turn up on Monday as if nothing happened', 'Leave it for a year, then decide'], 'An appeal might fix it. If it doesn’t, there’s a strict time limit for claims, and Acas gives free advice.'] },
    { who: 'Finn', role: 'Junior analyst at a bank', say: 'I’m learning to code from online videos. If I pass the exam, they’ll pay for it.',
      kind: 'train', a: 'Self-learning', why: 'Self-learning means studying by yourself, at your own pace, often online.',
      then: ['What’s the biggest risk with this kind of training?', ['He gives up, with nobody to help him', 'He has to learn at the class’s speed', 'It costs the bank more than a course'], 'It’s cheap and he can go at his own pace, but it’s easy to stop when it gets hard. A weekly check-in would help.'] },
    { who: 'Olga', role: 'Night manager at a cold store', say: 'By the time the message got down to us, “by Friday” had turned into “by tonight”.',
      kind: 'comms', a: 'Long chain', opts: ['Overload', 'Wrong channel', 'No feedback', 'Long chain'], why: 'Everyone who passes a message on can change it a little. The more steps there are, the more it drifts.',
      then: ['What’s the best way to stop this?', ['Send one written message to everybody', 'Add a manager to check each step', 'Ask people to pass it on faster'], 'If everyone gets the same words, nothing changes on the way. Another manager is just one more step.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Abbie', role: 'Firefighter', say: 'At a fire, the chief shouts and we move. Back at base, we all chip in with ideas.',
      kind: 'style', a: 'Autocratic', ask: 'Which style does the chief use at a fire?', why: 'With lives at risk there’s no time for a debate, so one person gives clear orders.',
      then: ['What is the chief getting right?', ['Changing style to suit the moment', 'Using the same style all the time', 'Leaving the crew to choose who leads'], 'Orders suit an emergency. Planning goes better with everyone’s ideas. Good leaders can switch from one to the other.'] },
    { who: 'Charlie', role: 'Rider who delivers takeaways', say: 'I’m paid per drop and I log on when I like. If I’m ill, I earn nothing.',
      kind: 'contract', a: 'Freelance', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], why: 'Charlie is self-employed and paid for each job, so there’s freedom, but no sick pay or holiday pay.',
      then: ['Why might the app like its riders to work this way?', ['It only pays when there’s an order', 'It can tell them when to work', 'It keeps the same riders for years'], 'Riders cost it nothing when it’s quiet. But it can’t make them turn up, and they can switch to a rival at any time.'] },
    { who: 'Laila', role: 'Supervisor at a card factory', say: 'There’s no point giving an award to someone who’s worried about the rent. Basics first.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said people try to meet their basic needs first, and only then look for respect and growth.',
      then: ['One worker is secure, but has no friends there. What next?', ['Move her to a small, friendly team', 'Give her an award at the next meeting', 'Send her on a management course'], 'Social needs are the next step up. An award meets esteem and a course meets self-actualisation, which come later.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Neil', role: 'Clerk at a solicitor’s office', say: 'I know the new system’s better. But I’ve done it this way for 22 years, and I just panic.',
      kind: 'change', a: 'Fear of change', why: 'Neil agrees with the change but finds it hard to cope with. Kotter and Schlesinger called it a low tolerance for change.',
      then: ['What would help Neil most?', ['Small steps, with time to practise', 'Figures that prove the system is better', 'A bonus if he switches by Monday'], 'He already knows it’s better, so more proof won’t help. A Monday deadline would only add to the panic.'] },
    { who: 'Iris', role: 'Team leader at a data firm', say: 'I look after four people. The last manager had eleven, and never got anything else done.',
      kind: 'structure', a: 'Span of control', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'This is how many people report to one manager. It has been cut from eleven to four.',
      then: ['What’s the downside of small teams like this?', ['More managers to pay, and more layers', 'Less time for each member of the team', 'Managers who hardly know their staff'], 'Small teams get plenty of support, but the firm needs more managers to cover everyone. The other two come with big teams.'] },
    { who: 'Dana', role: 'Trainer at a call centre', say: 'She hears us out, makes up her own mind, then tells us it’s for our own good.',
      kind: 'style', a: 'Paternalistic', why: 'She listens and cares, but still decides alone, like a parent. In a democratic style, staff help to decide.',
      then: ['When could this style wear thin?', ['When staff have the skills to decide', 'When staff are new and unsure', 'When staff like to feel looked after'], 'Experts get tired of being told what’s good for them. New staff may be glad of someone who looks out for them.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Darius', role: 'Shop steward at an airport', say: 'She never says who’s right. She goes from room to room until both sides can agree.',
      kind: 'voice', a: 'Conciliation', opts: ['Trade union', 'Works council', 'Conciliation', 'Arbitration'], why: 'A conciliator helps the two sides reach their own deal. An arbitrator would hear them both, then decide for them.',
      then: ['It’s July. Why does that help the workers?', ['A strike now would hit the busiest weeks', 'Talks move faster in good weather', 'It’s easy to hire new staff in summer'], 'Bargaining power depends on what each side could lose. A walkout in peak season would cost the airport far more than in January.'] },
    { who: 'Miles', role: 'Manager of a courier depot', say: 'I pay top rates for every drop, and output has soared. But half of them have quit.',
      kind: 'theory', a: 'Taylor', ask: 'Whose ideas is Miles following?', why: 'Taylor thought money drives effort, so pay by results lifts output. He gave far less thought to boredom and burnout.',
      then: ['What’s the missing piece?', ['Work that people want to stay for', 'An even higher rate for each drop', 'Tighter timing of every round'], 'Money bought output, but not loyalty. Variety, respect and a say in the work are what Mayo or Herzberg would add.'] },
    { who: 'Anika', role: 'Ride operator at a theme park', say: 'I turned the promotion down. It’s more money, but I’d lose my team, and they’re my best mates.',
      kind: 'need', a: 'Social', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], ask: 'Which of Maslow’s needs won here?', why: 'Anika chose friends over status and pay, so her social needs came out on top.',
      then: ['What does this show about Maslow’s ladder?', ['It’s a guide, and people differ', 'Everyone climbs it in the same order', 'Money always comes out on top'], 'Maslow himself said the order isn’t fixed. Good managers ask what each person wants, and don’t guess it from a chart.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Rekha', role: 'Project manager at a charity', say: 'Nobody wrote down what the role covers. Now two people each think it’s the other’s job.',
      kind: 'hire', a: 'Job description', opts: ['Job description', 'Person spec', 'Job advert', 'Reference'], why: 'A job description sets out the duties of a role. The person spec covers the skills someone needs to do it.',
      then: ['How much detail should Rekha write?', ['The main duties, with room to adapt', 'Every task, however small it is', 'One short line, to keep it flexible'], 'Too vague and jobs get missed. Too strict and people say “that’s not my job”. The main duties, with some give, is the balance.'] },
    { who: 'Will', role: 'Baggage handler at an airport', say: 'We’ll work our normal week, but nobody’s picking up extra Sundays until this is settled.',
      kind: 'voice', a: 'Overtime ban', opts: ['Trade union', 'Overtime ban', 'Work to rule', 'Strike'], why: 'In an overtime ban, staff work their normal hours but refuse to do any extra.',
      then: ['Why could this hit the airport hard?', ['It counts on extra hours at weekends', 'Nobody is turning up for work', 'It still has to pay for the overtime'], 'A firm that’s short of staff leans on overtime, so losing it means delays. Normal shifts still go ahead, so it isn’t a strike.'] },
    { who: 'Zoe', role: 'Owner of three cafés', say: 'Staff ask the shift lead, who asks the manager, who asks me. It took a week to buy a mop.',
      kind: 'structure', a: 'Chain of command', opts: ['Span of control', 'Chain of command', 'Delegation', 'Decentralised'], why: 'The chain of command is the line that orders and requests travel along. The longer it is, the slower things get.',
      then: ['What’s the simplest fix?', ['Let managers spend up to £50 themselves', 'Hire a deputy to deal with requests', 'Have all the staff email Zoe directly'], 'Handing small decisions down speeds things up. A deputy makes the chain longer, and all those emails would bury her.'] }
  ] }
];
const GLOSS = {}, CANON = [];
for (const k of Object.keys(KINDS)) for (const [n, g] of KINDS[k][1]) { GLOSS[n] = g; CANON.push(n); }
/* into the shape the game uses: q1 is the idea, its options in their fixed order; q2 is the move, best one first */
const person = p => {
  const names = (p.opts || KINDS[p.kind][1].map(x => x[0])).slice().sort((x, y) => CANON.indexOf(x) - CANON.indexOf(y));
  return { who: p.who, role: p.role, say: p.say, kind: p.kind,
    q1: { ask: p.ask || KINDS[p.kind][0], opts: names.map(n => [n, GLOSS[n]]), a: names.indexOf(p.a), why: p.why },
    q2: { ask: p.then[0], opts: p.then[1].map(m => [m]), a: 0, why: p.then[2] } };
};
const days = DAYS.map(d => ({ lvl: d.lvl, rounds: d.rounds.map(person) }));
days.KINDS = KINDS; days.CANON = CANON; days.RAW = DAYS;
return days;
})();
if (typeof module !== 'undefined') module.exports = STAFF;
