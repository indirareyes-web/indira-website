/* ==========================================================================
   Site content. Edit the text here; the page builds itself from these lists.
   ========================================================================== */

/* "Teams I've helped" marquee and the logos in Experience.
   outline: true adds a thin border for logos that are mostly white. */
const COMPANIES = [
  {
    name: "American Express",
    logo: "assets/logos/amex.png",
  },
  {
    name: "Elsevier",
    logo: "assets/logos/elsevier.svg",
  },
  {
    name: "J.P. Morgan Chase",
    logo: "assets/logos/chase.svg",
  },
  {
    name: "Publicis Sapient",
    logo: "assets/logos/publicis-sapient.png",
  },
  {
    name: "Cyber-Duck",
    logo: "assets/logos/cyber-duck.png",
    outline: true,
  },
  {
    name: "Nestlé",
    logo: "assets/logos/nestle.png",
    outline: true,
  },
  {
    name: "M&S",
    logo: "assets/logos/marks-and-spencer.png",
  },
  {
    name: "Mitsubishi Electric",
    logo: "assets/logos/mitsubishi-electric.svg",
  },
  {
    name: "Royal College of Anaesthetists",
    logo: "assets/logos/rcoa.png",
    outline: true,
  },
  {
    name: "JMMB",
    logo: "assets/logos/jmmb.png",
  },
  {
    name: "Verizon",
    logo: "assets/logos/verizon.svg",
  },
];

/* Toolkit chips. square: true gives the logo slightly rounded corners. */
const TOOLS = [
  {
    name: "Jira / JQL",
    logo: "assets/logos/jira.svg",
    square: false,
  },
  {
    name: "Confluence",
    logo: "assets/logos/confluence.svg",
    square: false,
  },
  {
    name: "Aha!",
    logo: "assets/logos/aha.webp",
    square: true,
  },
  {
    name: "Smartsheet",
    logo: "assets/logos/smartsheet.webp",
    square: true,
  },
  {
    name: "Airtable",
    logo: "assets/logos/airtable.svg",
    square: false,
  },
  {
    name: "Power BI",
    logo: "assets/logos/power-bi.webp",
    square: false,
  },
  {
    name: "ChatGPT",
    logo: "assets/logos/chatgpt-logo.svg",
    square: false,
  },
  {
    name: "Copilot",
    logo: "assets/logos/copilot-logo.svg",
    square: false,
  },
  {
    name: "Excel",
    logo: "assets/logos/excel.webp",
    square: false,
  },
  {
    name: "MSProject",
    logo: "assets/logos/msproject-logo.svg",
    square: false,
  },
  {
    name: "Rovo",
    logo: "assets/logos/atlassian-rovo.webp",
    square: false,
  },
   {
    name: "Claude",
    logo: "assets/logos/claude.webp",
  },
  {
    name: "Miro",
    logo: "assets/logos/miro.svg",
    square: false,
  },
  {
    name: "Figma",
    logo: "assets/logos/figma.svg",
    square: false,
  },
];

/* "My impact": the four number cards near the top. */
const IMPACT = [
  {
    number: "25%",
    word: "faster",
    text: "From request to release, across 13 teams.",
    company: "J.P. Morgan Chase",
  },
  {
    number: "95%",
    word: "fewer incidents",
    text: "After moving a medical learning platform to AWS.",
    company: "RCoA",
  },
  {
    number: "£20M+",
    word: "managed",
    text: "In cloud and API programmes for Nestlé, M&S and others.",
    company: "Publicis Sapient",
  },
  {
    number: "150",
    word: "accounts kept",
    text: "From medical education institutions, through a delayed launch.",
    company: "Elsevier",
  },
];

/* Education & certifications. logo is optional: without one, the tile shows the
   letters you put in "letters". fill: true makes the logo fill its square. */
