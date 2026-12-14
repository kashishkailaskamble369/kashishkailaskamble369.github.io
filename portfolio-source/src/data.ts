// ─────────────────────────────────────────────────────────────
// All site content lives here. Every figure comes from Kashish's
// existing portfolio, case-study pages, resume or GitHub READMEs.
// Edit text here; the components read from this file.
// ─────────────────────────────────────────────────────────────

export const LINKS = {
  email: ['kashishkamble2003', 'gmail.com'] as const, // joined in the browser so bots can't scrape it
  linkedin: 'https://www.linkedin.com/in/kashishkamble369/',
  github: 'https://github.com/kashishkailaskamble369',
  handshake: 'https://brandeis.joinhandshake.com/profiles/kashishkamble343',
  resume: 'Kashish_Kamble_Resume.pdf',
  poetry: 'https://www.instagram.com/engraved_inheartt/',
};

export const AVAILABILITY = 'Full-time from Aug 2027 · Spring 2027 internship (CPT) · Open to relocation';
export const AVAILABILITY_SHORT = 'Available full-time from Aug 2027';

// Portraits used as the recurring "character". To add more real photos
// (sitting, at a laptop, presenting), drop background-removed WebP files
// in /public and add them here — the About section cycles through them.
export const PORTRAITS = [
  { src: 'kashish-cutout.webp', alt: 'Kashish Kamble in a dark blazer, smiling', fit: 'cutout' },
  { src: 'kashish-closeup.webp', alt: 'Close-up portrait of Kashish Kamble', fit: 'photo' },
  { src: 'kashish-event.webp', alt: 'Kashish Kamble at a Brandeis networking event', fit: 'photo' },
] as const;

export const CHAPTERS = [
  {
    n: '01', kicker: 'Aurangabad → Bengaluru',
    title: 'It started with <em>curiosity.</em>',
    body: 'I grew up in Aurangabad, India, and studied data science and analysis at Jain University in Bengaluru: statistics, programming and business, side by side. My first internship at PrepInsta was the first time I cleaned a messy dataset and watched a dashboard answer a real question.',
    portrait: 0,
  },
  {
    n: '02', kicker: 'The floor',
    title: 'Then I learned what data <em>costs.</em>',
    body: 'At Shakti Traders, our family business, I planned inventory for 700+ products on 4–5% margins, where one bad forecast hit profit straight away. At Endurance Technologies I built Java and SQL tools that replaced paper logs on a factory floor. A stockout I could have seen coming. A factory log nobody could search. Those problems pulled me into analytics.',
    portrait: 1,
  },
  {
    n: '03', kicker: 'Boston',
    title: 'Now I make the numbers <em>mean something.</em>',
    body: "At Brandeis I'm finishing an MS in Business Analytics (STEM): econometrics in R, machine learning, Gen AI and a client engagement as a Strategy Consultant for Schneider Electric. I like questions where the answer changes a decision, and I always say what the data can't prove.",
    portrait: 2,
  },
  {
    n: '04', kicker: 'Beyond the analysis',
    title: 'Listening first, then <em>explaining clearly.</em>',
    body: "As an SBE Captain I represent the business school, and at the Brandeis Phonathon I talk with alumni every week about why supporting Brandeis matters. Next I'm joining the teaching team for Advanced Data Analytics. I speak English, Hindi and Marathi.",
    portrait: 0,
  },
];

