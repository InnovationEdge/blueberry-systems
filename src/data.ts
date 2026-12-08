/* ─── Portfolio (weighty, premium-positioned) ─── */
export type Project = {
  title: string;
  initials: string;
  category: string;
  year: string;
  desc: string;
  accent: string;
  hero: string;
  metrics: { value: string; label: string }[];
  challenge: string;
  solution: string;
  stack: string[];
  results: string[];
  client?: string;
  featured?: boolean;
  /**
   * Which proj<n> translation set in src/locales belongs to this card. Keyed
   * here, not by array position, so the order can change freely. Omit it for
   * a card with no translations yet: it then shows its English text.
   */
  copySlot?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * Real product screenshot, served from /work. Omit it and the card falls
   * back to the abstract CSS mockup, so a project without a usable capture
   * still renders. `shotKind` picks the device frame drawn around it.
   */
  shot?: string;
  shotKind?: 'phone' | 'browser';
  shotAlt?: string;
  /**
   * Marks shown on the card, served from /work/logos. A single string is the
   * product's own mark; an array renders one tile per entry, left to right,
   * for engagements where the client and the platform both belong on the card.
   * Omitted where we have no rights-cleared asset.
   */
  logo?: string | string[];
  /**
   * schema.org facts for this card's SoftwareApplication entry, which
   * scripts/portfolioJsonLd.ts writes into index.html at build time. Name,
   * description, keywords and images are read from the card itself, so the
   * structured data cannot drift from what the page shows. `illustrative`
   * marks a card whose shot is an illustration and whose logo is the
   * client's: neither is published as this product's own.
   */
  schema: {
    category: string;
    os: string;
    languages: string[];
    url?: string;
    illustrative?: true;
  };
};

/*
 * Every figure below was counted from the project's own repository on
 * 2026-12-08, except Telecom's, which are the July 2026 handover state and say
 * so on the card. "Tests written" counts test declarations in source, not a
 * passing run. Each client line states whether the product is live.
 */