const EDUCATION = [
  {
    title: "MSc Project Management",
    detail: "University of Portsmouth · 2017",
    logo: "assets/logos/portsmouth.webp",
    fill: true,
  },
  {
    title: "BSc Organisational Psychology",
    detail: "Universidad de la Tercera Edad · 2015",
    logo: "assets/logos/LOGO-UTE.png",
    fill: true,
  },
  {
    title: "Certified Scrum Product Owner",
    detail: "Scrum Alliance",
    logo: "assets/logos/scrum-alliance.webp",
  },
  {
    title: "Certified Scrum Master",
    detail: "Scrum Alliance",
    logo: "assets/logos/scrum-alliance.webp",
  },
  {
    title: "SAFe 5.0 Agilist",
    detail: "Scaled Agile",
    logo: "assets/logos/scaled-agile.webp",
  },
  {
    title: "AI Governance Professional",
    detail: "In progress",
    logo: "assets/logos/iapp-logo.svg",
    fill: true,
  },
];

/* The "Know-how" line under the Toolkit chips. */
const KNOW_HOW = ["AWS", "APIs", "Tokenization", "Responsible AI", "Governance", "GDPR", "FCA / Consumer Duty"];

/* Selected work: one stamp card per project, newest first.
   stamp = the image in assets/thumbs: just the name for .webp files ("amex"),
   or the full file name for other formats ("my-project.png").
   summary shows on the card; situation, actions and results show in the drawer. */
