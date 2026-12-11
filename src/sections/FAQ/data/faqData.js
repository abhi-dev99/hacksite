export const HIDEOUT_CATEGORIES = [
  { id: 'all', label: 'All Cases', code: 'DIR-00' },
  { id: 'plan', label: 'The Plan', code: 'DIR-01' },
  { id: 'crew', label: 'Crew & Fees', code: 'DIR-02' },
  { id: 'tracks', label: 'Themes & Tech', code: 'DIR-03' },
  { id: 'rules', label: 'Rules & Venue', code: 'DIR-04' },
  { id: 'vault', label: 'Prizes & Jury', code: 'DIR-05' },
];

export const FAQ_DOSSIERS = [
  {
    id: 'FILE-01',
    featured: true,
    category: 'plan',
    tag: 'THE OVERVIEW',
    clearance: 'LEVEL-01 // PUBLIC',
    question: 'What is the VIT x CCOEW Hackathon?',
    answer:
      'It is a 24-hour Money Heist themed offline innovation sprint jointly hosted by VIT and CCOEW. Teams gather inside the hideout to architect, engineer, and pitch original software or hardware prototypes across curated tracks before the vault clock hits zero.',
  },
  {
    id: 'FILE-02',
    featured: true,
    category: 'crew',
    tag: 'ELIGIBILITY',
    clearance: 'LEVEL-01 // CREW',
    question: 'Who can participate?',
    answer:
      'All undergraduate and postgraduate students from any recognized college or university with a valid student ID can apply. Cross-college and multidisciplinary teams (engineers, designers, AI builders, and product strategists) are strongly encouraged.',
  },
  {
    id: 'FILE-03',
    featured: true,
    category: 'tracks',
    tag: 'THEMES / TRACKS',
    clearance: 'LEVEL-02 // BRIEF',
    question: 'What are the themes for this year?',
    answer:
      'This edition features tracks spanning AI & Autonomous Systems, FinTech & Cyber Defense, Smart Sustainability, HealthTech, and Open Innovation. Exact problem briefs are unsealed during the opening Professor briefing.',
  },
  {
    id: 'FILE-04',
    featured: true,
    category: 'plan',
    tag: 'REGISTRATION',
    clearance: 'LEVEL-01 // ENTRY',
    question: 'How do I register?',
    answer:
      'Click the "Register Now" button in the top-right corner to submit your team name, team lead email, and squad size. Once your proposal passes initial screening, your crew receives an official confirmation pass and reporting coordinates.',
    actionLabel: 'Register Your Team',
  },
  {
    id: 'FILE-05',
    featured: true,
    category: 'crew',
    tag: 'TEAM SIZE',
    clearance: 'LEVEL-01 // SQUAD',
    question: 'What is the team size?',
    answer:
      'Every crew must consist of 2 to 4 members. Solo participation is not permitted—just like every precision heist, you need complementary strengths across coding, UI/UX design, and pitch strategy.',
  },
  {
    id: 'FILE-06',
    featured: true,
    category: 'crew',
    tag: 'ENTRY FEE',
    clearance: 'LEVEL-01 // ZERO COST',
    question: 'Are there any registration fees?',
    answer:
      'Zero. Entry is 100% free for all shortlisted teams—including full 24-hour venue access, high-speed Wi-Fi, meals, midnight coffee, mentorship, and official hackathon kits.',
  },
  {
    id: 'FILE-07',
    featured: false,
    category: 'plan',
    tag: 'FIRST-TIMERS',
    clearance: 'LEVEL-02 // MENTORS',
    question: 'Is this hackathon beginner-friendly if it is our first time?',
    answer:
      'Absolutely. You do not need to be a veteran builder. Industry mentors and senior volunteers will be on the floor throughout the 24 hours to help validate your architecture, debug blockers, and polish your final demo.',
  },
  {
    id: 'FILE-08',
    featured: false,
    category: 'rules',
    tag: 'ORIGINALITY',
    clearance: 'LEVEL-03 // PROTOCOL',
    question: 'Can we build on a pre-existing project or pre-written codebase?',
    answer:
      'No. All core code, models, designs, and hardware integrations must be built during the 24-hour hackathon window. Open-source libraries, public APIs, and standard boilerplate frameworks are allowed, provided core commits start at kickoff.',
  },
  {
    id: 'FILE-09',
    featured: false,
    category: 'rules',
    tag: 'CHECKPOINTS',
    clearance: 'LEVEL-03 // VENUE',
    question: 'Are we required to stay at the venue for the full 24 hours?',
    answer:
      'Yes. Once check-in closes, at least two team members must remain at your workstation during mentoring and evaluation checkpoints. Meals, midnight refreshments, and designated rest zones are provided inside the venue.',
  },
  {
    id: 'FILE-10',
    featured: false,
    category: 'tracks',
    tag: 'EQUIPMENT & AI',
    clearance: 'LEVEL-02 // GEAR',
    question: 'What should we bring, and are AI coding tools allowed?',
    answer:
      'Bring laptops, chargers, extension boards, college ID cards, and any specialized hardware sensors. Using AI coding assistants, pretrained models, and cloud APIs is permitted as long as disclosed and paired with genuine engineering.',
  },
  {
    id: 'FILE-11',
    featured: false,
    category: 'vault',
    tag: 'EVALUATION',
    clearance: 'LEVEL-04 // JURY',
    question: 'How will projects be judged when time runs out?',
    answer:
      'Jury panels score teams on Innovation & Problem Fit (25%), Technical Execution (30%), Real-World Impact (20%), UI/UX Craft (15%), and Live Demo Clarity (10%). Working prototypes carry far more weight than slide decks.',
  },
  {
    id: 'FILE-12',
    featured: false,
    category: 'vault',
    tag: 'PRIZES & IP',
    clearance: 'LEVEL-04 // VAULT',
    question: 'What are the prizes, and who owns the intellectual property?',
    answer:
      'Winning crews claim cash bounties, track awards, sponsor perks, and official certificates. Your team retains 100% ownership and intellectual property of everything you build during the hackathon.',
  },
];