export type Project = {
  k: string; n: string; title: string; tag: string; when: string;
  problem: string; approach: string; tools: string[]; findings: string;
  implication: string; contribution: string;
  stat?: { v: string; l: string }[];
  links: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    k: 'schneider-physical-ai', n: '01', title: 'Schneider Electric', tag: 'Physical AI & Robotics', when: 'Strategy Consultant · Summer 2026',
    problem: "Which robotics, sensor and predictive-maintenance ideas are worth Schneider Electric's time, and who should it partner with?",
    approach: "Our five-person team scored 45 use cases across 11 sectors on market size and Schneider's ability to win, using market sizing, competitor benchmarks and partner screening.",
    tools: ['Market sizing', 'Excel scoring model', 'Competitor benchmarking', 'Partner strategy'],
    findings: 'Substation inspection robots, grid drones, AMR fleets, facility sensors and data-center cooling were compared on value and fit.',
    implication: "A shortlist of where Schneider should focus, and how a partner would plug into its EcoStruxure platform.",
    contribution: 'I owned predictive maintenance and sensor networks, and recommended a primary and a backup technology partner, covering value exchange, structure and fit.',
    stat: [{ v: '45', l: 'use cases scored' }, { v: '11', l: 'sectors' }, { v: '5', l: 'person team' }],
    links: [
      { label: 'Case study', href: 'projects/schneider-physical-ai.html' },
      { label: 'LinkedIn post', href: 'https://www.linkedin.com/posts/kashishkamble369_schneiderelectric-businessanalytics-artificialintelligence-share-7507179862693023745-ZAzO/' },
    ],
  },
  {
    k: 'nursing-home-llm', n: '02', title: 'Reading, Recalling or Calling', tag: 'LLM evaluation', when: 'Gen AI research · Fall 2026',
    problem: 'When an AI assistant summarizes CMS nursing-home inspection citations, are its numbers accurate, and can they be checked against the source?',
    approach: 'Our three-person team ran 1,590 automated tests of gpt-5.4-mini and GPT-5.4 over 418,947 CMS records, with six hypotheses, a calculation tool, a deliberately faulty tool and exact citation checks.',
    tools: ['Python', 'OpenAI API', 'LLM evaluation', 'Experiment design'],
    findings: 'Accuracy fell from 96% to 17% as record lists grew. One instruction to use a calculation tool lifted the biggest homes to 83%, but left alone the model chose the tool only 8% of the time and trusted a wrong tool answer in 42 of 42 runs.',
    implication: "Don't let a model count long lists in its head: require the tool, and check what the tool says.",
    contribution: 'Team research project with Yannick Tebuka and Tayyab Zahid, built from brief generator to benchmark to 1,590-run study. Code and paper are public.',
    stat: [{ v: '1,590', l: 'automated tests' }, { v: '96→17%', l: 'accuracy on long lists' }, { v: '42/42', l: 'trusted a faulty tool' }],
    links: [
      { label: 'Case study', href: 'projects/nursing-home-llm.html' },
      { label: 'Code on GitHub', href: 'https://github.com/kashishkailaskamble369/genai-llm-nursing-home-records' },
    ],
  },
  {
    k: 'wegotyourback', n: '03', title: 'WEgotyourBack', tag: 'Applied AI MVP', when: 'Applied ML + pitch · Fall 2026',
    problem: 'Job scams nearly tripled in four years, and students are easy targets. Can a model reliably tell a fake posting from a real one, and explain why?',
    approach: 'TF-IDF text features and a logistic regression model trained on 17,880 job ads, backed by readable red-flag rules, inside a copilot that also tailors an honest resume and suggests referrals. Pitched Shark Tank–style.',
    tools: ['Python', 'scikit-learn', 'TF-IDF + logistic regression', 'Streamlit'],
    findings: 'On 3,174 ads it never saw, it caught 80% of fakes with 91% precision and only 0.4% false alarms. F1 0.85 vs 0.17 for keyword rules (ROC-AUC 0.98).',
    implication: 'A simple, explainable model beats keyword rules and gives the same verdict every time, with its reasons shown.',
    contribution: 'Built with a teammate: Scam Shield model, the app and the pitch. The app is live and the code is public with 22 passing tests.',
    stat: [{ v: '91%', l: 'precision' }, { v: '80%', l: 'fakes caught' }, { v: '0.4%', l: 'false alarms' }],
    links: [
      { label: 'Try the live app', href: 'https://wegotyourback.streamlit.app' },
      { label: 'Code on GitHub', href: 'https://github.com/kashishkailaskamble369/WEgotyourBack' },
      { label: 'Case study', href: 'projects/wegotyourback.html' },
    ],
  },
  {
    k: 'supply-chain-optimization', n: '04', title: 'Supply Chain Optimization', tag: 'Warehouse stocking plan', when: 'Operations research',
    problem: 'A consumer-goods company entering a new market needs to decide how much stock goes to each warehouse.',
    approach: 'I modeled the decision with linear programming in Python, with warehouse capacity and market demand as limits, and showed the plan in Power BI.',
    tools: ['Python', 'Linear programming', 'Power BI'],
    findings: 'A lowest-cost allocation plan that respects capacity and demand.',
    implication: 'Managers read the plan in a dashboard, not a spreadsheet of equations, so they can act on it.',
    contribution: 'Built the optimization model and the Power BI view.',
    links: [
      { label: 'Case study', href: 'projects/supply-chain-optimization.html' },
      { label: 'LinkedIn post', href: 'https://www.linkedin.com/posts/kashishkamble369_final-project-supply-chain-management-for-ugcPost-7260168075734319105-XyU1/' },
    ],
  },
  {
    k: 'medical-insurance', n: '05', title: 'Healthcare Analytics & Econometrics', tag: 'Predicting insurance charges', when: 'Regression in R · Spring 2026',
    problem: 'How much do age, BMI, children, sex, smoking and region change what people pay for medical insurance?',
    approach: 'Multiple linear regression in R on 1,338 records, with exploratory charts and model diagnostics.',
    tools: ['R', 'Multiple regression', 'Model diagnostics', 'Exploratory analysis'],
    findings: 'The model explained about 75% of the variation in charges (adjusted R² 0.749). Smoking was the biggest driver, about $23,849 a year, holding the rest constant.',
    implication: 'Smoking status matters far more than region or sex for cost. Diagnostics showed uneven variance, so predictions need that caveat.',
    contribution: 'Team project with Sriya Maroju; the code is public on GitHub.',
    stat: [{ v: '0.749', l: 'adjusted R²' }, { v: '$23,849', l: 'smoker effect / yr' }, { v: '1,338', l: 'records' }],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/kashishkailaskamble369/medical-insurance-cost-regression' },
      { label: 'Case study', href: 'projects/medical-insurance.html' },
    ],
  },
  {
    k: 'h1b-policy-mobility', n: '06', title: 'Business Intelligence & Data Visualization', tag: 'H-1B policy & Boston mobility', when: 'Tableau · Spring 2026',
    problem: 'After the September 2025 H-1B policy change, did foot traffic drop in Boston and Cambridge tech and university areas?',
    approach: 'We compared 65,360 place-month records of Advan foot-traffic data, January 2025 vs January 2026, with Tableau maps, distributions and dwell-time comparisons.',
    tools: ['Tableau', 'Geospatial analysis', 'Advan data'],
    findings: 'Both groups changed less than 1% (+0.48% vs −0.77%): no clear local decline.',
    implication: "Two snapshots can't isolate a policy's effect, so we said so instead of over-claiming.",
    contribution: 'Group project with Tayyab Zahid and Sriya Maroju. For more BI work, see the SVP Boston nonprofit data hub from DeisHacks, where I built the SQLite database behind a Tableau dashboard.',
    stat: [{ v: '65,360', l: 'place-months' }, { v: '<1%', l: 'change, both groups' }],
    links: [
      { label: 'Case study', href: 'projects/h1b-policy-mobility.html' },
      { label: 'DeisHacks data hub', href: 'projects/deishack.html' },
    ],
  },
];