export const PORTFOLIO: Project[] = [
  {
    title: 'Vybe',
    copySlot: 1,
    initials: 'VB',
    category: 'Social · Short-Form Video',
    year: '2026',
    desc: 'A short-form video network built in-house: vertical feed, LIVE video with gifts, direct messaging and a coin wallet. One Expo app for iOS and Android, plus four Next.js web apps, on one API.',
    accent: '#3b82f6',
    hero: 'linear-gradient(135deg, #0a1f3d 0%, #062052 35%, #1e3a8a 100%)',
    metrics: [
      { value: '442', label: 'API endpoints' },
      { value: '134', label: 'App routes' },
      { value: '117', label: 'Database models' },
      { value: '10K', label: 'Tests written' },
    ],
    challenge: 'A short-form video app is judged against the market leader from the first swipe. Vertical feed, live video, messaging, payments and moderation all had to feel instant, and all of them had to run off a single backend that the public web viewer and three web dashboards also read from.',
    solution: 'One NestJS API with 48 modules and four WebSocket gateways: live, messaging, comments and notifications. Media processing, captions, scheduled posts and push run as jobs on 13 BullMQ queues over Redis. LIVE is peer-to-peer WebRTC with a TURN relay. Gifts and tips carry a client request id, so a retry after a lost response is applied once, not twice. The mobile app is Expo Router with 134 routes; the web viewer, ads manager, creator studio and admin console are separate Next.js apps on the same endpoints, and a contract test checks their calls against the routes the controllers declare.',
    stack: ['React Native', 'Expo SDK 54', 'NestJS 11', 'PostgreSQL', 'Prisma', 'Redis + BullMQ', 'Socket.IO'],
    results: [
      'Gifts and tips applied once, even after a retry',
      'LIVE video over WebRTC with gifts, polls and co-hosts',
      'Four languages: English, Georgian, Russian, Spanish',
      'Media, captions and push on 13 BullMQ queues',
    ],
    client: 'Live at vybe.watch · web and Android',
    shot: '/work/vybe.png',
    shotKind: 'phone',
    shotAlt: 'Vybe For You feed, with the LIVE tab, engagement rail and bottom navigation',
    logo: '/work/logos/vybe.png',
    schema: { category: 'SocialNetworkingApplication', os: 'Android, Web', languages: ['en', 'ka', 'ru', 'es'], url: 'https://vybe.watch/' },
  },
  {
    title: 'KnowHow AI',
    copySlot: 2,
    initials: 'KH',
    category: 'Legal Tech · Retrieval AI',
    year: '2026',
    desc: 'A legal assistant that answers from Georgian legislation and Supreme Court case law, then drafts the document. Web plus native iOS and Android.',
    accent: '#8b5cf6',
    hero: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #7c3aed 100%)',
    metrics: [
      { value: '50+', label: 'RAG modules' },
      { value: '216', label: 'Backend routes' },
      { value: '65', label: 'Data models' },
      { value: '8.2K', label: 'Tests written' },
    ],
    challenge: 'A general chatbot will confidently invent a statute that does not exist, which is worse than no answer at all when a lawyer is relying on it. The system had to ground every claim in a real source, in Georgian. Teams then needed drafts reviewed and approved inside the product, without changing anything for people using it alone.',
    solution: 'Custom scrapers for matsne.gov.ge and the Supreme Court feed a pgvector index. Statute questions go through an exact article lookup, then BM25 with Georgian-aware query expansion, blended with Postgres full-text search. Supreme Court digests are split into single decisions and searched by vector similarity, so precedents are cited case by case, with counts rather than an invented win rate. Court claims are drafted from retrieved law, and when retrieval returns articles, any cited article number outside them is dropped. Documents are generated and edited in-app, with comments and sharing by email invitation. Invite-only team workspaces add roles, a Word template library and approval routes with review rounds, tracked edits and an inbox.',
    stack: ['Django', 'React 18', 'PostgreSQL + pgvector', 'Cloud Run', 'Gemini', 'OpenAI', 'Capacitor 8'],
    results: [
      'Statutes by article lookup, BM25 and full-text search',
      'Contract generator and court-form filler',
      'Invite-only team workspaces with approval routes',
      'Court-claim citations checked against retrieved law',
    ],
    client: 'Live at knowhow.ge · web, iOS and Android',
    shot: '/work/knowhow.png',
    shotKind: 'browser',
    shotAlt: 'KnowHow AI landing page, Legal Explained, with Google sign-in',
    logo: '/work/logos/knowhow.svg',
    schema: { category: 'BusinessApplication', os: 'Web, iOS, Android', languages: ['en', 'ka', 'ru'], url: 'https://knowhow.ge/' },
  },
  {
    title: 'Georgian Insurance',
    copySlot: 3,
    initials: 'GI',
    category: 'Insurance · Online Sales',
    year: '2026',
    desc: 'Mandatory travel insurance for visitors to Georgia, sold end to end online. Quote, pay by card, and the policy is registered with the insurer, emailed as a PDF and offered as an Apple or Google Wallet pass.',
    accent: '#10b981',
    hero: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #047857 100%)',
    metrics: [
      { value: '13', label: 'Languages' },
      { value: '33', label: 'API endpoints' },
      { value: '43', label: 'Migrations' },
      { value: '910', label: 'Tests written' },
    ],
    challenge: 'Since 1 January 2026, visitors to Georgia must hold travel insurance with at least 30,000 GEL of emergency medical cover. Selling it online means the payment, the insurer registration and the policy document all have to succeed together, and a customer who was charged but never registered is the one failure the system cannot have.',
    solution: 'Card payment runs through Flitt with callback and return handlers on separate paths, so a lost browser tab never loses a paid order. Each traveller registers with Unison through a job queue with atomic claiming and a five-minute retry cron, and a timeout parks the job for human review rather than registering again. The insurer\'s official PDF is emailed via Resend, with an in-process pdf-lib fallback. A refund or reversal on a paid order marks it refunded and updates its wallet passes. Thirteen locales, three of them right-to-left.',
    stack: ['Next.js 16', 'React 19', 'Supabase', 'next-intl', 'Flitt', 'PassKit + Google Wallet', 'Resend'],
    results: [
      'Flitt card payments, callback and return separated',
      'Unison registration with atomic claiming and retry',
      'Apple and Google Wallet passes that follow refunds',
      'Admin panel with resend, retry and a 13-language CMS',
    ],
    client: 'Live at georgianinsurance.ge · web, 13 languages',
    shot: '/work/insurance.png',
    shotKind: 'browser',
    shotAlt: 'Georgian Insurance quote form with departure and return dates and traveller count',
    logo: '/work/logos/insurance.png',
    schema: {
      category: 'FinanceApplication',
      os: 'Web',
      languages: ['en', 'ru', 'ka', 'de', 'pt', 'tr', 'az', 'uk', 'ar', 'fa', 'he', 'zh', 'hi'],
      url: 'https://www.georgianinsurance.ge/',
    },
  },
  {
    title: 'Eurosimo',
    initials: 'ES',
    category: 'Travel · eSIM Commerce',
    year: '2026',
    desc: 'A travel eSIM store for more than 200 countries: pick a plan, pay in lari, euros or dollars, and install in one tap on iPhone or by QR code. Website, iOS and Android apps and an operator console on one database.',
    accent: '#0ea5e9',
    hero: 'linear-gradient(135deg, #082f49 0%, #0c4a6e 50%, #0284c7 100%)',
    metrics: [
      { value: '97', label: 'API endpoints' },
      { value: '98', label: 'Database tables' },
      { value: '6', label: 'Languages' },
      { value: '17.7K', label: 'Tests written' },
    ],
    challenge: 'A traveller may buy an eSIM minutes before boarding, and an order that takes the money but never delivers the eSIM leaves them abroad with no data. The store had to sell a supplier catalogue that keeps changing, in three currencies and six languages, without charging twice or buying the same eSIM twice when a callback or a supplier reply goes missing.',
    solution: 'One Next.js app serves the storefront and the versioned API behind the Expo app for iOS and Android. A sweep every five minutes settles each order from the payment provider\'s own signed status, never from a redirect or an unverified callback. Every supplier purchase carries a reference saved before the call, so a lost reply is looked up rather than bought again. Money is held in whole minor units, never floats. Customers install in one tap on iPhone, or by QR code or activation code elsewhere, then track data and days left and add data to the same eSIM. Operators use a console with authenticator sign-in, and row-level security is on for every table.',
    stack: ['Next.js 16', 'React 19', 'Expo SDK 57', 'React Native 0.86', 'Supabase', 'Flitt + Apple Pay', 'next-intl'],
    results: [
      'Orders settled from the provider\'s signed status',
      'More than 200 countries plus regional and global plans',
      'Card checkout in GEL, EUR and USD, Apple Pay on web',
      'Operator console, affiliate portal and B2B gift codes',
    ],
    client: 'Live at eurosimo.com · web, iOS and Android',
    shot: '/work/eurosimo.png',
    shotKind: 'phone',
    shotAlt: 'Eurosimo eSIM detail on iPhone for a Türkiye plan, showing data left, days left, plan details and an Add data button',
    logo: '/work/logos/eurosimo.svg',
    schema: { category: 'TravelApplication', os: 'Web, iOS, Android', languages: ['en', 'ka', 'tr', 'ru', 'pl', 'uk'], url: 'https://eurosimo.com/' },
  },
  {
    title: 'Telecom Observability',
    copySlot: 6,
    initials: 'TO',
    category: 'Telecom · Observability',
    year: '2026',
    desc: 'Datadog buildout for a telecom operator: one dashboard covering a mobile app and a website, with SLA burn-rate alerting and a product-analytics pipeline out of GA4.',
    accent: '#ec4899',
    hero: 'linear-gradient(135deg, #500724 0%, #831843 50%, #be185d 100%)',
    metrics: [
      { value: '9', label: 'SLA SLOs' },
      { value: '6', label: 'Synthetic checks' },
      { value: '33', label: 'Monitors' },
      { value: '2', label: 'Platforms tracked' },
    ],
    challenge: 'A server staying up said nothing about whether payments were actually completing: a payment flow can fail while the service behind it still looks healthy. Monthly active users lived only in GA4, where no alert could ever reach them.',
    solution: 'A single dashboard with two lenses, IT operations and digital performance, over two separate platforms: the mobile app and the website. Nine SLOs with fast and slow burn-rate alerts on the platform budget, a composite outage monitor, six synthetics covering uptime, TLS expiry and app-store availability, and per-flow success tiles and failure monitors for payments and billing. A dependency-free Python pipeline pushes GA4 product numbers into Datadog so product KPIs can alert alongside infrastructure. The buildout is scripted against the Datadog API and re-runnable, with keys read from the environment.',
    stack: ['Datadog', 'Python', 'GA4 Data API', 'Synthetics', 'SLOs', 'Service Catalog'],
    results: [
      'Nine SLA SLOs, burn-rate alerts on the platform budget',
      'Composite customer-facing outage monitor',
      'GA4 to Datadog pipeline with no dependencies',
      'Payment and billing flows monitored directly',
    ],
    client: 'Silknet · Datadog buildout, July 2026',
    shot: '/work/telecom.png',
    shotKind: 'browser',
    shotAlt: 'Illustration with sample values: availability SLO, burn rate, payment and billing flow success, synthetic checks, a composite outage strip and monitor status',
    logo: '/work/logos/silknet.png',
    schema: { category: 'DeveloperApplication', os: 'Web', languages: ['en'], illustrative: true },
  },
  {
    title: 'APD Systems',
    initials: 'AP',
    category: 'Energy · Website and CMS',
    year: '2026',
    desc: 'Corporate website and CMS for a Tbilisi electrical engineering company in power distribution, automation and SCADA. Its staff can edit every page, service, product line and project themselves, in Georgian, English and Russian.',
    accent: '#f97316',
    hero: 'linear-gradient(135deg, #431407 0%, #7c2d12 50%, #c2410c 100%)',
    metrics: [
      { value: '3', label: 'Languages' },
      { value: '16', label: 'Page blocks' },
      { value: '94', label: 'Old URLs kept' },
      { value: '52', label: 'Tests written' },
    ],
    challenge: 'The old WordPress site showed Georgian body text under its English and Russian headings and had no service, product or project pages in either language. The replacement had to let the company\'s own staff publish in three languages, keep the old addresses working, and state only facts the company itself had published or supplied.',
    solution: 'Payload CMS runs inside the Next.js app, so the site and its editor deploy as one unit, with Postgres and media storage on Supabase. Editors build pages from 16 blocks, and services and product lines fill the menus and footer automatically. Content fields are stored per language with a Georgian fallback and a review status for drafted translations. Drafts, autosave, version history and live preview are built in, and publishing purges only the affected cache tags, so changes go live without a redeploy. Georgian content was harvested from the old site, and 94 old addresses redirect to their new routes. CMS tables sit in their own Postgres schema, and the public GraphQL endpoint is off.',
    stack: ['Next.js 16', 'Payload CMS 3', 'React 19', 'Supabase', 'next-intl', 'Tailwind 4', 'Playwright'],
    results: [
      'Live on the client\'s domain, CMS on its own subdomain',
      'Georgian, English and Russian, hreflang and sitemap',
      'Drafts, version history and live preview for editors',
      'Published edits go live without a redeploy',
    ],
    client: 'Live at apdsystems.ge · Georgian, English and Russian',
    shot: '/work/apd.png',
    shotKind: 'browser',
    shotAlt: 'APD Systems home page in English, with the services menu, language switcher and the \'We design electrical systems.\' hero',
    schema: { category: 'BusinessApplication', os: 'Web', languages: ['ka', 'en', 'ru'], url: 'https://apdsystems.ge/' },
  },
  {
    title: 'Sky in Ink',
    initials: 'SI',
    category: 'Lifestyle · On-Device Astrology',
    year: '2026',
    desc: 'An astrology app that calculates the birth chart on the phone and reads it against today\'s sky. It works offline and without an account, and it says plainly what missing birth data cannot settle.',
    accent: '#6366f1',
    hero: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%)',
    metrics: [
      { value: '5', label: 'Chart techniques' },
      { value: '237K', label: 'Offline places' },
      { value: '61', label: 'App routes' },
      { value: '4.1K', label: 'Tests written' },
    ],
    challenge: 'A Sun-sign horoscope gives everyone with the same sign the same text, and a chart drawn without a birth time has to guess the rising sign and houses. This app had to compute a real chart, stay useful with no network and no account, and never claim more than the reader\'s birth data can support.',
    solution: 'The natal chart is calculated on the device, using Placidus houses that fall back to Whole Sign above the polar circle, where Placidus is undefined. Personal readings check the precision of the birth data first: there is no rising sign without a birth time, and adding one later redraws the chart. Today takes one focus from the strongest contact between the current sky and the reader\'s chart and writes it from a bundled library of readings, so it needs no network. Birth-city search runs offline against 237,354 GeoNames places shipped with the app. Accounts are optional: sign-in on Supabase syncs a chart and journal across devices, with row-level security on every synced table.',
    stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'Zustand', 'Supabase', 'astronomy-engine', 'Jest'],
    results: [
      'Five chart techniques, natal to solar arc',
      'No rising sign or houses claimed without a birth time',
      'Optional sign-in syncs the chart and journal',
      'Placidus houses, Whole Sign above the polar circle',
    ],
    client: 'Live on Google Play · Android',
    shot: '/work/skyinink.png',
    shotKind: 'phone',
    shotAlt: 'Sky in Ink birth chart screen: a chart wheel with planets, house numbers and aspect lines, a Sun, Moon and Rising summary, and the floating tab bar',
    logo: '/work/logos/skyinink.png',
    schema: {
      category: 'LifestyleApplication',
      os: 'Android',
      languages: ['en'],
      url: 'https://play.google.com/store/apps/details?id=com.astro.gram',
    },
  },
  {
    title: 'Reach',
    initials: 'RC',
    category: 'MarTech · Messaging and Ad Reporting',
    year: '2026',
    desc: 'One place to run SMS, Viber, WhatsApp and email campaigns and report ad spend from Meta, Google and TikTok, with a prepaid wallet and per-campaign cost tracking.',
    accent: '#f59e0b',
    hero: 'linear-gradient(135deg, #451a03 0%, #92400e 50%, #d97706 100%)',
    metrics: [
      { value: '4', label: 'Message channels' },
      { value: '3', label: 'Ad platforms' },
      { value: '68', label: 'API endpoints' },
      { value: '1.7K', label: 'Tests written' },
    ],
    challenge: 'Running SMS, Viber, WhatsApp, email and three ad platforms usually means as many tools and a spend report rebuilt by hand. Putting them in one place means every channel has its own rate limit, its own delivery webhook and its own idea of what a failure is.',
    solution: 'Per-channel rate buckets with retry and opt-out handling, and delivery-status webhooks from Infobip and Meta reconciled into one message ledger. Replies over SMS, WhatsApp and Viber are threaded per contact in a two-way inbox, and Meta, Google and TikTok ad accounts connect over OAuth for spend and performance reporting. A prepaid wallet with Flitt top-up and a transaction ledger means spend is knowable before a campaign runs, not after. Multi-tenant from the first migration: organizations, memberships, invites and role guards.',
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Infobip', 'Meta API', 'Recharts', 'Flitt'],
    results: [
      'SMS, Viber, WhatsApp and email in one dispatcher',
      'Meta, Google and TikTok spend reporting over OAuth',
      'Two-way inbox for SMS, WhatsApp and Viber replies',
      '1,795 tests written, 289 against real Postgres',
    ],
    client: 'Pre-launch · web app in Georgian, English and Russian',
    logo: '/work/logos/reach.svg',
    shot: '/work/reach.png',
    shotKind: 'browser',
    shotAlt: 'Reach console in its public demo workspace with sample data: message delivery chart, sends by channel, failure reasons and the prepaid credit balance',
    schema: { category: 'BusinessApplication', os: 'Web', languages: ['ka', 'en', 'ru'] },
  },
  {
    title: 'Direct',
    initials: 'DR',
    category: 'Messaging · Mobile Chat',
    year: '2026',
    desc: 'A Flutter messenger for iOS and Android with disappearing messages and biometric app lock. Chat messages and attachments are encrypted on the device before upload, and an OpenMLS (RFC 9420) crate in Rust is bridged to Dart.',
    accent: '#06b6d4',
    hero: 'linear-gradient(135deg, #042f3a 0%, #155e75 50%, #0891b2 100%)',
    metrics: [
      { value: '111', label: 'API endpoints' },
      { value: '52', label: 'App screens' },
      { value: '35', label: 'Database models' },
      { value: '1.8K', label: 'Tests written' },
    ],
    challenge: 'Rolling your own cipher is how messengers get broken, and every messenger is measured against the one its users already have. The work was to seal chat content on the device with a vetted cipher, build toward the MLS standard in Rust, and reach that Rust code from a Flutter UI without hand-written FFI on every call.',
    solution: 'Message bodies and chat attachments are sealed on the device with XChaCha20-Poly1305, and each attachment gets its own random key, carried inside the encrypted message. A Rust crate on OpenMLS, an open-source implementation of RFC 9420, is bridged into Dart with flutter_rust_bridge, with prekeys, identity and devices as separate backend modules. The API is NestJS on Fastify with 111 REST routes, real-time messaging runs on Socket.IO with a Redis adapter, and call screens are built on the LiveKit client. Refresh tokens rotate with reuse detection, and last seen, read receipts and who can add you to groups are enforced on the server rather than just stored.',
    stack: ['Flutter 3.35', 'Rust + OpenMLS', 'NestJS 11', 'Fastify', 'PostgreSQL', 'LiveKit', 'Socket.IO + Redis'],
    results: [
      'OpenMLS (RFC 9420) crate in Rust, bridged to Dart',
      'Chat messages and attachments encrypted on device',
      'Disappearing messages, chat lock, biometric app lock',
      '1,825 tests including golden visual regression',
    ],
    client: 'Pre-release · iOS and Android, not yet in stores',
    logo: '/work/logos/direct.png',
    shot: '/work/direct.png',
    shotKind: 'phone',
    shotAlt: 'Direct chat list on mobile, with a pinned conversation, unread badges and a status ring',
    schema: { category: 'CommunicationApplication', os: 'iOS, Android', languages: ['en'] },
  },
];

