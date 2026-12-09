/* Shortcut: a project split into tasks, with how long each takes and what must finish first.
   Find the critical path: the longest chain from start to finish, which sets the shortest finish time.
   Task: [id, name, days, after, column, row] (column and row place it on the diagram). Starting version: three projects. */
const PATH = [
  { lvl: 2, name: 'Pop-up café', what: 'Open a café on the seafront for the summer',
    tasks: [['A', 'Find a site', 3, [], 0, 1], ['B', 'Get a licence', 5, ['A'], 1, 1], ['C', 'Fit it out', 5, ['A'], 1, 0], ['D', 'Hire staff', 2, ['A'], 1, 2],
      ['E', 'Buy stock', 1, ['C'], 2, 0], ['F', 'Open up', 1, ['B', 'D', 'E'], 3, 1]],
    lesson: 'The licence and the fit-out both take 5 days, but the fit-out has stock to buy after it, so that chain is longer. Hiring staff has 4 spare days: it could start late without delaying the opening.' },
  { lvl: 3, name: 'Web shop launch', what: 'Move a gift shop online',
    tasks: [['A', 'Plan the range', 2, [], 0, 1], ['B', 'Take photos', 3, ['A'], 1, 1], ['C', 'Build the site', 5, ['A'], 1, 0], ['D', 'Write the words', 4, ['A'], 1, 2],
      ['E', 'Upload products', 2, ['B', 'D'], 2, 1.5], ['F', 'Test and launch', 2, ['C', 'E'], 3, 1]],
    lesson: 'Building the site is the longest single task, but it isn’t critical: it has a spare day. The words take longer than the photos, and uploading must wait for both, so A, D, E and F set the 10 days.' },
  { lvl: 4, name: 'Warehouse move', what: 'Move a parts supplier to a bigger warehouse',
    tasks: [['A', 'Sign the lease', 2, [], 0, 1], ['B', 'Clear old site', 4, ['A'], 1, 0], ['C', 'Fit racking', 5, ['A'], 1, 1], ['D', 'Train staff', 3, ['A'], 1, 2],
      ['E', 'Move the stock', 3, ['B', 'C'], 2, 0], ['F', 'Set up the IT', 2, ['C'], 2, 1], ['G', 'Open', 1, ['D', 'E', 'F'], 3, 1]],
    lesson: 'The racking matters most: the stock can’t move in until it’s fitted, and nothing opens until the stock is in. Training has 5 spare days, so staff could be trained later, or for longer, without delay.' }
];
if (typeof module !== 'undefined') module.exports = PATH;