export const JOURNEY = [
  { year: '2021', kind: 'Education', title: "Bachelor's, Data Science & Analysis", org: 'Jain University · Bengaluru', body: 'Statistics, programming and business. 2021 – 2024.' },
  { year: '2023', kind: 'Experience', title: 'Data Intern', org: 'PrepInsta', body: 'Python, SQL and Excel analysis, plus Tableau dashboards. Dec 2023 – Feb 2024.' },
  { year: '2024', kind: 'Experience', title: 'Assistant Manager, Operations & Supply Chain', org: 'Shakti Traders · Aurangabad', body: 'Planned inventory for 700+ products in a business selling about ₹30 lakh (~$32K) a month, on 4–5% margins. May 2024 – Nov 2025.' },
  { year: '2025', kind: 'Experience', title: 'Intern', org: 'Endurance Technologies · Aurangabad', body: 'Built production and test-track tracking tools in Java and SQL. Jan – Apr 2025.' },
  { year: '2026', kind: 'Education', title: 'MS in Business Analytics (STEM)', org: 'Brandeis University · Waltham, MA', body: 'Analytics, econometrics in R, Gen AI and a client consulting project. Jan 2026 – May 2027.' },
  { year: '2026', kind: 'Experience', title: 'Strategy Consultant', org: 'Schneider Electric · Boston', body: 'Predictive maintenance and partner strategy for Physical AI (client engagement through Brandeis). May – Aug 2026.' },
  { year: '2026', kind: 'Leadership', title: 'SBE Captain · Alumni Engagement & Fundraising Representative', org: 'Brandeis School of Business and Economics · Brandeis Phonathon', body: 'Representing the business school since Nov 2026; building relationships with alumni since Sep 2026.' },
  { year: '2027', kind: 'Next', title: 'Teaching Assistant, Advanced Data Analytics → your team', org: 'Graduating May 2027', body: 'Full-time from Aug 2027 or a Spring 2027 internship (CPT). Open to relocation.' },
];