/* ─── Industries we serve (sector badges for hero/footer strip) ─── */
// One entry per PORTFOLIO project, in the same order, so the accent colour
// and the name under each sector match the case study the card links to.
export const INDUSTRIES = [
  { name: 'Social', accent: '#3b82f6', codename: 'Vybe' },
  { name: 'Legal Tech', accent: '#8b5cf6', codename: 'KnowHow AI' },
  { name: 'Insurance', accent: '#10b981', codename: 'Georgian Insurance' },
  { name: 'Travel', accent: '#0ea5e9', codename: 'Eurosimo' },
  { name: 'Telecom', accent: '#ec4899', codename: 'Observability' },
  { name: 'Energy', accent: '#f97316', codename: 'APD Systems' },
  { name: 'Lifestyle', accent: '#6366f1', codename: 'Sky in Ink' },
  { name: 'MarTech', accent: '#f59e0b', codename: 'Reach' },
  { name: 'Messaging', accent: '#06b6d4', codename: 'Direct' },
] as const;

/* ─── Testimonials ─── */
export const AVATAR_COLORS = [
  'from-blue-500 to-cyan-400',
  'from-violet-500 to-pink-400',
  'from-emerald-500 to-teal-400',
  'from-amber-500 to-orange-400',
];

export const TESTIMONIALS = [
  {
    quote: 'They shipped our entire fintech rail in 14 weeks. We were the first cohort on the new platform and we have not had a single production incident since launch. The closest thing I have to in-house senior engineers.',
    name: 'M. Chen',
    role: 'CTO at a Series B fintech',
    company: 'Under NDA',
    metric: '14-week launch',
  },
  {
    quote: 'Working with Blueberry felt like hiring a senior product team. They pushed back where it mattered, simplified scope where they could, and the MVP just worked on day one.',
    name: 'S. Bergman',
    role: 'Founder, commerce SaaS',
    company: 'YC alum',
    metric: '6-week MVP',
  },
  {
    quote: 'They redesigned our entire patient portal and rolled it out across 18 clinics in three months. Patient satisfaction jumped from 3.2 to 4.8 stars. The ROI conversation was over before it started.',
    name: 'Dr. J. Park',
    role: 'Director of Digital, healthcare network',
    company: 'EU · 18 clinics',
    metric: '4.8★ CSAT',
  },
  {
    quote: 'Professional, fast, zero theatrics. They understand startup constraints and ship enterprise quality within budgets that other agencies wouldn\'t even take meetings on.',
    name: 'A. Kowalski',
    role: 'CEO, regional 3PL',
    company: 'Logistics',
    metric: '30% fuel saved',
  },
];