const WORK = [
  {
    stamp: "amex",
    company: "American Express",
    years: "2026",
    title: "Token Services Integration",
    summary: "Mapping capabilities, and the teams they depend on, all the way to 2027.",
    situation:
      "Amex is modernizing its payment-authorization systems. Token Services had multiple engineering squads delivering eight capabilities, with testing and release depending on teams across the wider payments network. The security-code build was done, but end-to-end testing with Virtual Payments hinged on a network encryption change nobody clearly owned.",
    actions: [
      "Built a roadmap linking capabilities to engineering features, cross-platform dependencies and release milestones through 2027",
      "Brought Token Services, Global Payment Network, Authorization and Virtual Payments together to agree owners, sequence and testing needs",
      "Flagged dependency to leadership as a watch item, and called for impact assessment when new encryption scope appeared",
    ],
    results: [
      "Virtual Payments committed to a testing window, with named owners for the remaining actions",
      "Build ready for end-to-end testing and the release on track to its target",
      "The capability plan became how Product and Engineering review milestones and dependencies",
    ],
  },
    {
    stamp: "amex-use-of-ai",
    company: "American Express",
    years: "2026",
    title: "AI for Programme Management",
    summary: "Using AI to forecast costs, assess team capacity and manage change",
    situation:
      "As part of the Enterprise Payments Modernisation programme, leadership needed a clear understanding of proposed engineering solution changes, a reliable full-year cost forecast, and a better view of capacity spread across Tokenization teams.",
    actions: [
      "Used Microsoft Copilot to build a forecast linking funded headcount, actual spend and projected costs, then reconciled the model against source data in Power BI",
      "Used ChatGPT Enterprise to summarize three significant change requests, including proposed architectural solutions. Checked each summary against the programme scope, product value and delivery context for SVP-level approval",
      "Used Atlassian Rovo and JQL to assess team capacity and feature readiness in Jira, identifying gaps in the planning and velocity data to act on",
    ],
    results: [
      "Uncovered and resolved a material gap in the full-year forecast, where past reports from January–September spend stood at under 50% of the approved allocation, and the forecast covered only two of the four teams delivering against it. I rebuilt the forecast using updated actuals, recalculated the variance against approved funding and used the revised forecast to prioritize the remaining work.",
      "SVP forum approved all change requests as presented, with a clear understanding of the business value, trade-offs, and delivery impact of each.",
      "Identified gaps in Jira’s planning and velocity data. Ahead of the next PI planning cycle, recommended independent checks and clearer standards for how Product teams recorded and updated work in Jira.",       
    ],
  },
   {
    stamp: "elsevier-ai",
    company: "Elsevier (RELX)",
    years: "2025–2026",
    title: "Responsible AI delivery",
    summary: "Building responsible AI checks into a $4.2M programme, without slowing it down.",
    situation:
      "Elsevier’s Nursing Health Education portfolio started a $4.2M investment in AI features, from agentic course-building to AI chat and quiz generation, on shared platforms with responsible-AI mandates and a July go-to-market.",
    actions: [
      "Built AI lifecycle checkpoints into existing technical and data reviews rather than adding parallel governance",
      "Partnered with Product and Data Science on model evaluation and content decisions",
      "Kept executives clear on budget, scope, risk and shared resourcing",
    ],
    results: [
      "Positive executive feedback on a low-friction approach",
      "Responsible AI built in from the proof of concept, not retrofitted",
      "Contributing to model selection and cost decisions",
    ],
  },
  {
    stamp: "elsevier-ck",
    company: "Elsevier (RELX)",
    years: "2025",
    title: "Stabilising ClinicalKey Student",
    summary: "Getting a late, wobbly launch back on track for 150 institutions.",
    situation:
      "A ~$1M initiative bringing AI-enabled features to ClinicalKey Student across North America and Europe was two months late and had been through three project managers. After go-live, access, login and tenant problems hit about 150 institutional accounts, with billing risk on top.",
    actions: [
      "Got GTM, Product and Engineering leadership in one room to find the root cause: features designed without the shared platform’s regional rules",
      "Secured a three-week controlled stabilisation with targeted fixes, staging tests on production-level data and edge-case checks with real accounts",
      "Put billing-risk controls in place and ran a weekly executive cadence",
    ],
    results: [
      "Major instability resolved and rollout completed across both regions",
      "No revenue lost, and the high-profile university accounts were kept",
      "Clearer platform testing standards for AI features",
    ],
  },
  {
    stamp: "chase-governance",
    company: "J.P. MorganChase",
    years: "2024",
    title: "Governance that sped delivery up",
    summary: "Turning reviews from a bottleneck into something 13+ squads could plan around.",
    situation:
      "Inside a heavily regulated bank aiming for start-up speed, governance was seen as the thing slowing releases. Engineering blamed CX reviews, and Product tried to bypass them. The real gap was structured intake, prioritisation and sequencing.",
    actions: [
      "Introduced a standard intake brief and SLAs across CX disciplines, including legal and compliance review",
      "Formalised a CX–Product RACI, go-to-market checkpoints and a clear Jira hierarchy",
      "Centralised expedited reviews so there was no reason to go around them",
    ],
    results: [
      "About 25% shorter cycle times across Borrow, Credit Monitoring and Insurance",
      "Biweekly releases restored and bypass attempts stopped",
      "Adopted as standard practice by CX leadership",
    ],
  },
  {
    stamp: "chase-model",
    company: "J.P. Morgan Chase",
    years: "2023–2025",
    title: "A governed operating model",
    summary: "Helping a stretched design and research team support six launches at once.",
    situation:
      "Chase UK had six product initiatives queued, from credit cards to Germany, while FCA, Consumer Duty, accessibility and audit demands intensified. Customer Experience (research, design, content, accessibility and legal review) had no operating model, and was being blamed for delays.",
    actions: [
      "Mapped the whole CX ecosystem over four months: roles, hand-offs, review layers and real workflows",
      "Designed a CX delivery flow covering ownership, review timing, quarterly planning and go-to-market prioritisation",
      "Piloted it with the Borrow product group as the dedicated CX delivery lead",
    ],
    results: [
      "About 25% shorter cycle times across CX-supported work",
      "The credit-card MVP launched within three months, after nearly a year stalled",
      "The model kept running after the function was reorganised",
    ],
  },
  {
    stamp: "rcoa",
    company: "Cyber-Duck for RCoA",
    years: "2017–2022",
    title: "Cloud migration and scale",
    summary: "Moving a medical learning platform to AWS, then helping it double in users.",
    situation:
      "The Royal College of Anaesthetists’ learning platform held sensitive data, blind peer-review workflows and strict audit trails, on unstable hosting, with academic deadlines that could not move. It also had to grow to serve a second college.",
    actions: [
      "Led a core team of six, including cloud engineering, through the AWS migration",
      "Scaled in steps with monitoring checkpoints, and tuned caching and capacity",
      "Adapted the multi-tenant architecture for the new college against a fixed academic deadline",
    ],
    results: [
      "5,000+ practitioners, doubling the user base",
      "95% fewer incidents and sub-second page loads",
      "Lean retainer support and ongoing renewals",
    ],
  },
  {
    stamp: "data-governance",
    company: "Cyber-Duck and beyond",
    years: "2017–today",
    title: "Data governance and privacy",
    summary: "Keeping privacy and audit trails built in as platforms grew.",
    situation:
      "Platforms like the RCoA learning system handled sensitive data under GDPR and clinical standards, with role-based access, server-side masking and anonymised peer review. CMS and marketing builds needed consent, analytics and accessibility handled just as carefully.",
    actions: [
      "Put admin-only audit logging, retention rules and de-identification frameworks in place",
      "Governed consent tracking, cookie categories and data-minimising analytics choices",
      "Treated monitoring and storage management as governance tools, and now contributes to AI model-selection reviews",
    ],
    results: [
      "Sensitive platform scaled to 5,000+ users with no regulatory breaches",
      "Privacy conflicts resolved before exposure",
      "A practical base for her AI governance work",
    ],
  },
  {
    stamp: "jmmb",
    company: "JMMB, Dominican Republic",
    years: "2014–2016",
    title: "Post-merger integration",
    summary: "Bringing two banks and 200+ people together in six months.",
    situation:
      "JMMB acquired a small loans and mortgage bank in the Dominican Republic. Two teams, two locations and different processes had to become one bank, with a strict regulatory firewall between banking and investment advice, and JMMB’s culture kept intact.",
    actions: [
      "Led the integration workstream through influence, reporting to country leadership",
      "Consolidated facilities and standardised HR, onboarding and sales processes",
      "Designed customer routing and role boundaries to enforce the regulatory firewall, and ran redundancies with dignity and transparency",
    ],
    results: [
      "200+ employees integrated within six months",
      "Customer satisfaction up about 30%",
      "No unplanned attrition beyond planned redundancies",
    ],
  },
  {
    stamp: "verizon",
    company: "Verizon Enterprise Solutions",
    years: "2012–2014",
    title: "Revenue platform upgrade",
    summary: "Upgrading a sales system that thousands of pay cheques depended on.",
    situation:
      "Verizon’s SalesView platform fed commissions and payroll for thousands of US sales reps, and had to be upgraded while staying live. Teams were spread across about five time zones, and the platform later expanded to the UK and EU.",
    actions: [
      "Turned shifting requirements into milestone plans, with sizing to show the cost of scope changes",
      "Ran RAID management, defect triage and UAT readiness aligned to change-board forums",
      "Set up a war room after early failed releases, and managed UK/EU requirements",
    ],
    results: [
      "Predictable monthly releases restored",
      "US upgrade delivered without disrupting payroll",
      "UK/EU expansion delivered within the existing architecture",
    ],
  },
];

