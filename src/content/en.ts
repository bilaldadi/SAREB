import type { Content } from '../i18n';

export const en: Content = {
  meta: {
    home: {
      title: 'SAREB Technology | Software, clear as day',
      description:
        'SAREB Technology is a software company. We design and build systems and apps for companies and individuals, with particular experience in fintech.',
    },
    services: {
      title: 'Services | SAREB Technology',
      description:
        'Web and mobile apps, internal systems, fintech, integrations and cloud operations: what we do and what you receive.',
    },
  },

  nav: {
    skip: 'Skip to content',
    label: 'Main',
    home: 'SAREB Technology, home',
    services: 'Services',
    fintech: 'Fintech',
    how: 'How we work',
    start: 'Start your project',
    otherLang: 'العربية',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },

  hero: {
    title: 'Software, clear as day.',
    lead: 'SAREB Technology is a software company. We design and build systems and apps for companies and individuals, with particular experience in fintech.',
    start: 'Start your project',
    services: 'See our services',
    nameTitle: 'Sareb: to go your way in plain daylight.',
    nameBody:
      'That is how Arabic dictionaries define our name, and it is how we work. You know what we are building, how far along it is, and why we chose this route over another.',
  },

  audience: {
    title: 'For your company. Or for your idea.',
    switchLabel: 'Who is the project for?',
    companies: {
      tab: 'Companies',
      title: 'A system that fits how you work, not the other way round.',
      body: 'We start from the way work happens today: who asks, who approves, and where things get stuck. Then we build what shortens it.',
      points: [
        'Internal systems that keep requests, approvals and reports in one place',
        'Connections between the systems you already use',
        'Platforms and apps for your customers',
        'Improvements to an existing system while it keeps running',
      ],
    },
    individuals: {
      tab: 'Individuals',
      title: 'From an idea in your head to an app in your pocket.',
      body: 'You don’t need a technical background. Explain the idea in your own words and we’ll help you find the smallest version worth building first.',
      points: [
        'A first version you can test with real users',
        'A mobile app, a website or an online store',
        'An honest technical opinion before you spend on development',
        'Support and improvements after launch',
      ],
    },
    windowMock: {
      app: 'Purchasing',
      nav: ['Requests', 'Approvals', 'Suppliers', 'Reports'],
      title: 'Branch requests',
      action: 'New request',
      cols: ['Request', 'Branch', 'Amount', 'Status'],
      rows: [
        ['Card terminals', 'North', '18,400', 'Pending'],
        ['Office stationery', 'Head office', '1,250', 'Approved'],
        ['AC maintenance', 'West', '3,900', 'In progress'],
        ['Staff uniforms', 'North', '7,120', 'Approved'],
        ['Display screens', 'South', '9,600', 'In progress'],
      ],
      states: ['wait', 'ok', 'run', 'ok', 'run'],
    },
    phoneMock: {
      title: 'Corner Roastery',
      subtitle: 'Roasted this week',
      items: [
        ['Ethiopia, Guji', 'Jasmine and peach', '62'],
        ['Colombia, Huila', 'Caramel and apple', '58'],
        ['Yemen, Haraz', 'Raisin and cocoa', '94'],
      ],
      cart: 'Check out',
      total: '156',
    },
    mockNote: 'Illustrative screens',
  },

  gallery: {
    title: 'What we build.',
    all: 'All services in detail',
    prev: 'Previous',
    next: 'Next',
    cards: {
      apps: {
        title: 'Web and mobile apps',
        body: 'One product that works as it should on every screen, from phone to desk.',
      },
      internal: {
        title: 'Internal systems',
        body: 'The request reaches the right person, and the decision stays on record.',
        steps: [
          ['Purchase request', 'Submitted Sunday 9:10'],
          ['Department head', 'Approved 9:42'],
          ['Finance', 'Approved 11:05'],
          ['Purchase order', 'Issued automatically'],
        ],
      },
      integration: {
        title: 'Integrations',
        body: 'Your systems pass data to each other. Nobody copies and pastes.',
      },
      cloud: {
        title: 'Cloud and operations',
        body: 'We ship updates in small batches and watch them after release.',
        log: [
          ['Build', '48 s'],
          ['Tests', '2 m 11 s'],
          ['Staging', '35 s'],
          ['Release', 'Live'],
        ],
      },
      design: {
        title: 'Design and consulting',
        body: 'We draw the solution and test it on paper before it becomes code.',
      },
    },
  },

  fintech: {
    title: 'With money, almost right is wrong.',
    lead: 'So we build financial systems differently. Follow a single payment from the moment someone taps the button to the end of the day.',
    steps: [
      {
        title: 'Request',
        body: 'The customer taps “Pay”. Every payment gets its own key, so if the connection drops and the request repeats, the charge doesn’t.',
      },
      {
        title: 'Authorisation',
        body: 'The payment is checked against the limits and rules you set, then sent to the payment provider. Every decision is recorded with its reason.',
      },
      {
        title: 'Ledger',
        body: 'Every amount is written from both sides: where it left and where it went. The entries add up to zero, every time.',
      },
      {
        title: 'Reconciliation',
        body: 'At the end of the day we compare your records with the provider’s statement, line by line. If something differs, your team hears about it before your customer does.',
      },
    ],
    panel: {
      label: 'An example payment moving through its four stages',
      title: 'Payment',
      states: ['Request received', 'Authorised', 'Recorded', 'Reconciled'],
      key: 'Payment key',
      checks: ['Within daily limit', 'Known device', 'Provider approved'],
      ledger: 'Entries',
      entries: ['Customer wallet', 'Merchant account', 'Service fee'],
      sum: 'Total',
      matched: 'Matches the provider’s statement',
    },
    more: 'Our fintech services',
  },

  how: {
    title: 'You know where we are.',
    titleRest: 'On any day of the project.',
    tabsLabel: 'Project stages',
    outcome: 'You leave with',
    stages: [
      {
        tab: 'Understand',
        title: 'We listen before we suggest.',
        body: 'We sit with the people who will actually use the system and write the problem down in words everyone agrees on.',
        outcome: 'A short document covering the problem, what we will build and what we won’t',
      },
      {
        tab: 'Draw',
        title: 'You see it before it’s built.',
        body: 'We design the screens and try them with you, because changing a drawing is far easier than changing code.',
        outcome: 'A prototype you can click through, and a plan with dates and cost',
      },
      {
        tab: 'Build',
        title: 'A working version that grows in front of you.',
        body: 'We build in short rounds. Each one ends with something you can open and try, not a report about it.',
        outcome: 'A link to a live version where you can follow progress',
      },
      {
        tab: 'Launch',
        title: 'Launch is where the work starts.',
        body: 'We move the system into production, train your team, and watch how it performs through the first weeks.',
        outcome: 'A running system, with its code and documentation in your hands',
      },
    ],
  },

  closing: {
    title: 'What do you want to build?',
    body: 'Write us two lines about the idea or the problem and we’ll take the conversation from there.',
    start: 'Start your project',
  },

  services: {
    title: 'Our services.',
    titleRest: 'What we do, and what you have at the end.',
    lead: 'We work in five areas. Your project may need one of them. Most combine two or three.',
    receive: 'What you receive',
    fits: 'A good fit if',
    subnavLabel: 'Services on this page',
    items: {
      apps: {
        short: 'Apps',
        title: 'Web and mobile apps',
        body: 'Apps for iOS and Android, and platforms and stores on the web. We design for Arabic first, from the direction of the layout to the way numbers are written, and support any other language your audience needs.',
        receive: ['Complete screen designs', 'An app published in the stores or on your domain', 'A dashboard to manage content', 'Source code and documentation'],
        fits: 'You have a product to launch, or an app that no longer keeps up with your customers.',
      },
      internal: {
        short: 'Internal systems',
        title: 'Internal systems',
        body: 'Systems for requests, approvals, inventory and customer service, built on the way you really work. Each person sees what concerns them, and every action shows who did it and when.',
        receive: ['A system with permissions for each role', 'Reports that update live', 'Your data moved from spreadsheets or the old system', 'Training for your team'],
        fits: 'Your business runs on Excel files and chat groups.',
      },
      fintech: {
        short: 'Fintech',
        title: 'Fintech',
        body: 'This is where our experience runs deepest. We build the systems that move money and record it, and we handle the details that only show up when something goes wrong: duplicates, dropped connections and mismatched totals.',
        capabilities: [
          ['Payment pages and gateways', 'Connections to payment providers, with cancellations, refunds and failed attempts handled properly.'],
          ['Digital wallets', 'Balances, transfers and limits, with a history you can audit at any time.'],
          ['Ledgers', 'Double entry for every movement, so no balance changes without a recorded reason.'],
          ['Reconciliation and settlement', 'Automatic comparison between your records and bank and provider statements.'],
          ['Identity verification', 'Connections to verification services, and review of cases that need a human decision.'],
          ['Regulatory reports', 'Organised data, ready to export when the auditor asks.'],
        ],
        fits: 'Your product takes, holds or moves money.',
      },
      integration: {
        short: 'Integrations',
        title: 'Integrations',
        body: 'We connect accounting to the store, the store to the warehouse, and the warehouse to the courier. When one of them goes down, the others wait and then pick up where they left off.',
        receive: ['Documented APIs', 'Syncing that retries after an outage', 'A dashboard showing what arrived and what got stuck'],
        fits: 'Your staff copy data by hand from one system to another.',
      },
      cloud: {
        short: 'Cloud',
        title: 'Cloud and operations',
        body: 'We set up the infrastructure your system runs on, and make releasing updates an ordinary thing that happens at midday, not an adventure at midnight.',
        receive: ['Separate staging and production environments', 'Backups we have actually restored from', 'Monitoring and alerts that arrive before customer complaints'],
        fits: 'Your system goes down at peak times, or you’re afraid to update it.',
      },
    },
  },

  engage: {
    title: 'Three ways to work with us.',
    rowsLabel: 'Comparison',
    options: ['Full project', 'Part of your team', 'Consulting'],
    rows: [
      ['Suited to', 'A clear goal you want to reach', 'Ongoing work that needs more hands', 'A technical decision before you commit to it'],
      ['Who runs the work', 'SAREB', 'You do, and we join your team', 'Set sessions with you'],
      ['Cost', 'An agreed price for each stage', 'A monthly amount based on team size', 'A fixed price for the consultation'],
      ['Result', 'A system ready to run', 'Weekly progress on your backlog', 'A written recommendation with options and costs'],
    ],
  },

  faq: {
    title: 'Questions we hear often',
    items: [
      ['How much does a project cost?', 'It depends on how much you need. After the first conversation we give you a rough range, and after the drawing stage you get a set price for each stage before we start building.'],
      ['How long does it take?', 'We split the work into short stages so something working reaches you early. The dates are written into the plan before we start, and we tell you straight away if anything changes.'],
      ['Do you really work with individuals?', 'Yes. Plenty of good ideas start with one person. We help you choose a first version sized to your budget.'],
      ['Who owns the code?', 'You do. At handover you get the source code, the documentation and access to every service we used.'],
      ['We already have a system. Do we start from scratch?', 'Usually not. We review the system first, tell you what is worth keeping and what is better replaced, then move step by step without stopping your work.'],
    ],
  },

  start: {
    title: 'Start your project.',
    lead: 'Answer a few short questions and we’ll prepare a message for you to send from your own email.',
    who: 'The project is for',
    whoOptions: ['A company', 'An individual'],
    what: 'What do you need?',
    whatHint: 'Choose any that apply, or leave it empty if you’re not sure.',
    unsure: 'Not sure yet',
    about: 'Describe the idea or the problem',
    aboutPlaceholder: 'For example: we take customer orders over WhatsApp and want a system that organises them and tracks delivery.',
    aboutError: 'Write at least one line so we know where to start.',
    name: 'Your name',
    nameError: 'Add your name so we know how to address you.',
    preview: 'Your message',
    to: 'To',
    subject: 'New project',
    greeting: 'Hello SAREB team,',
    lineWho: 'The project is for',
    lineWhat: 'I need',
    emptyAbout: 'Your description appears here as you type.',
    open: 'Open in my email',
    copy: 'Copy message',
    copied: 'Message copied',
    copyFailed: 'Couldn’t copy. Select the text and copy it yourself.',
    note: 'Nothing is sent from this page. You’ll review the message in your email before sending it.',
  },

  footer: {
    line: 'Software for companies and individuals.',
    pages: 'Site',
    contact: 'Contact',
    rights: 'SAREB Technology. All rights reserved.',
  },
};