/* ─── Tech stack with category grouping ─── */
export const TECH_GROUPS = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Next.js', color: '#ffffff' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Tailwind', color: '#06b6d4' },
      { name: 'Vue', color: '#4FC08D' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', color: '#339933' },
      { name: 'NestJS', color: '#E0234E' },
      { name: 'Python', color: '#3776AB' },
      { name: 'Go', color: '#00ADD8' },
      { name: 'Rust', color: '#dea584' },
    ],
  },
  {
    label: 'Data',
    items: [
      { name: 'PostgreSQL', color: '#4169E1' },
      { name: 'Redis', color: '#DC382D' },
      { name: 'Supabase', color: '#3ECF8E' },
      { name: 'Prisma', color: '#5A67D8' },
      { name: 'ClickHouse', color: '#FFCC01' },
    ],
  },
  {
    label: 'Mobile',
    items: [
      { name: 'React Native', color: '#61DAFB' },
      { name: 'Expo', color: '#ffffff' },
      { name: 'Swift', color: '#F05138' },
      { name: 'Kotlin', color: '#7F52FF' },
      { name: 'Flutter', color: '#02569B' },
    ],
  },
  {
    label: 'Cloud',
    items: [
      { name: 'AWS', color: '#FF9900' },
      { name: 'Vercel', color: '#ffffff' },
      { name: 'GCP', color: '#4285F4' },
      { name: 'Docker', color: '#2496ED' },
      { name: 'Kubernetes', color: '#326CE5' },
    ],
  },
  {
    label: 'AI / ML',
    items: [
      { name: 'OpenAI', color: '#10A37F' },
      { name: 'Gemini', color: '#4285F4' },
      { name: 'LangChain', color: '#1c3c3c' },
      { name: 'pgvector', color: '#4169E1' },
      { name: 'Modal', color: '#7c3aed' },
    ],
  },
];

/* ─── Languages ─── */
export const LANGUAGES = ['EN', 'ქარ', 'RU', 'DE', 'ES', 'FR', 'IT', 'PL', 'TR', 'UK'] as const;

/* ─── Awards ribbon ─── */
/**
 * Hero proof strip: engineering numbers instead of award claims.
 *
 * The ribbon this replaces named Awwwards, CSS Design Awards, Vercel and
 * Clutch, none of which the studio holds. For a technical buyer a checkable
 * false claim in the first viewport poisons everything after it.
 *
 * Entries are INDICES into PORTFOLIO, not copies, so the value shown in the
 * hero is character-identical to the one on that project's card and cannot
 * drift from it. Nothing here introduces a number the page does not already
 * display.
 */
export const PROOFS: { project: number; metric: number }[] = [
  { project: 0, metric: 0 }, // Vybe · 442 API endpoints
  { project: 3, metric: 3 }, // Eurosimo · 17.7K tests written
  { project: 1, metric: 0 }, // KnowHow AI · 50+ RAG modules
  { project: 2, metric: 0 }, // Georgian Insurance · 13 languages
];