/* Experience, newest first. The first three roles show; the rest sit behind "Show more".*/
const EXPERIENCE = [
  {
    company: "American Express",
    role: "Manager, Technical Project Manager",
    dates: "May 2026 – Dec 2026",
    blurb: "4 squads · ~6 enterprise teams · 8 capabilities · global payment-authorization modernization",
    shipped: [
      "AES encryption change for virtual payment card security codes, plus the matching legacy authorization update",
      "A roadmap linking enterprise-impacting capabilities to features, dependencies and releases through 2027",
    ],
    improved: [
      "Tokenization Portfolio forecast: found missing projected costs, corrected the full-year outlook, and documented the variance against approved funding in the monthly close, with reconciliation controls and an audit trail.",
      "Feature readiness: recurring Product and Engineering reviews made risks, owners, and planning assumptions visible across planning cycles."
    ],
    approach: [
      "I kept one roadmap that linked each capability to engineering milestones, cross-team dependencies, testing, and release sequencing. It separated what Tokenization could commit to from dates that depended on other teams.",
      "When a late encryption requirement appeared, I brought Cybersecurity, Central Authorization, Network, and Virtual Payments product and engineering teams together on ownership, scope, and testing sequence. I used the program's parallel-run commitment to secure engineering ownership and a delivery date. With January as the readiness target, ahead of the planned February start for parallel-run preparation. Virtual Payments accepted the possible transaction latency, and its decryption updates were implemented and undergoing testing.",
      "I also owned the change approval for transaction-counter reset functionality through senior governance. The implementation stayed within existing delivery plans."
    ]
  },
  {
    company: "Elsevier",
    role: "Program & Project Manager",
    dates: "Aug 2025 – Apr 2026",
    blurb: "Two initiatives: a $1M+ AI-enabled platform rollout (150 institutional accounts) and a $4.2M AI-build program",
    shipped: [
      "Completed the regional rollout of a $1M+ AI-enabled subscription platform after three PM transitions",
      "Transitioned residual platform issues into business-as-usual with defined ownership."
    ],
    improved: [
      "Resolved platform instability (tenant conflicts, content access issues, and login failures), avoided revenue exposure, and retained all 150 affected accounts.",
      "Business cases sharpened on benefits, risk and exposure for executive decisions",
    ],
    approach: [
      "On the rollout, I convened GTM, Product, and Engineering leadership to find the root cause: feature design conflicted with shared platform constraints across regions. I secured a three-week controlled stabilization extension covering architectural remediation, controlled change requests and budget realignment, staging tests on production-level data, and edge-case validation with selected institutional accounts. I added billing-risk controls to prevent revenue leakage and set a weekly executive cadence alongside technical stand-ups.",
      "On the AI build, I added Responsible AI checkpoints to the forums that already existed. I aligned Product, Data Science, and Engineering on model, platform, and cost, sequenced shared-service dependencies, and kept executive visibility on budget, scope, and risk."
    ]
  },
  {
    company: "J.P. Morgan Chase",
    role: "Program Manager",
    dates: "Sep 2023 – May 2025",
    blurb: "6 digital banking products · 13+ squads · FCA-regulated",
    shipped: [
      "Customer Experience (CX) Product Delivery operating model, adopted as the baseline input during audit cycles.",
      "Credit Card MVP, within three months after roughly a year-long stall",
    ],
    improved: [
      "Delivery cycle time down ~25% across CX-supported initiatives, with a biweekly release cadence restored for lending products.",
      "Compliance reviews moved upstream, eliminating informal governance bypass attempts, and reducing late-stage rework.",
    ],
    approach: [
      "Governance was seen as the blocker, so I spent four months mapping the CX ecosystem: roles, handoffs, review layers, and real workflows. Unveiling that designers and writers held more cross-product context than product managers, and resourcing was reactive.",
      "I designed a delivery flow with standardized intake briefs, SLAs across CX disciplines (including legal and compliance content reviews), a CX–Product–PME RACI, GTM prioritization checkpoints, a shared Jira hierarchy, and centralized routing for expedited reviews. I piloted it in the Lending group of products as dedicated CX delivery lead.",
      "Consumer Duty, accessibility, conduct, and audit requirements moved upstream. Review expectations were set at the start, so governance stayed rigorous and became predictable."
    ]
  },
  {
    company: "Publicis Sapient",
    role: "Agile Program Manager",
    dates: "May 2022 – May 2023",
    blurb: "£20M+ digital transformation portfolio · global retail clients including Nestlé and M&S",
    shipped: [
      "API-integrated, cloud-native platforms for global retail clients across the £20M+ portfolio.",
      "Technical capability matrix supporting M&S' transition toward deeper server-level engineering and its long-term platform goals."
    ],
    improved: [
      "Delivery decisions and stakeholder confidence, through sequencing and reporting that held up as client scope changed.",
    ],
    approach: [
      "I ran program governance, commercial alignment, and dependency management across distributed engineering, product, client, and vendor teams.",
      "As scope shifted, I re-sequenced work and kept reporting current, so clients could see trade-offs and decide on them.",
      "The capability matrix mapped M&S' engineering skills against the structure its platform goals required."
    ]
  },
  {
    company: "Cyber-Duck",
    role: "Project Manager",
    dates: "Dec 2017 – May 2022",
    blurb: "7+ concurrent workstreams · Royal College of Anaesthetists Learning platform · 5,000+ users · GDPR and clinical data constraints",
    shipped: [
      "AWS migration of a data-heavy learning platform, including SIT and UAT environments and planned, communicated downtime.",
      "Multi-tenant expansion to serve the Faculty of Intensive Care Medicine, delivered against a fixed academic deadline (November takeover, August go-live), which doubled the user base."
    ],
    improved: [
      "Platform incidents down 95% and sub-second page loads for high-data users, supporting contract renewals and a lean retainer model.",
      "Platform scaled to 5,000+ users with no regulatory breaches and audit integrity preserved.",
    ],
    approach: [
      "I led a core team of six, including cloud engineering. We scaled load in increments, starting around 500 users, with monitoring checkpoints at each stage. We tuned caching and AWS capacity and added alerting for traffic, CDN behavior, and storage thresholds.",
      "I treated governance as part of the architecture: admin-only audit logging, GDPR-aligned retention and data classification, de-identified workflows for blind peer review, and role-based data masking across tenants.",
      "For the expansion, I translated platform constraints for a product lead new to agile delivery and aligned the fixed academic deadline with the technical plan."
    ],
  },
  {
    company: "JMMB",
    role: "Organisational Development Specialist",
    dates: "Apr 2014 – Sep 2016",
    blurb: "Post-acquisition bank integration · 200+ employees · two locations consolidated into one · Dominican Republic",
    shipped: [
      "Integrated the acquired bank into JMMB’s Dominican operations in six months, consolidating two locations into one operating structure.",
      "HRIS implementation as HR business partner, from requirements and data migration through role-based access, testing, and post-implementation stabilization."
    ],
    improved: [
      "Customer satisfaction up ~30% after the integration, with no destabilizing attrition beyond planned redundancies.",
      "Regulatory separation between banking and investment advisory enforced through customer routing logic and role boundaries, with service standards and SOPs standardized across the merged entity."
    ],
    approach: [
      "I led the integration through influence across business units, reporting to country leadership. Work ran in phases alongside group-level policy and service-standard programs.",
      "I standardized HR policies, onboarding, and performance frameworks, redesigned sales and customer onboarding, and rewrote job descriptions fitting to compliance rules.",
      "For required workforce reductions, I co-designed structured transition processes with communication panels, job-search support, and executive participation in separation conversations."
    ],
  },
  {
    company: "Verizon",
    role: "Project Manager",
    dates: "Jun 2012 – Apr 2014",
    blurb: "Revenue-critical sales and compensation platform · thousands of sales representatives · engineering across ~5 time zones",
    shipped: [
      "An upgrade to a sales management platform behind commissions and payroll",
      "Extension of the platform to UK and EU markets, accommodating regional tax, commission, and feature variations within the existing architecture."
    ],
    improved: [
      "Predictable monthly releases restored across five time zones",
      "Defect leakage reduced through tighter QA and UAT coordination."
    ],
    approach: [
      "The platform fed commission and payroll, so errors had financial consequences. I translated shifting business requirements into milestone plans, sized the scope impact of changes, and managed RAID and dependency sequencing.",
      "After early failed release forums, we aligned releases to Change Advisory Board governance and structured ceremonies for defect triage across time zones.",
      "For UK and EU requirements, I managed intake and prioritization so regional variations never touched the core compensation engine."
    ],
  },
];

