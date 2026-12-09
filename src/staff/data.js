/* Staffroom: three people at work say what's on their mind. For each, two questions: first, which idea is behind it
   (a motivation theory, a leadership style, a way to pay, one of Maslow's needs, a way to design a job, a kind of
   training, a contract or a word for how a firm is organised), then what should happen next. One go at each; every
   answer comes with its reason. 28 days, levels by weekday: Monday gentle, Saturday the hardest.
   Everyone and every firm here is made up. */
const STAFF = (() => {
/* the ideas of each kind, in the order they always show, so players learn where to look: theories by date,
   leadership styles from most to least control, pay from fixed to shared, needs up Maslow's ladder */
const KINDS = {
  theory: ['Which theory explains this?', [['Taylor', 'money motivates'], ['Mayo', 'teams and attention'], ['Maslow', 'a ladder of needs'], ['Herzberg', 'hygiene and motivators']]],
  style: ['Which leadership style is this?', [['Autocratic', 'the boss decides'], ['Paternalistic', 'the boss decides, caring for staff'], ['Democratic', 'the team has a say'], ['Laissez-faire', 'staff decide']]],
  pay: ['Which kind of pay or reward is this?', [['Salary', 'the same pay each month'], ['Piece rate', 'pay per item made'], ['Commission', 'a share of each sale'], ['Bonus', 'extra for hitting a target'], ['Profit sharing', 'a slice of the firm’s profit'], ['Fringe benefits', 'perks, like a gym pass']]],
  need: ['Which of Maslow’s needs is this about?', [['Physiological', 'food, warmth, rest'], ['Safety', 'security and a safe job'], ['Social', 'friends and belonging'], ['Esteem', 'respect and recognition'], ['Self-actualisation', 'reaching your potential']]],
  method: ['What is this way of working called?', [['Job rotation', 'moving between tasks'], ['Job enlargement', 'more tasks, same level'], ['Job enrichment', 'harder work, more responsibility'], ['Empowerment', 'the power to decide']]],
  train: ['Which kind of training is this?', [['Induction', 'getting new staff started'], ['On-the-job', 'learning while working'], ['Off-the-job', 'courses away from work'], ['Self-learning', 'studying on your own']]],
  contract: ['Which kind of contract is this?', [['Full-time', 'a full working week'], ['Part-time', 'fewer, regular hours'], ['Zero-hours', 'no set hours'], ['Temporary', 'for a fixed time'], ['Freelance', 'self-employed, paid per job']]],
  structure: ['Which idea is this about?', [['Span of control', 'how many report to one boss'], ['Chain of command', 'the line of authority'], ['Delayering', 'removing a layer of managers'], ['Delegation', 'passing work and authority down'], ['Centralised', 'decisions made at the top'], ['Decentralised', 'decisions made lower down']]]
};
/* each person: what they say, the idea behind it (a) and why, then a second question as [ask, [best, two others], why].
   ask overrides the first question; opts picks the four ideas to show when a kind has more than four */
const DAYS = [
  /* ---------- week 1 ---------- */
  { lvl: 1, rounds: [
    { who: 'Priya', role: 'Packer at a warehouse', say: 'If I got paid for every box I packed, I’d pack twice as many.',
      kind: 'theory', a: 'Taylor', why: 'Taylor said workers are driven mainly by money, so pay linked to output gets more done.',
      then: ['What should her manager try?', ['Pay per box, with quality checks', 'A team night out', 'Tell her to work faster'], 'A piece rate rewards output, and the checks stop rushed, sloppy work.'] },
    { who: 'Gail', role: 'Owner of a call centre', say: 'I make every decision here. Staff just do as they’re told.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader decides alone and gives orders, with little input from staff.',
      then: ['Her best staff keep leaving. What should she try?', ['Ask the team for ideas before deciding', 'Make the rules stricter', 'Let staff decide everything'], 'A more democratic style makes skilled staff feel valued, so they’re more likely to stay.'] },
    { who: 'Ellie', role: 'New receptionist at a dental surgery', say: 'On day one they showed me round, went through the fire drill and introduced me to everyone.',
      kind: 'train', a: 'Induction', why: 'Induction training gets new staff started: the building, the rules, safety and the people.',
      then: ['Why is a good induction worth it?', ['New staff settle in, and stay longer', 'No more training is ever needed', 'The surgery can pay her less'], 'Staff who feel welcome get up to speed faster and are less likely to leave early, which saves recruiting again.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Tom', role: 'Barista at a café chain', say: 'The pay’s fine. But in two years, nobody has ever said well done.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said pay is a hygiene factor: it stops people being unhappy, but praise and responsibility are what motivate.',
      then: ['What would motivate Tom most?', ['Praise, and more responsibility', 'A 2% pay rise', 'Nothing: his pay is fine'], 'Recognition and responsibility are Herzberg’s motivators. More pay won’t make Tom feel valued.'] },
    { who: 'Mia', role: 'Sales rep for a solar panel firm', say: 'I’d stay late every night if I got a share of what I sell.',
      kind: 'pay', a: 'Commission', opts: ['Salary', 'Piece rate', 'Commission', 'Profit sharing'], ask: 'Which way of paying does she want?', why: 'Commission pays a share of each sale, so it rewards selling more.',
      then: ['How should it be set up?', ['Commission on top of a basic wage', 'Commission only, no basic pay', 'A fixed wage only'], 'A basic wage gives her security, and commission a reason to sell more. Commission only means a bad month leaves her with nothing.'] },
    { who: 'Kwame', role: 'Worker at a car factory', say: 'Every week I move to a different part of the line, so I never get bored.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff between tasks for variety. The tasks themselves are no harder.',
      then: ['What else does the factory gain?', ['Staff who can cover for each other', 'Lower wages for everyone', 'Fewer managers to pay'], 'When people can do several jobs, the line keeps running when someone is off sick.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Sam', role: 'New starter at a hotel, no fixed hours', say: 'I just need to know there’ll be shifts next month. Then I’ll worry about the rest.',
      kind: 'need', a: 'Safety', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs is Sam missing?', why: 'Safety needs are about security, like steady work and income. Sam can’t think about higher needs until that’s sorted.',
      then: ['What would help Sam most?', ['A contract with set hours', 'A route to promotion', 'An invite to the staff quiz'], 'Set hours meet his need for security. Promotion and social events meet higher needs, which come later.'] },
    { who: 'Lena', role: 'Worker at a biscuit factory', say: 'Since we started working in teams and managers actually listen, I like coming in.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found people work better when they belong to a team and someone takes an interest in them.',
      then: ['How can the factory keep this up?', ['Keep the teams, and meet them often', 'Go back to working alone', 'A bonus for the best single worker'], 'It protects the social side Mayo found so powerful. A bonus for one person could set the team against each other.'] },
    { who: 'Ravi', role: 'Designer at a games studio', say: 'My manager leaves us to get on with it. I love the freedom.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader hands decisions to the team and steps back.',
      then: ['When does this style work best?', ['With skilled staff and clear goals', 'With brand-new trainees', 'In an emergency'], 'Freedom suits experts who know their job, as long as everyone knows the target. Trainees and emergencies need clear direction.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Hannah', role: 'Sales assistant at a garden centre', say: 'The owner decides everything, but she always asks after our families and looks after us.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader makes the decisions, but with staff welfare in mind, like a parent.',
      then: ['Hannah has ideas to boost sales. What’s the snag?', ['Staff rarely get a say', 'Staff feel nobody cares', 'Nobody makes any decisions'], 'Staff feel cared for, but they still don’t get a say, so good ideas from the shop floor can be missed.'] },
    { who: 'Dev', role: 'Delivery driver for a parcel firm', say: 'I get £1.20 for every parcel I drop off, so I go as fast as I can.',
      kind: 'pay', a: 'Piece rate', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A piece rate pays for each item done, so more parcels means more pay.',
      then: ['What problem might this cause?', ['Rushing, so parcels get damaged', 'Taking longer over each drop', 'Turning down extra parcels'], 'Paying per parcel rewards speed, not care. The firm needs checks so quality doesn’t slip.'] },
    { who: 'Zainab', role: 'Assistant at a bakery', say: 'I work 16 hours a week, the same days every week, so I can study too.',
      kind: 'contract', a: 'Part-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'Part-time staff work fewer hours than full-time, usually on a regular pattern.',
      then: ['Why might the bakery want part-time staff?', ['Extra hands for the busiest times', 'They need no training', 'They get no holiday pay'], 'Part-timers can cover the lunchtime rush, so the bakery isn’t paying for quiet hours. They still get holiday and training.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Josh', role: 'Call handler at an insurance firm', say: 'I answer the same five questions all day. I’m bored stiff.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said interesting work and a sense of achievement are motivators. Josh has neither.',
      then: ['What should his manager try?', ['Let him take the tricky cases too', 'A bonus for every call answered', 'Longer breaks'], 'That’s job enrichment: more challenge and responsibility. A bonus per call would just rush the same boring calls.'] },
    { who: 'Mrs Okafor', role: 'Manager of a care home', say: 'Before we change the rota, let’s all vote on it.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader involves the team in decisions, here by a vote.',
      then: ['A resident falls ill at night. Should staff vote on what to do?', ['No: one person must decide, fast', 'Yes: always ask everyone', 'Each carer does what they think'], 'Voting is slow. In an emergency, a clear autocratic call is safest.'] },
    { who: 'Farid', role: 'Area manager for a chain of gyms', say: 'Fourteen gym managers report to me. I can’t get round them all.',
      kind: 'structure', a: 'Span of control', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'Span of control is how many people report to one manager. Farid’s is very wide.',
      then: ['What would help most?', ['Split the gyms into two areas', 'Weekly email reports instead', 'Daily calls with every manager'], 'Two areas, each with a manager, narrows the span so every gym gets support. Emails or calls don’t give him more time.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Bea', role: 'Nurse at a private clinic', say: 'I’ve run this ward for years, but the new consultant talks over me as if I’m a student.',
      kind: 'need', a: 'Esteem', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Esteem needs are about respect and status. Being talked over attacks both, even though Bea’s job is secure.',
      then: ['What should the clinic do?', ['Have the consultant ask for her view', 'Give her a one-off bonus', 'Move her to another ward'], 'Respect is the missing need, so it has to come from how she’s treated. Money or a move doesn’t fix that.'] },
    { who: 'Owen', role: 'Engineer at a water company', say: 'They cut the middle managers. Now I report straight to a director, and decisions are quicker.',
      kind: 'structure', a: 'Delayering', opts: ['Span of control', 'Chain of command', 'Delayering', 'Centralised'], ask: 'What has the company done?', why: 'Delayering removes a layer of management. The chain of command gets shorter, so decisions move faster.',
      then: ['What’s the risk for the director?', ['Too many people to manage', 'A longer chain of command', 'More managers to pay'], 'With the middle layer gone, more people report to each director: a wider span of control, which can overload them.'] },
    { who: 'Amara', role: 'Software tester at a bank', say: 'I plan my own week, choose my tools and fix problems without asking first.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the authority to decide how they do their work.',
      then: ['What does the bank need for this to work?', ['Train her well, and trust her calls', 'Check every decision she makes', 'Pay her less for the freedom'], 'Empowerment only works if staff have the skills to decide well, and managers don’t take decisions back.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Callum', role: 'Chef at a hotel restaurant', say: 'If the kitchen hits its food-waste target this month, we all get £100 extra.',
      kind: 'pay', a: 'Bonus', opts: ['Piece rate', 'Commission', 'Bonus', 'Profit sharing'], why: 'A bonus is extra pay, on top of wages, for hitting a target.',
      then: ['How could this backfire?', ['Smaller portions, to cut waste', 'Cooks wasting more on purpose', 'Cooks refusing to work as a team'], 'Targets often get hit the easiest way. Smaller portions cut waste but upset diners, so targets need thought.'] },
    { who: 'Freya', role: 'Trainee accountant at a law firm', say: 'The firm pays for my college course, one day a week away from the office.',
      kind: 'train', a: 'Off-the-job', why: 'Off-the-job training happens away from the workplace, like a college course.',
      then: ['Once she qualifies, what’s the firm’s biggest worry?', ['A rival offers her a better job', 'She forgets what she learned', 'She wants less responsibility'], 'Training makes staff more valuable, to rivals too. Many firms ask staff to stay a set time or repay the fees.'] },
    { who: 'Kai', role: 'Picker at an online shop’s warehouse', say: 'Eight weeks of work over Christmas, then my contract ends.',
      kind: 'contract', a: 'Temporary', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'A temporary contract lasts a fixed time, which suits a busy season.',
      then: ['Why use temporary staff at Christmas?', ['Orders jump, then fall back', 'They never need training', 'They can be paid below the minimum wage'], 'Demand is seasonal, so extra staff are only needed for the rush. They still need training and at least the minimum wage.'] }
  ] },
  /* ---------- week 2 ---------- */
  { lvl: 1, rounds: [
    { who: 'Lucy', role: 'Cleaner at an office block', say: 'Our team has a laugh, we look out for each other, and the supervisor always stops for a chat.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found that belonging to a team, and managers taking an interest, makes people work better.',
      then: ['How can the firm keep this going?', ['Keep the team together', 'Split the team up every week', 'Stop the supervisor chatting'], 'Mayo showed that close, happy teams work harder. Splitting them up would lose that.'] },
    { who: 'Marcus', role: 'Manager of a shoe shop', say: 'I get the same £2,100 every month, however busy the shop is.',
      kind: 'pay', a: 'Salary', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A salary is a fixed amount a year, paid in equal monthly parts.',
      then: ['Why might a firm choose salaries?', ['Steady pay, and easy to budget for', 'It rewards the fastest workers', 'It pays more in busy months'], 'A salary gives staff security and makes wage costs easy to plan. It doesn’t reward extra effort, though.'] },
    { who: 'Aisha', role: 'Waiter at a pizza restaurant', say: 'I don’t have set hours. They text me when they need me, and some weeks it’s nothing.',
      kind: 'contract', a: 'Zero-hours', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Temporary'], why: 'A zero-hours contract has no set hours: staff work when they’re asked.',
      then: ['What’s good about it for the restaurant?', ['Staff only when it’s busy', 'Staff who always say yes', 'Loyal staff who never leave'], 'The restaurant only pays for the hours it needs. But staff with no steady income may leave for a steadier job.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Ben', role: 'Labourer on a building site', say: 'The site’s unsafe. I don’t care about a bonus, I just want to go home in one piece.',
      kind: 'need', a: 'Safety', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Safety needs include a safe place to work. Until that’s met, a bonus means little.',
      then: ['What should the site manager do first?', ['Fix the safety problems', 'Offer a bigger bonus', 'Hold a team party'], 'Maslow said lower needs come first. A bonus or a party won’t help while people feel unsafe.'] },
    { who: 'Rosa', role: 'Manager of a sandwich bar', say: 'Staff used to just make sandwiches. Now they take orders, work the till and clean up too.',
      kind: 'method', a: 'Job enlargement', why: 'Job enlargement adds more tasks at the same level, for variety.',
      then: ['What’s the risk?', ['Staff see it as just more work', 'Staff get bored of one task', 'Wages go down'], 'More tasks at the same level add variety, but with no more pay or say, staff may see it as more work for the same money.'] },
    { who: 'Jamal', role: 'Supervisor at a supermarket', say: 'The store manager asked me to sort out the staff rota, and gave me the final say on it.',
      kind: 'structure', a: 'Delegation', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'Delegation is passing a task, and the authority to do it, down to someone else.',
      then: ['How does this help the store manager?', ['More time for bigger decisions', 'Less work for Jamal', 'Fewer staff are needed'], 'Delegating frees the manager for bigger jobs, and gives Jamal a chance to grow.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Chloe', role: 'Accounts clerk at a builders’ merchant', say: 'Eight years of the same invoices. I want something that stretches me.',
      kind: 'need', a: 'Self-actualisation', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Self-actualisation is the top of Maslow’s ladder: growing and reaching your potential.',
      then: ['What would help most?', ['Train her to run the accounts', 'A new desk chair', 'More invoices to process'], 'A bigger challenge, with training, lets Chloe grow. More of the same work, or nicer kit, won’t.'] },
    { who: 'Tariq', role: 'Manager at a printing firm', say: 'Before we buy the new press, I want to hear from everyone who’ll use it.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader involves staff in decisions and listens to their views.',
      then: ['Staff choose a press that’s over budget. What now?', ['Share the budget and decide together', 'Overrule them without a word', 'Buy it anyway, whatever the cost'], 'Democratic leaders share the facts so the team can decide well. Overruling them in silence would undo the trust.'] },
    { who: 'Nadia', role: 'Trainee hairdresser', say: 'I watch the senior stylist, then try it on real customers while she checks.',
      kind: 'train', a: 'On-the-job', why: 'On-the-job training happens at work: learning by doing, with someone experienced.',
      then: ['Why might the salon prefer this?', ['It’s cheap, and she works while learning', 'Customers love being practised on', 'Nobody has to teach her'], 'She earns money for the salon while learning. The risk is mistakes with real customers, so she needs close checks.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Isaac', role: 'Manager at a recycling plant', say: 'We tried brighter lights, then dimmer ones. Output rose both times. I think staff just felt noticed.',
      kind: 'theory', a: 'Mayo', why: 'Mayo’s Hawthorne studies found the same: output rose because workers felt someone cared, not because of the lights.',
      then: ['How can Isaac keep output up?', ['Keep taking a real interest in staff', 'Keep changing the lights', 'Pay per tonne sorted'], 'It was the attention that mattered. Changing the lights again would miss the point.'] },
    { who: 'Grace', role: 'Manager of a charity shop', say: 'I run the shop, but head office decides the prices, the layout and even the window.',
      kind: 'structure', a: 'Centralised', opts: ['Chain of command', 'Delegation', 'Centralised', 'Decentralised'], why: 'In a centralised firm, the big decisions are made at the top, by head office.',
      then: ['What does the charity gain?', ['Every shop looks and prices the same', 'Each shop suits its own town', 'Shop managers feel trusted'], 'Central control keeps the brand the same everywhere. The cost: local managers can’t adapt to their own customers.'] },
    { who: 'Leo', role: 'Cook at a burger chain', say: 'Every year, the company shares part of its profit among all of us.',
      kind: 'pay', a: 'Profit sharing', opts: ['Salary', 'Commission', 'Bonus', 'Profit sharing'], why: 'Profit sharing gives staff a slice of the firm’s profit, so they gain when it does well.',
      then: ['Why might it not change how hard Leo works?', ['His effort barely moves the total', 'He gets it whatever happens', 'It’s paid every day'], 'In a big firm, one cook hardly changes the total profit, so the link is weak. It does build loyalty.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Sophie', role: 'Usher at a cinema', say: 'I get a free gym pass, free films and a staff discount. The pay’s still low, though.',
      kind: 'pay', a: 'Fringe benefits', opts: ['Salary', 'Bonus', 'Profit sharing', 'Fringe benefits'], why: 'Fringe benefits are perks on top of pay, like free films, a gym pass or discounts.',
      then: ['Will the perks keep Sophie?', ['Not if her pay is too low to live on', 'Yes: perks matter more than pay', 'Only if she gets even more perks'], 'Perks help, but pay that’s too low is a problem perks can’t fix. Herzberg would call it a hygiene factor.'] },
    { who: 'Ade', role: 'Team leader at a warehouse', say: 'The boss says do it her way, no questions. It’s quick, but nobody suggests anything any more.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader gives orders and expects them followed. It’s fast, but it shuts down ideas.',
      then: ['When is her style the right choice?', ['A forklift crash needs sorting now', 'Planning next year’s layout', 'Choosing the new uniform'], 'In a crisis, fast, clear orders help. For planning, staff ideas lead to better decisions.'] },
    { who: 'Ruby', role: 'Assistant at a phone shop', say: 'I used to just serve on the till. Now I train new starters and run the Saturday shift.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives more challenging work and responsibility, not just more of the same.',
      then: ['How is this different from job enlargement?', ['Harder tasks, not just more tasks', 'It always comes with a pay rise', 'It means moving to a new shop'], 'Enlargement adds tasks at the same level. Enrichment adds responsibility, which Herzberg said motivates.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Hugo', role: 'Mechanic at a car dealer', say: 'They doubled our bonus, but people still quit. It’s the shouting manager and the broken kit.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said poor hygiene factors, like a bad manager or broken kit, make people unhappy. Money can’t make up for them.',
      then: ['What should the dealer fix first?', ['The manager, and the kit', 'An even bigger bonus', 'A TV for the staff room'], 'Poor hygiene factors must be fixed before anything can motivate. A bigger bonus just wastes money.'] },
    { who: 'Mei', role: 'Head of design at a fashion brand', say: 'I set the season’s theme. After that, the designers choose the fabrics, colours and styles.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader sets the goal, then lets skilled staff make the decisions.',
      then: ['A new designer keeps missing deadlines. What should Mei do?', ['Give him clearer direction for now', 'Leave him to it, like the others', 'Sack him at once'], 'Good leaders adapt. Freedom suits experienced staff, but a new starter may need more guidance at first.'] },
    { who: 'Ollie', role: 'Depot manager at a builders’ merchant', say: 'Each depot now sets its own prices to match local rivals. We don’t ask head office.',
      kind: 'structure', a: 'Decentralised', opts: ['Chain of command', 'Delegation', 'Centralised', 'Decentralised'], ask: 'How is the firm organised?', why: 'A decentralised firm passes decisions down to managers closer to their customers.',
      then: ['What’s the risk for the firm?', ['Prices differ from depot to depot', 'Decisions take far longer', 'Head office must approve everything'], 'Local decisions are quicker and suit local markets, but the firm loses some control and consistency.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Ivy', role: 'Worker at a chocolate factory', say: 'Each of us does one tiny task, over and over, the way the manager says is fastest.',
      kind: 'theory', a: 'Taylor', why: 'Taylor split work into small, simple tasks, each done the one best way, with pay linked to output.',
      then: ['What’s the downside?', ['Staff get bored, and feel like machines', 'Output always falls', 'It needs highly skilled staff'], 'It can raise output, but dull, repeated work with no say can leave staff bored and unhappy.'] },
    { who: 'Elijah', role: 'Sales assistant at a bike shop', say: 'I learn about new bikes from videos and guides on my phone, whenever it suits me.',
      kind: 'train', a: 'Self-learning', why: 'Self-learning means staff study on their own, using guides, videos or online courses.',
      then: ['What’s the catch?', ['Some staff won’t keep it up', 'It’s the dearest kind of training', 'It needs a classroom'], 'It’s cheap and flexible, but it relies on staff staying motivated, and nobody checks they’ve understood.'] },
    { who: 'Pippa', role: 'Web designer', say: 'Three firms use me, but none of them employ me. They pay me per project.',
      kind: 'contract', a: 'Freelance', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], ask: 'How does Pippa work?', why: 'Freelancers are self-employed. Firms pay them per job, with no wages, holiday or sick pay.',
      then: ['Why would a firm use her?', ['Expert skills only when needed', 'She must do whatever they say', 'She’s always cheaper per hour'], 'A firm gets expert skills for a project with no wage to pay all year. Freelancers often cost more per hour.'] }
  ] },
  /* ---------- week 3 ---------- */
  { lvl: 1, rounds: [
    { who: 'Kofi', role: 'Driver at a bus company', say: 'My boss lets the team make all the decisions. She hardly ever steps in.',
      kind: 'style', a: 'Laissez-faire', why: 'A laissez-faire leader leaves the decisions to the team.',
      then: ['Two drivers keep arguing over shifts. What should she do?', ['Step in and settle it', 'Leave them to it', 'Sack them both'], 'Hands-off leaders still need to step in when things go wrong, or problems grow.'] },
    { who: 'Maisie', role: 'Assistant at a sports shop', say: 'If our shop beats its sales target this month, we all get an extra £200.',
      kind: 'pay', a: 'Bonus', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A bonus is a one-off payment for hitting a target.',
      then: ['Why set the target for the whole shop?', ['Staff pull together as a team', 'It’s cheaper than wages', 'Nobody has to work hard'], 'A shop-wide target gets everyone helping each other, rather than competing for sales.'] },
    { who: 'Yusuf', role: 'Packer at a frozen food factory', say: 'It’s freezing in here and we get one break in eight hours. I can’t think about anything else.',
      kind: 'need', a: 'Physiological', opts: ['Physiological', 'Safety', 'Social', 'Esteem'], ask: 'Which of Maslow’s needs isn’t being met?', why: 'Physiological needs are the most basic: warmth, food and rest. Maslow said they come first.',
      then: ['What should the factory do first?', ['Warmer kit and proper breaks', 'A worker of the month award', 'A team-building day'], 'Basic needs must be met before awards or team days can motivate.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Nell', role: 'Admin assistant at a school', say: 'The head praised my work in front of everyone. I felt ten feet tall.',
      kind: 'need', a: 'Esteem', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Esteem needs are about respect and recognition, and public praise meets them.',
      then: ['What’s a cheap way to keep this going?', ['Regular, honest praise', 'A one-off bonus', 'A longer lunch break'], 'Recognition costs little, and it meets esteem needs again and again.'] },
    { who: 'Hamza', role: 'Worker at a drinks factory', say: 'Now I fill, cap and label the bottles, not just fill them. It’s more variety.',
      kind: 'method', a: 'Job enlargement', why: 'Job enlargement adds more tasks at the same level.',
      then: ['Why might output dip at first?', ['He’s learning the new tasks', 'He’s paid less now', 'He has fewer tasks to do'], 'Learning new tasks takes time. Once he’s up to speed, the variety can help.'] },
    { who: 'Gemma', role: 'Owner of a florist', say: 'I make the decisions, but I always explain why, and I make sure everyone’s looked after.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader decides, but explains and puts staff welfare first.',
      then: ['One of her staff suggests Sunday opening. What fits her style?', ['She listens, then decides herself', 'The staff vote on it', 'She ignores the idea'], 'Paternalistic leaders may ask for views, but they keep the final say, aiming to do what’s best for staff.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Liam', role: 'Technician at a car repair chain', say: 'To get new tools, I ask my supervisor, who asks the manager, who asks the area boss.',
      kind: 'structure', a: 'Chain of command', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], why: 'The chain of command is the line of authority, from the top of a firm to the bottom.',
      then: ['Why does it take weeks to get the tools?', ['Too many levels to go through', 'His supervisor has too few staff', 'Nobody is in charge'], 'Every level adds delay. A shorter chain, or letting supervisors spend small sums, would be quicker.'] },
    { who: 'Ayo', role: 'Care worker at a nursing home', say: 'I can’t think about promotion while I’m worried about paying the rent.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said needs come in levels. Basic needs, like a home, must be met before higher ones, like promotion, motivate.',
      then: ['What should the home check first?', ['That pay covers living costs', 'That she’s on the promotion list', 'That she enjoys team events'], 'Lower needs come first. Until pay covers the basics, promotion won’t motivate her.'] },
    { who: 'Shreya', role: 'Pharmacist at a chemist’s', say: 'I work 37 hours a week, Monday to Friday, with a pension, sick pay and holidays.',
      kind: 'contract', a: 'Full-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Freelance'], why: 'Full-time staff work a full week, usually 35 hours or more, with set hours and benefits.',
      then: ['Why does the chemist want her full-time?', ['It needs a pharmacist there every day', 'Full-time staff cost less per hour', 'Then she can’t take holidays'], 'Prescriptions can only be handed out with a pharmacist there, so the chemist needs steady, reliable cover.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Bilal', role: 'Worker at a sandwich factory', say: 'I spend a month on each line: salads, then wraps, then baguettes. Then it starts again.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff from task to task. Each task is no harder, but there’s more variety.',
      then: ['What’s the limit of job rotation?', ['Each task is still just as simple', 'It makes staff less flexible', 'It always costs a lot'], 'Moving between simple tasks adds variety, but Herzberg would say it adds no real challenge or responsibility.'] },
    { who: 'Holly', role: 'Estate agent', say: 'I earn 1% of the price of every house I sell.',
      kind: 'pay', a: 'Commission', opts: ['Salary', 'Piece rate', 'Commission', 'Profit sharing'], why: 'Commission is a percentage of the value of each sale.',
      then: ['House sales slow down in winter. What’s Holly’s problem?', ['Her pay falls with sales', 'She has to work longer hours', 'Her salary goes up'], 'When pay depends on sales, a quiet season hits income hard. A basic salary plus commission would smooth it out.'] },
    { who: 'Rhys', role: 'New starter at a council office', say: 'My first week was meeting the team, getting set up on the computers and learning the rules.',
      kind: 'train', a: 'Induction', why: 'Induction training introduces new staff to the workplace, its people and its rules.',
      then: ['What would make his induction better?', ['A buddy to ask questions', 'Starting work with no help', 'A test on his first day'], 'A friendly buddy helps new staff settle in quickly, and makes them less likely to leave.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Fatima', role: 'Machinist at a clothes factory', say: 'Our team agrees how fast to work. Anyone who races ahead soon gets told to slow down.',
      kind: 'theory', a: 'Mayo', why: 'Mayo found that groups set their own unwritten rules about work, which can matter more than pay.',
      then: ['The firm wants more output. What’s likely to work?', ['Win the team over, and agree a target', 'Pay the fastest worker a bonus', 'Time each worker with a stopwatch'], 'Working with the group works better than going round it. Singling out one worker may backfire.'] },
    { who: 'Josie', role: 'Bank clerk who works from home', say: 'Since we moved online, I hardly talk to anyone. I miss the chat and being part of a team.',
      kind: 'need', a: 'Social', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Social needs are about belonging: friends, and being part of a team.',
      then: ['What could her manager do?', ['Regular team calls and office days', 'A bigger home-working allowance', 'More work to keep her busy'], 'The missing need is belonging, so contact with the team helps, not money or more work.'] },
    { who: 'Ewan', role: 'Manager of a DIY store', say: 'Head office scrapped the assistant managers. Now all 25 staff report to me.',
      kind: 'structure', a: 'Delayering', opts: ['Span of control', 'Chain of command', 'Delayering', 'Delegation'], ask: 'What has head office done?', why: 'Delayering means removing a layer of management, here the assistant managers.',
      then: ['What’s the main gain for the firm?', ['Lower costs, and quicker messages', 'A narrower span of control', 'More managers to share the work'], 'Fewer managers saves wages and shortens the chain of command. But Ewan’s span of control is now much wider.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Rafael', role: 'Owner of a family hotel', say: 'I decide the rotas, the menu and the prices. But I pay well, and I know every staff birthday.',
      kind: 'style', a: 'Paternalistic', why: 'A paternalistic leader keeps the decisions, but acts like a caring parent, putting staff welfare first.',
      then: ['His head chef wants to plan the menu. What if Rafael says no?', ['A talented chef may leave', 'Costs will rise', 'Staff will feel uncared for'], 'Skilled staff want a say as well as care. Without it, the best ones may go elsewhere.'] },
    { who: 'Martha', role: 'Claims handler at an insurance firm', say: 'Not more of the same: now I handle complex claims from start to finish, and train the juniors.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives a whole, more challenging job with more responsibility, not just more tasks.',
      then: ['What should come with it?', ['Training, and credit for the extra load', 'A promise of no more changes', 'More claims of the old kind'], 'Harder work motivates if staff are trained for it and feel valued. Without support, it can feel like overload.'] },
    { who: 'Omar', role: 'Steward at a football stadium', say: 'I’m an employee, but no hours are promised. Some weeks I get 40, some weeks none.',
      kind: 'contract', a: 'Zero-hours', opts: ['Part-time', 'Zero-hours', 'Temporary', 'Freelance'], why: 'A zero-hours contract makes him an employee, but with no set hours. Work is offered when it’s needed.',
      then: ['Omar wants to plan his money. What would help most?', ['A contract with some set hours', 'Going freelance', 'A one-off bonus'], 'Guaranteed hours give a steady income. Freelance work would be no more certain, and a bonus is a one-off.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Carmen', role: 'Manager at a call centre', say: 'I’ve timed every part of a call. Staff follow the script exactly, and the fastest earn a bonus.',
      kind: 'theory', a: 'Taylor', why: 'Taylor broke jobs into timed steps, set one best way to do them, and linked pay to output.',
      then: ['Customer complaints are rising. Why?', ['Speed and scripts leave no time to help', 'Staff are paid too much', 'The calls are too long'], 'Taylor’s methods can raise speed but cut quality. Staff need some freedom to actually solve problems.'] },
    { who: 'Ali', role: 'Machinist at a furniture workshop', say: 'I’m paid £8 for every chair leg I make. On a good day, I earn well.',
      kind: 'pay', a: 'Piece rate', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A piece rate pays a set amount for each item made.',
      then: ['A machine breaks for a day. What happens to Ali’s pay?', ['It drops, though it’s not his fault', 'It stays the same', 'It goes up'], 'Piece rates only pay for output, so breakdowns hit pay. Many firms pay a basic wage too.'] },
    { who: 'Wren', role: 'Junior chef at a seafood restaurant', say: 'The head chef shows me a dish, then I cook it during service while she watches.',
      kind: 'train', a: 'On-the-job', why: 'On-the-job training is learning by doing the real job, with an expert watching.',
      then: ['What’s the risk on a busy night?', ['Mistakes reach real customers', 'High course fees', 'She learns nothing practical'], 'Learning on real service is cheap and practical, but mistakes happen in front of paying diners.'] }
  ] },
  /* ---------- week 4 ---------- */
  { lvl: 1, rounds: [
    { who: 'Nina', role: 'Assistant at a fast-food restaurant', say: 'The manager tells us exactly what to do, and never asks what we think.',
      kind: 'style', a: 'Autocratic', why: 'An autocratic leader makes every decision and gives orders.',
      then: ['A new starter makes a mistake. What fits this style?', ['Show him the right way, then move on', 'Ask the team to vote on it', 'Let him work it out alone'], 'Autocratic leaders give clear instructions. That can suit a new starter learning a set routine.'] },
    { who: 'Toby', role: 'Student who works at a bowling alley', say: 'I work Friday and Saturday nights, 12 hours a week, around my studies.',
      kind: 'contract', a: 'Part-time', opts: ['Full-time', 'Part-time', 'Zero-hours', 'Freelance'], why: 'Part-time work is fewer hours than a full week, often on a regular pattern.',
      then: ['Toby asks for a holiday. What is he owed?', ['Paid holiday, in line with his hours', 'Nothing: part-timers get none', 'The same as full-time staff'], 'Part-time staff have the same rights, worked out in proportion to their hours.'] },
    { who: 'Bella', role: 'Receptionist at a hotel', say: 'If a guest has a problem, I can fix it on the spot: a free dinner, a better room, whatever it takes.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the power to make decisions without asking a manager.',
      then: ['Why does the hotel like this?', ['Problems get fixed fast, so guests are happy', 'It costs nothing at all', 'Managers can go home early'], 'Quick fixes keep guests happy. The hotel must trust staff and set sensible limits.'] }
  ] },
  { lvl: 2, rounds: [
    { who: 'Dylan', role: 'Manager of a car wash', say: 'First I make sure everyone’s paid fairly and safe. Then I help them feel part of the team.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said needs come in a set order, from basic ones up to belonging, respect and growth.',
      then: ['The team’s close now. What should Dylan offer next?', ['Praise, and a chance to step up', 'Lower pay', 'Less safety training'], 'Next on Maslow’s ladder is esteem: recognition and respect. Then growth.'] },
    { who: 'Saskia', role: 'Team leader at a phone company', say: 'There are 3 people in my team. My manager looks after 20 team leaders like me.',
      kind: 'structure', a: 'Span of control', opts: ['Span of control', 'Chain of command', 'Delayering', 'Centralised'], why: 'Span of control is how many people one manager is directly in charge of.',
      then: ['What’s the problem for Saskia’s manager?', ['Too many team leaders to support well', 'Too few people to manage', 'Too many levels above him'], 'A span of 20 is wide, so each team leader gets less of his time.'] },
    { who: 'Amir', role: 'Accountant at a supermarket’s head office', say: 'I get £3,000 a month, paid on the last Friday, whatever happens.',
      kind: 'pay', a: 'Salary', opts: ['Salary', 'Piece rate', 'Commission', 'Bonus'], why: 'A salary is a fixed amount a year, paid in equal monthly parts.',
      then: ['Why does a salary suit his job?', ['His output is hard to count', 'Accountants don’t like bonuses', 'It lets him work fewer hours'], 'It’s hard to pay an accountant per item, so a steady salary makes sense, and it gives him security.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Imogen', role: 'Head teacher at a primary school', say: 'We’re changing the timetable. I want every teacher’s view before we choose.',
      kind: 'style', a: 'Democratic', why: 'A democratic leader asks staff for their views and involves them in decisions.',
      then: ['Why might it lead to a better timetable?', ['Teachers know what works in class', 'It’s faster than deciding alone', 'Nobody will ever disagree'], 'The people doing the work spot problems early, and they back a plan they helped shape.'] },
    { who: 'Felix', role: 'New worker at a warehouse', say: 'I keep to myself at breaks. I don’t really know anyone yet, and I feel left out.',
      kind: 'need', a: 'Social', opts: ['Physiological', 'Social', 'Esteem', 'Self-actualisation'], ask: 'Which of Maslow’s needs is Felix missing?', why: 'Social needs are about belonging and friendship at work.',
      then: ['What could his manager do?', ['Pair him with a buddy', 'Give him a pay rise', 'Send him on more courses'], 'A buddy helps new staff make friends and fit in, which meets the need he’s missing.'] },
    { who: 'Tess', role: 'Sales assistant at a camera shop', say: 'Twice a year, the firm sends me on a three-day course at the camera maker’s school.',
      kind: 'train', a: 'Off-the-job', why: 'Off-the-job training happens away from the workplace, often run by experts.',
      then: ['What does it cost the shop, apart from fees?', ['Her time on the shop floor', 'Her skills, which get worse', 'Nothing at all'], 'Courses take staff away from work as well as costing money, but they bring in expert knowledge.'] }
  ] },
  { lvl: 3, rounds: [
    { who: 'Leah', role: 'Developer at a games firm', say: 'They bought a fancy new coffee machine. Nice, but what I really want is credit for my work.',
      kind: 'theory', a: 'Herzberg', why: 'Herzberg said things like working conditions only stop people being unhappy. Recognition is what motivates.',
      then: ['What’s the cheapest way to motivate Leah?', ['Credit her by name when her work is used', 'A second coffee machine', 'A bigger desk'], 'Recognition is one of Herzberg’s motivators, and it costs very little.'] },
    { who: 'Mo', role: 'Assistant at a sports centre', say: 'One week I’m on reception, the next I’m a lifeguard, then I’m running the café.',
      kind: 'method', a: 'Job rotation', why: 'Job rotation moves staff between different jobs at a similar level.',
      then: ['What does Mo need before he lifeguards?', ['Proper training for that job', 'A pay cut', 'A new contract'], 'Rotation only works if staff are trained for every role, above all one with safety risks.'] },
    { who: 'Gus', role: 'Teacher at a secondary school', say: 'I’m covering for a teacher on maternity leave. My contract ends in July.',
      kind: 'contract', a: 'Temporary', opts: ['Full-time', 'Part-time', 'Temporary', 'Freelance'], why: 'A temporary contract lasts a set time, here to cover someone’s leave.',
      then: ['Why does the school use a temporary contract?', ['The teacher on leave is coming back', 'Temporary staff need no training', 'Temporary staff have no rights'], 'The job is only open until she returns, so a fixed-term contract fits. Temporary staff still have rights.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Noor', role: 'Owner of a tech start-up', say: 'Free lunches got everyone in the door. Now they’re asking for promotion and training.',
      kind: 'theory', a: 'Maslow', why: 'Maslow said once a need is met, it stops motivating, and people move up to the next one.',
      then: ['What should Noor do now?', ['Offer training and a path to promotion', 'Add free breakfasts too', 'Stop the free lunches'], 'Lower needs are met, so more food won’t motivate. Esteem and growth come next.'] },
    { who: 'Harriet', role: 'Worker at a family-owned department store', say: 'When the store does well, all of us get a share of the profit, from cleaners to directors.',
      kind: 'pay', a: 'Profit sharing', opts: ['Salary', 'Commission', 'Bonus', 'Profit sharing'], why: 'Profit sharing gives every member of staff a slice of the firm’s profit.',
      then: ['Profits fall after a bad Christmas. What happens?', ['The share is smaller, or nothing', 'Everyone’s wages are cut', 'The share stays the same'], 'Profit sharing rises and falls with profit, so a bad year means a small share. Wages stay the same.'] },
    { who: 'Kian', role: 'Junior designer at an advertising agency', say: 'My ideas go to the senior designer, then the creative director, then the client director.',
      kind: 'structure', a: 'Chain of command', opts: ['Span of control', 'Chain of command', 'Delegation', 'Decentralised'], why: 'The chain of command is the route decisions and messages take through the levels of a firm.',
      then: ['What’s one good thing about all those levels?', ['Work is checked before clients see it', 'Ideas reach the client faster', 'Nobody has a manager'], 'Each level can catch mistakes, though it slows things down.'] }
  ] },
  { lvl: 5, rounds: [
    { who: 'Selin', role: 'Manager of a bookshop in a chain', say: 'Head office lets me pick the stock, set the displays and run events. They just check my results.',
      kind: 'method', a: 'Empowerment', why: 'Empowerment gives staff the authority to make their own decisions, judged on results.',
      then: ['Why is this good for the chain?', ['Each shop suits its own customers', 'Every shop is exactly the same', 'Head office can cut her pay'], 'Managers on the spot know local customers best, and the freedom motivates them.'] },
    { who: 'Gabriel', role: 'Senior engineer at a robotics firm', say: 'I’m paid well and respected. What I want now is to build something that’s truly mine.',
      kind: 'need', a: 'Self-actualisation', opts: ['Safety', 'Social', 'Esteem', 'Self-actualisation'], why: 'Self-actualisation is the top of Maslow’s ladder: reaching your full potential. His lower needs, even esteem, are met.',
      then: ['What might keep Gabriel at the firm?', ['Leading his own project', 'A bigger pay rise', 'A grander job title'], 'Pay and titles meet needs he’s already met. Only a real chance to create will motivate him.'] },
    { who: 'Rob', role: 'Head chef at a seaside restaurant', say: 'My sous chef now plans the weekly menu. She decides, and I back her.',
      kind: 'structure', a: 'Delegation', opts: ['Chain of command', 'Delayering', 'Delegation', 'Decentralised'], ask: 'What has Rob done?', why: 'Delegation passes a task, and the authority to decide, down to someone more junior.',
      then: ['Her first menu has a dish that flops. What should Rob do?', ['Talk it through, and leave her in charge', 'Take menu planning back', 'Tell the team it was her fault'], 'Delegation needs trust. Taking it back after one mistake would undermine her.'] }
  ] },
  { lvl: 4, rounds: [
    { who: 'Esme', role: 'Adviser at an energy firm', say: 'I used to just take calls. Now I own each complaint from start to finish, follow-up included.',
      kind: 'method', a: 'Job enrichment', why: 'Job enrichment gives staff a whole job with more responsibility, not just extra tasks.',
      then: ['What does Esme need to do this well?', ['Training, and the power to put things right', 'A script to read word for word', 'A target of more calls an hour'], 'Owning complaints needs skills and authority. A script or a calls target would undo the point.'] },
    { who: 'Jonah', role: 'Assistant at a garden centre', say: 'I’m teaching myself about plants, from online videos and the books in the staff room.',
      kind: 'train', a: 'Self-learning', why: 'Self-learning is when staff learn on their own, at their own pace.',
      then: ['How can his manager help?', ['Give him time, and check what he’s learned', 'Ban the videos at work', 'Make him pay for the books'], 'Self-learning is cheap, but it works best with time set aside and someone checking progress.'] },
    { who: 'Alys', role: 'Photographer', say: 'Firms book me for a day’s shoot. I send an invoice and sort out my own tax.',
      kind: 'contract', a: 'Freelance', opts: ['Part-time', 'Zero-hours', 'Temporary', 'Freelance'], ask: 'How does Alys work?', why: 'Freelancers are self-employed: paid per job, and they sort out their own tax.',
      then: ['What’s the risk for Alys?', ['No sick pay or holiday pay', 'Firms must give her set hours', 'She can only work for one firm'], 'Freelancers choose their work but carry the risks: no work means no pay.'] }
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
