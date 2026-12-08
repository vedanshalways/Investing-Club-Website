// Mr. Trepanier's parent guide, "Opening teen investment accounts" (deck of 10-22-2026).
// Text follows his slides; each account slide uses the same set of rows.

export const GUIDE_VIDEO = {
  // Plays from Google Drive, so the site itself serves no video file.
  embed: 'https://drive.google.com/file/d/1Uqk5515RXCcfHFUKy9-MnK9H_xdDquiT/preview',
  watch: 'https://drive.google.com/file/d/1Uqk5515RXCcfHFUKy9-MnK9H_xdDquiT/view',
  title: 'Opening Teen Investment Accounts, Eastside Catholic Investing Club',
}

export const GUIDE_SLIDES = {
  pdf: '/teen-accounts-guide.pdf',
  pptx: '/teen-accounts-guide.pptx',
}

// Slide text, used to build the downloadable files above.
export const guideSlides = [
  {
    kind: 'title',
    eyebrow: 'Eastside Catholic Investing Club',
    title: 'Opening teen investment accounts',
    meta: [
      ['Date', '10-22-2026'],
      ['Club website', 'theinvestingclub.org'],
    ],
  },
  {
    kind: 'quote',
    eyebrow: 'What Mr. T always says',
    quote: 'The earlier you start investing, the less you’ll be freaking out about money when you’re older!',
    by: 'Mr. Trepanier',
  },
  {
    kind: 'list',
    eyebrow: 'Start with a goal',
    title: 'Financial goals teens may be shooting for',
    items: [
      'A car',
      'A college degree',
      'A down payment on your first home',
      'A trip to Spain to see the next World Cup',
      'An early retirement',
    ],
  },
  {
    kind: 'list',
    eyebrow: 'Know the trade-offs',
    title: 'All investment accounts have at least one of these limitations:',
    items: [
      'Annual limits on dollars contributed to the account',
      'Taxes due upon withdrawal of funds',
      'Restrictions on use and/or timing of withdrawn funds',
      'Limitations on what the account funds can be invested in',
      'Requirement that contributed funds come from job earnings',
    ],
  },
  {
    kind: 'list',
    eyebrow: 'Your options',
    title: 'Investment accounts for teens',
    items: [
      'Custodial accounts (also known as UGMA accounts)',
      'Teen brokerage accounts',
      'Trump accounts',
      'Custodial Roth IRA accounts',
      '529 education accounts',
    ],
  },
  {
    kind: 'account',
    num: '01',
    title: 'Custodial accounts (UGMA accounts)',
    rows: [
      ['Age to open', 'Any age'],
      ['Ownership', 'Child owns, but custodian usually controls trades and withdrawals until child turns 21'],
      ['Contribution limits', 'None'],
      ['Allowed investments', 'Stocks, mutual funds, bonds, ETF’s'],
      ['Tax situation', 'Taxable upon fund withdrawals, and “kiddie tax” applies (pro-tip: don’t use this account to invest in dividend-heavy stocks!)'],
      ['Use of funds', 'Any purpose once child has control'],
      ['Goals to use it for', 'Car, house downpayment, World Cup trip'],
    ],
  },
  {
    kind: 'account',
    num: '02',
    title: 'Teen brokerage accounts',
    rows: [
      ['Age to open', '13 on up'],
      ['Ownership', 'Teen either owns or joint-owns w/ parent, and teen can do trades w/ parent oversight. Teen gets full control at 18 (vs. custodian acct, where control transfers at 21)'],
      ['Contribution limits', 'None'],
      ['Allowed investments', 'Most U.S. stocks, many ETFs and mutual funds'],
      ['Tax situation', 'Taxable upon fund withdrawals, and “kiddie tax” applies (pro-tip: don’t use this account to invest in dividend-heavy stocks!)'],
      ['Use of funds', 'Any purpose once child has control'],
      ['Goals to use it for', 'Car, house downpayment, World Cup trip'],
    ],
  },
  {
    kind: 'account',
    num: '03',
    title: 'Trump accounts',
    rows: [
      ['Age to open', 'Any age under 18'],
      ['Ownership', 'Custodian controls until child is 18'],
      ['Contribution limits', 'Up to $5K/yr. Seed funds provided by U.S. Treasury Dept ($1K for children born 2025-2028), Michael Dell ($250 for those born 2016-2024) and Elon Musk (1 share of SpaceX for every U.S. child). Other major philanthropic seed donations continue to be announced'],
      ['Allowed investments', 'Until age 17, only low-cost index mutual funds that track performance of huge number of U.S. companies (e.g. an S&P500 index fund)'],
      ['Tax situation', 'Taxable upon fund withdrawals. Account is structured to help with 1st time home purchase and retirement after 59 ½. Penalty for most early withdrawals'],
      ['Use of funds', '1st home purchase and retirement'],
    ],
  },
  {
    kind: 'account',
    num: '04',
    title: 'Custodian Roth IRA accounts',
    rows: [
      ['Age to open', 'Any age, as long as you have a paying job'],
      ['Ownership', 'Custodian controls until child is 21 (18 in California)'],
      ['Contribution limits', 'Lesser of child’s earned income or $7,500 (2026 limit). So, get a job, kids!!!!'],
      ['Allowed investments', 'Pretty much all stocks, bonds, mutual funds, ETFs, crypto'],
      ['Tax situation', 'Good news: no taxes on withdrawals! Bad news: gotta wait until you’re 59 ½ to avoid income taxes and a 10% tax penalty. Exceptions to 10% tax penalty: withdrawals for 1st home purchase, disability, adoption expenses'],
      ['Use of funds', 'Primarily for retirement'],
    ],
  },
  {
    kind: 'account',
    num: '05',
    title: '529 education accounts',
    rows: [
      ['Age to open', 'Any age (note: each state has a 529 plan, and you don’t need to live or go to school in that state to open an account!) Choose a state 529 plan that has a solid long-term record of success (e.g. UT, NV, AK). WA 529 plan has had very limited success.'],
      ['Ownership', 'Custodian controls until child is 18'],
      ['Contribution limits', 'Basically none. Lifetime contribution limit is $500K (!!)'],
      ['Allowed investments', 'Limited list of age-based portfolios (mutual funds & ETFs)'],
      ['Tax situation', 'No taxes for appropriate education expense withdrawals. Up to $20K/yr withdrawals for K-12 expenses, & unlimited withdrawals for college, trade school, registered apprentice programs & post-grad degrees'],
      ['Use of funds', 'Education expenses only'],
    ],
  },
  {
    kind: 'end',
    eyebrow: 'Thank you so much for reading our guide!',
    title: 'Questions? Contact Mr. T',
    lines: ['Eric Trepanier, Investing Club Advisor'],
    email: 'etrepanier@eastsidecatholic.org',
  },
]