/* How I work tickets, each with a recommendation quote behind the comment icon. */
const HOW_I_WORK = [
  {
    id: "IRO",
    title: "Commitments are not assumptions",
    text: "A clear line between what’s confirmed and what’s still a plan, so leaders decide with the real picture.",
    labels: ["Delivery"],
    quote:
      "…ensuring that decisions already made are understood and that upcoming decisions are discussed openly.",
    name: "N. Turci",
    initials: "NT",
    role: "Digital Product Manager, American Express",
  },
  {
    id: "IRO",
    title: "Compliance goes upstream",
    text: "Privacy, accessibility, Consumer Duty and audit at the start of the work, not as late surprises.",
    labels: ["Governance"],
    quote:
      "…operating effectively across large, cross-functional stakeholder groups in highly regulated environments.",
    name: "D. Battleson",
    initials: "DB",
    role: "CX Lead Executive Director, JPMorganChase",
  },
  {
    id: "IRO",
    title: "Make the trade-off visible",
    text: "Scope, capacity, architecture and money on one page, so hard calls get made early and once.",
    labels: ["Planning"],
    quote: "She asks precise, well-timed questions that surface assumptions, align stakeholders…",
    name: "C. Liu",
    initials: "CL",
    role: "Commercial Manager, Elsevier",
  },
];

