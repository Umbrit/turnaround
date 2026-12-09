/* Staffroom: three people at work say what's on their mind. For each: what's behind it (a theory, a leadership
   style or a pay method), then the best thing to do. One go at each; every answer comes with the reason.
   Options are [name, gloss]; a is the right one. Starting version: three days. Everyone here is made up. */
const STAFF = [
  { lvl: 2, rounds: [
    { who: 'Priya', role: 'Packer at a warehouse', say: 'If I got paid for every box I packed, I’d pack twice as many.',
      q1: { ask: 'Which idea explains this?', opts: [['Taylor', 'money motivates'], ['Mayo', 'teams and attention'], ['Maslow', 'a ladder of needs'], ['Herzberg', 'hygiene and motivators']], a: 0,
        why: 'Taylor said workers are driven mainly by money, so pay linked to output gets more done.' },
      q2: { ask: 'What should her manager try?', opts: [['Pay for each box, with quality checks'], ['Organise a team night out'], ['Tell her to work faster']], a: 0,
        why: 'A piece rate rewards output, and the checks stop rushed, sloppy work.' } },
    { who: 'Tom', role: 'Barista at a café chain', say: 'The pay’s fine. But in two years, nobody has ever said well done.',
      q1: { ask: 'Which idea explains this?', opts: [['Taylor', 'money motivates'], ['Herzberg', 'hygiene and motivators'], ['Maslow', 'a ladder of needs'], ['Mayo', 'teams and attention']], a: 1,
        why: 'Herzberg said pay is a hygiene factor: it stops people being unhappy, but praise and responsibility are what motivate.' },
      q2: { ask: 'What would motivate Tom most?', opts: [['A 2% pay rise'], ['Praise, and more responsibility'], ['Nothing: his pay is fine']], a: 1,
        why: 'Recognition and responsibility are Herzberg’s motivators. More pay won’t make Tom feel valued.' } },
    { who: 'Gail', role: 'Owner of a call centre', say: 'I make every decision here. Staff just do as they’re told.',
      q1: { ask: 'Which leadership style is this?', opts: [['Democratic', 'the team has a say'], ['Laissez-faire', 'staff decide'], ['Autocratic', 'the boss decides'], ['Paternalistic', 'the boss decides, caring for staff']], a: 2,
        why: 'An autocratic leader decides alone and gives orders, with little input from staff.' },
      q2: { ask: 'Her best staff keep leaving. What should she try?', opts: [['Make the rules stricter'], ['Let staff decide everything'], ['Ask the team for ideas before deciding']], a: 2,
        why: 'A more democratic style makes skilled staff feel valued, so they’re more likely to stay.' } }
  ] },
  { lvl: 3, rounds: [
    { who: 'Sam', role: 'New starter at a hotel, no fixed hours', say: 'I just need to know there’ll be shifts next month. Then I’ll worry about the rest.',
      q1: { ask: 'Which idea explains this?', opts: [['Herzberg', 'hygiene and motivators'], ['Maslow', 'a ladder of needs'], ['Taylor', 'money motivates'], ['Mayo', 'teams and attention']], a: 1,
        why: 'Maslow said needs come in levels. Sam is stuck on safety, so security has to come first.' },
      q2: { ask: 'What would help Sam most?', opts: [['A contract with set hours'], ['A route to promotion'], ['An invite to the staff quiz night']], a: 0,
        why: 'Set hours meet his need for security. Promotion and social events meet higher needs, which come later.' } },
    { who: 'Lena', role: 'Worker at a biscuit factory', say: 'Since we started working in teams and managers actually listen, I like coming in.',
      q1: { ask: 'Which idea explains this?', opts: [['Taylor', 'money motivates'], ['Maslow', 'a ladder of needs'], ['Mayo', 'teams and attention'], ['Herzberg', 'hygiene and motivators']], a: 2,
        why: 'Mayo found people work better when they belong to a team and someone takes an interest in them.' },
      q2: { ask: 'How can the factory keep this up?', opts: [['Go back to working alone: it’s quicker'], ['Keep the teams, and meet them often'], ['Pay a bonus to the best single worker']], a: 1,
        why: 'It protects the social side Mayo found so powerful. A bonus for one person could set the team against each other.' } },
    { who: 'Ravi', role: 'Designer at a games studio', say: 'My manager leaves us to get on with it. I love the freedom.',
      q1: { ask: 'Which leadership style is this?', opts: [['Laissez-faire', 'staff decide'], ['Autocratic', 'the boss decides'], ['Democratic', 'the team has a say'], ['Paternalistic', 'the boss decides, caring for staff']], a: 0,
        why: 'A laissez-faire leader hands decisions to the team and steps back.' },
      q2: { ask: 'When does this style work best?', opts: [['With brand-new trainees'], ['In an emergency'], ['With skilled staff and clear goals']], a: 2,
        why: 'Freedom suits experts who know their job, as long as everyone knows the target. Trainees and emergencies need clear direction.' } }
  ] },
  { lvl: 4, rounds: [
    { who: 'Josh', role: 'Call handler at an insurance firm', say: 'I answer the same five questions all day. I’m bored stiff.',
      q1: { ask: 'Which idea explains this?', opts: [['Mayo', 'teams and attention'], ['Taylor', 'money motivates'], ['Maslow', 'a ladder of needs'], ['Herzberg', 'hygiene and motivators']], a: 3,
        why: 'Herzberg said interesting work and a sense of achievement are motivators. Josh has neither.' },
      q2: { ask: 'What should his manager try?', opts: [['Job enrichment: let him take the tricky cases'], ['A bonus for every call answered'], ['Longer breaks']], a: 0,
        why: 'Enrichment adds challenge and responsibility. A bonus per call would just rush the same boring calls.' } },
    { who: 'Mrs Okafor', role: 'Manager of a care home', say: 'Before we change the rota, let’s all vote on it.',
      q1: { ask: 'Which leadership style is this?', opts: [['Autocratic', 'the boss decides'], ['Democratic', 'the team has a say'], ['Laissez-faire', 'staff decide'], ['Paternalistic', 'the boss decides, caring for staff']], a: 1,
        why: 'A democratic leader involves the team in decisions, here by a vote.' },
      q2: { ask: 'A resident falls ill in the night. Should the shift leader hold a vote?', opts: [['Yes: always ask everyone'], ['No: one person must decide, fast'], ['Let each carer do what they think']], a: 1,
        why: 'Voting is slow. In an emergency, a clear autocratic call is safest.' } },
    { who: 'Mia', role: 'Sales rep for a solar panel firm', say: 'I’d stay late every night if I got a share of what I sell.',
      q1: { ask: 'Which pay method fits what she wants?', opts: [['Piece rate', 'pay per item made'], ['Profit sharing', 'a slice of company profit'], ['Commission', 'a share of each sale'], ['Salary', 'the same pay each month']], a: 2,
        why: 'Commission pays a percentage of each sale, so it rewards selling more.' },
      q2: { ask: 'How should it be set up?', opts: [['Commission only, no basic pay'], ['Commission on top of a basic wage'], ['A fixed wage only']], a: 1,
        why: 'A basic wage gives her security, and commission gives her a reason to sell more. Commission only means a bad month leaves her with nothing.' } }
  ] }
];
if (typeof module !== 'undefined') module.exports = STAFF;