export const TOOLS = [
  'Python', 'R', 'SQL', 'Tableau', 'Power BI', 'Excel', 'Machine Learning', 'Econometrics',
  'Generative AI', 'Business Intelligence', 'Statistical Modeling', 'Data Visualization', 'Supply Chain Analytics',
];
// Where each tool was actually used (shown when a visitor picks a tool)
export const TOOL_USE: Record<string, string> = {
  Python: 'LLM evaluation (1,590 tests), WEgotyourBack, restaurant markets, warehouse plan',
  R: 'Insurance-charges regression; econometrics coursework',
  SQL: 'Endurance tracking tools, DeisHacks SQLite database, PrepInsta analysis',
  Tableau: 'H-1B mobility maps, DeisHacks dashboard, PrepInsta dashboards',
  'Power BI': 'Warehouse stocking plan',
  Excel: 'Schneider Electric use-case scoring model, Shakti Traders inventory planning',
  'Machine Learning': 'WEgotyourBack: TF-IDF + logistic regression, F1 0.85',
  Econometrics: 'Regression and diagnostics in R at Brandeis',
  'Generative AI': 'Reading, Recalling or Calling: when LLMs get records right',
  'Business Intelligence': 'Dashboards for the warehouse plan, DeisHacks and H-1B study',
  'Statistical Modeling': 'Insurance regression (adjusted R² 0.749)',
  'Data Visualization': 'Every project ends in a chart a manager can read',
  'Supply Chain Analytics': 'Shakti Traders inventory for 700+ products; warehouse optimization',
};

// Only verified recommendations go here, quoted with permission.
// The section stays hidden while this list is empty.
export const RECOMMENDATIONS: { quote: string; name: string; role: string }[] = [];

export const BEYOND = [
  { t: 'Poetry', d: 'I write poems. Some of them live on Instagram at @engraved_inheartt.', href: LINKS.poetry },
  { t: 'Reading', d: 'One of the ways I recharge after a long day of data.' },
  { t: 'Dancing', d: 'The other way I recharge.' },
  { t: 'Cooking', d: 'Time in the kitchen, away from the screen.' },
  { t: 'Giving back', d: 'Twice a year my family donates food to people in need, and I take part every time.' },
  { t: 'People', d: 'Phonathon made me comfortable on the phone with people I’ve never met. I still love those conversations.' },
];