/* The cosmic check-in tarot deck. number = the original tarot card's number,
   icon = a key in TAROT_ART below. */
const TAROT_DECK = [
  {
    number: "0",
    name: "The Kickoff",
    icon: "flag",
    reading:
      "Everything is possible and nothing is decided yet. Enjoy it, now write down the goal.",
  },
  {
    number: "I",
    name: "The Prototype",
    icon: "wand",
    reading: "Make it rough, make it real, and put it in front of someone by Friday.",
  },
  {
    number: "II",
    name: "The Discovery",
    icon: "lens",
    reading: "The answer is in a conversation you haven’t had yet. Go and listen.",
  },
  {
    number: "IV",
    name: "The Stakeholder",
    icon: "crown",
    reading: "Someone important hasn’t been asked yet. Ask them today, kindly.",
  },
  {
    number: "VII",
    name: "The Roadmap",
    icon: "path",
    reading: "The path is clear for three steps. Trust the fourth will appear.",
  },
  {
    number: "X",
    name: "The Dependency",
    icon: "chain",
    reading: "What you don’t map will map you. Draw the line before it draws itself.",
  },
  {
    number: "XI",
    name: "The Trade-off",
    icon: "scales",
    reading: "You can’t have both. Choose out loud and everyone will rest easier.",
  },
  {
    number: "XIII",
    name: "The Backlog",
    icon: "hourglass",
    reading: "Not everything waiting for you is meant for you. Let some of it go.",
  },
  {
    number: "XVI",
    name: "The Incident",
    icon: "bolt",
    reading: "Something will break. Stay calm, write it down, fix the cause.",
  },
  {
    number: "XVII",
    name: "The Go-Live",
    icon: "star",
    reading: "The stars align. Freeze the scope and let it ship.",
  },
  {
    number: "XVIII",
    name: "The Unknown",
    icon: "moon",
    reading: "Not every risk is visible yet. Leave a little room in the plan.",
  },
  {
    number: "XIX",
    name: "The Retro",
    icon: "sun",
    reading: "Something ended well. Name what worked before you move on.",
  },
  {
    number: "XXI",
    name: "The Rollout",
    icon: "globe",
    reading: "It’s out in the world. Celebrate, then watch the numbers.",
  },
];

