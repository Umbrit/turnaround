/* The Mix: a launch brief and a target customer. Set the 4 Ps (product, price, place, promotion) from three options each.
   Each option is a fit, a partial fit or a miss, with the reason. Starting version: four launches. All made up. */
const MIX = [
  { lvl: 1, name: 'Fizzwick', what: 'A sugar-free energy drink',
    target: 'Students aged 16 to 19 on a tight budget, who buy snacks at the corner shop and live on their phones.',
    ps: [
      ['product', [['250ml cans, 3 flavours', 'fit', 'Small cans slip into a school bag and cost less, just right for a revision boost.'],
                   ['1-litre family bottles', 'miss', 'Too big to carry around, and made for families, not students on the go.'],
                   ['Glass bottles in a gift box', 'miss', 'A gift box suits presents, not a quick drink before an exam.']]],
      ['price', [['£1 a can', 'fit', 'Matches what students pay for rival drinks, so it’s an easy first try.'],
                 ['£1.80 a can', 'part', 'Affordable, but dearer than rivals, so many students will stick to what they know.'],
                 ['£3.50 a can', 'miss', 'A premium price for buyers with little money: very few would try it.']]],
      ['place', [['Corner shops near schools', 'fit', 'It’s where these students already buy snacks, on the way in.'],
                 ['Gyms and sports clubs', 'part', 'Some students go, but most of the target market never would.'],
                 ['Fancy delis', 'miss', 'Students on a budget rarely shop there.']]],
      ['promotion', [['Short videos on TikTok', 'fit', 'Cheap, and right where the target customers spend their time.'],
                     ['Posters in bus shelters', 'part', 'Seen by students, but by everyone else too, so much of the cost is wasted.'],
                     ['Adverts in a daily newspaper', 'miss', 'Few 16 to 19 year olds read a daily paper.']]]
    ],
    lesson: 'The 4 Ps work as a set aimed at one target market. For students with little money, that means a small, cheap product, sold where they already shop and promoted where they already look.' },
  { lvl: 2, name: 'Harbour & Hide', what: 'Handmade leather handbags',
    target: 'Professionals aged 30 to 50 with high incomes, who pay more for quality and want something that lasts.',
    ps: [
      ['product', [['Handmade, free repairs for life', 'fit', 'Quality and a lifetime promise are exactly what these buyers pay for.'],
                   ['Plain bags in 20 colours', 'part', 'Choice is nice, but it says nothing about quality.'],
                   ['Cheap copies of designer bags', 'miss', 'Copies would put off buyers who want the real thing.']]],
      ['price', [['£450: priced high', 'fit', 'A high price backs up the quality message and suits buyers with money to spend.'],
                 ['£250, with a sale every month', 'part', 'Constant sales teach buyers to wait, and cheapen a luxury brand.'],
                 ['£45: priced to sell fast', 'miss', 'Too cheap to be believed as handmade luxury, and the margin would vanish.']]],
      ['place', [['Its own shop and website', 'fit', 'It controls how the bags are shown, and keeps the whole margin.'],
                 ['Department stores', 'part', 'It reaches the right buyers, but sits next to rivals and gives the store a cut.'],
                 ['Market stalls', 'miss', 'Not where these buyers go for a £450 bag.']]],
      ['promotion', [['Glossy magazines and stylists', 'fit', 'Reaches wealthy buyers in a setting that feels premium.'],
                     ['Radio adverts', 'part', 'Reaches lots of people, but can’t show off how the bags look.'],
                     ['Buy one, get one free', 'miss', 'Deals like this clash with a luxury image.']]]
    ],
    lesson: 'A premium product needs every P to say premium: a high price, careful places to buy and promotion that looks the part. One cheap-looking P can undo the rest.' },
  { lvl: 3, name: 'Ledgerly', what: 'Bookkeeping software for small firms',
    target: 'Owners of small firms, like plumbers and cafés, who are short of time and dread doing their accounts.',
    ps: [
      ['product', [['A simple app that reads receipts', 'fit', 'It saves busy owners time on the job they dread most.'],
                   ['Software with 300 features', 'part', 'Powerful, but too much to learn for someone short of time.'],
                   ['A printed accounts workbook', 'miss', 'Still slow and fiddly: it doesn’t solve the problem.']]],
      ['price', [['£12 a month, cancel any time', 'fit', 'Small monthly payments are easy for a small firm to afford, and feel low-risk.'],
                 ['£900 up front, once', 'part', 'Cheaper in the long run, but a big sum for a small firm to risk on day one.'],
                 ['Free, paid for by adverts', 'miss', 'Adverts on private accounts feel untrustworthy, and earn little.']]],
      ['place', [['Online and in app stores', 'fit', 'Owners can download it in minutes, from anywhere.'],
                 ['Through local accountants', 'part', 'A trusted route, but it only reaches owners who already use one.'],
                 ['High street shops', 'miss', 'Nobody goes to a shop to buy an app.']]],
      ['promotion', [['A free 30-day trial', 'fit', 'Owners can see the time it saves before they pay a penny.'],
                     ['A stand at trade shows', 'part', 'Good for meeting owners, but busy owners rarely have time to go.'],
                     ['TV adverts at peak time', 'miss', 'Very expensive, and most viewers don’t run a business.']]]
    ],
    lesson: 'Selling to businesses, the mix is about saving them time and money with little risk: a simple product, a small monthly price, quick to get and free to try.' },
  { lvl: 4, name: 'Nimbus Buds', what: 'Wireless earbuds that translate speech live',
    target: 'Tech fans who love being first to own new gadgets and will pay extra to get them early.',
    ps: [
      ['product', [['First earbuds with live translation', 'fit', 'A feature no rival has is exactly what early adopters queue for.'],
                   ['Bundled with a phone case', 'part', 'A nice extra, but not why a tech fan would buy.'],
                   ['The same as rivals, but cheaper', 'miss', 'Nothing new, so nothing for tech fans to get excited about.']]],
      ['price', [['Price skimming: start high', 'fit', 'Fans pay more to be first, and the price can fall later to reach everyone else.'],
                 ['Penetration: start low', 'part', 'Wins buyers fast, but gives away profit fans would have paid, and looks cheap.'],
                 ['Cost-plus: costs plus 20%', 'miss', 'Ignores what fans will pay for something new: money left on the table.']]],
      ['place', [['Online pre-orders and tech shops', 'fit', 'Fans can order on launch day, from the shops they trust.'],
                 ['Supermarket shelves', 'part', 'Reaches lots of shoppers, but not the fans who buy first.'],
                 ['Pound shops', 'miss', 'Clashes with a high price and a cutting-edge image.']]],
      ['promotion', [['Tech reviewers on YouTube', 'fit', 'Tech fans trust reviewers, and a live demo shows off the feature.'],
                     ['Billboards in cities', 'part', 'Seen by many, but hard to explain live translation on a billboard.'],
                     ['Money-off vouchers', 'miss', 'Discounts fight against a skimming price.']]]
    ],
    lesson: 'With a new product and eager early adopters, price skimming fits: charge high while it’s new and unique, then cut the price to reach the mass market as rivals catch up.' }
];
if (typeof module !== 'undefined') module.exports = MIX;