/* 15x15 pixel art for the tarot cards: # is a filled pixel. */
const TAROT_ART = {
  flag: [
    "...............",
    "..#............",
    "..#########....",
    "..##########...",
    "..###########..",
    "..##########...",
    "..#########....",
    "..#............",
    "..#............",
    "..#............",
    "..#............",
    "..#............",
    ".###...........",
    "#####..........",
    "...............",
  ],
  wand: [
    "......#...#....",
    ".......#.#.....",
    "....#..###..#..",
    ".....#######...",
    "....#########..",
    ".....#######...",
    "....#..###..#..",
    "......##.#.....",
    ".....##...#....",
    "....##.........",
    "...##..........",
    "..##...........",
    ".##............",
    "##.............",
    "...............",
  ],
  lens: [
    "...............",
    "...#####.......",
    "..#.....#......",
    ".#.......#.....",
    ".#.......#.....",
    ".#.......#.....",
    ".#.......#.....",
    ".#.......#.....",
    "..#.....#......",
    "...#####.#.....",
    "........###....",
    ".........###...",
    "..........###..",
    "...........###.",
    "............##.",
  ],
  crown: [
    "...............",
    "...............",
    ".#.....#.....#.",
    ".##...###...##.",
    ".###.#####.###.",
    ".#############.",
    ".#############.",
    ".##.##.#.##.##.",
    ".#############.",
    "...............",
    ".#############.",
    ".#############.",
    "...............",
    "...............",
    "...............",
  ],
  path: [
    ".......#.......",
    "..##########...",
    "..###########..",
    "..############.",
    "..###########..",
    "..##########...",
    ".......#.......",
    "...##########..",
    "..###########..",
    ".############..",
    "..###########..",
    "...##########..",
    ".......#.......",
    ".......#.......",
    ".....#####.....",
  ],
  chain: [
    "...............",
    ".######........",
    ".#....#........",
    ".#....#........",
    ".#..######.....",
    ".#..#.#..#.....",
    ".######..#.....",
    "....#....#.....",
    "....#..######..",
    "....####.#..#..",
    ".......#....#..",
    ".......#....#..",
    ".......######..",
    "...............",
    "...............",
  ],
  scales: [
    ".......#.......",
    "......###......",
    "###############",
    ".#.....#.....#.",
    "#.#....#....#.#",
    "#..#...#...#..#",
    "#####..#..#####",
    ".###...#...###.",
    ".......#.......",
    ".......#.......",
    ".......#.......",
    ".......#.......",
    ".....#####.....",
    "....#######....",
    "...............",
  ],
  hourglass: [
    "..###########..",
    "...#.......#...",
    "...#.......#...",
    "....#.###.#....",
    ".....#.#.#.....",
    "......#.#......",
    ".......#.......",
    "......#.#......",
    ".....#...#.....",
    "....#..#..#....",
    "...#..###..#...",
    "...#.#####.#...",
    "...#########...",
    "..###########..",
    "...............",
  ],
  bolt: [
    "......#######..",
    ".....#######...",
    "....#######....",
    "...#######.....",
    "..##########...",
    "........###....",
    ".......###.....",
    "......###......",
    ".....###.......",
    "....##.........",
    "...##..........",
    "..#............",
    "...............",
    "...............",
    "...............",
  ],
  star: [
    ".......#.......",
    ".......#.......",
    "......###......",
    "..#...###...#..",
    "...##.###.##...",
    "....#######....",
    "...#########...",
    "###############",
    "...#########...",
    "....#######....",
    "...##.###.##...",
    "..#...###...#..",
    "......###......",
    ".......#.......",
    ".......#.......",
  ],
  moon: [
    "....#####......",
    "..####.........",
    "..###..........",
    ".###...........",
    ".###...........",
    "####...........",
    "####...........",
    "####...........",
    "####...........",
    "####...........",
    ".###...........",
    ".###...........",
    "..###..........",
    "..####.........",
    "....#####......",
  ],
  sun: [
    ".......#.......",
    "..#....#....#..",
    "...#.......#...",
    ".....#####.....",
    "....#######....",
    "...#########...",
    "...#########...",
    "##.#########.##",
    "...#########...",
    "...#########...",
    "....#######....",
    ".....#####.....",
    "...#.......#...",
    "..#....#....#..",
    ".......#.......",
  ],
  globe: [
    ".....#####.....",
    "...##..#..##...",
    "..#...#.#...#..",
    ".#...#...#...#.",
    ".#...#...#...#.",
    "###############",
    "#....#...#....#",
    "#....#...#....#",
    "#....#...#....#",
    "###############",
    ".#...#...#...#.",
    ".#...#...#...#.",
    "..#...#.#...#..",
    "...##..#..##...",
    ".....#####.....",
  ],
  eye: [
    "...............",
    "..#.........#..",
    "...#...#...#...",
    ".......#.......",
    ".....#####.....",
    "...##.....##...",
    "..#...###...#..",
    ".#...#####...#.",
    "#....##.##....#",
    ".#...#####...#.",
    "..#...###...#..",
    "...##.....##...",
    ".....#####.....",
    "...............",
    "...............",
  ],
};
