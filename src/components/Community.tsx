import { Reveal, SectionEyebrow } from './primitives';
import type { getT } from '../i18n';

export function Blog({ t }: { t: ReturnType<typeof getT> }) {
  const posts = [
    { title: t.blog1, tag: t.blogTagEng, read: '5', date: 'Mar 2026' },
    { title: t.blog2, tag: t.blogTagBiz, read: '7', date: 'Feb 2026' },
    { title: t.blog3, tag: t.blogTagFront, read: '4', date: 'Jan 2026' },
  ];

  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[2000px] mx-auto px-6 md:px-16 xl:px-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <SectionEyebrow num="07" label={t.insights} />
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-0.035em]">{t.blogTitle}</h2>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="relative h-full flex flex-col border border-zinc-200 dark:border-white/[0.06] rounded-3xl p-8 bg-zinc-50/60 dark:bg-white/[0.01] overflow-hidden">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-300 mb-5">
                  {post.tag}
                </span>
                <h3 className="text-xl font-bold mb-4 tracking-tight flex-1">
                  {post.title}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400 pt-4 border-t border-zinc-200 dark:border-white/[0.06] font-mono">
                  <span>{post.date}</span>
                  <span>
                    {post.read} {t.minRead}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const BB_COMPANY_LINKEDIN = 'https://www.linkedin.com/company/blueberry-systems/';

export function Team({ t }: { t: ReturnType<typeof getT> }) {
  const members = [
    {
      name: 'Irakli Kerdikoshvili',
      role: t.roleCEO,
      img: '/team/founder.jpg',
      founder: true,
      linkedin: 'https://www.linkedin.com/in/iraklikerdikoshvili/',
    },
    {
      name: 'Tinatin Shakeladze',
      role: t.roleCMO,
      img: '/team/tinatin.jpg',
      linkedin: BB_COMPANY_LINKEDIN,
    },
    {
      name: 'Luka Giorgadze',
      role: t.roleCFO,
      img: '/team/luka.jpg',
      linkedin: BB_COMPANY_LINKEDIN,
    },
    {
      name: 'Datuna Bakradze',
      role: t.roleCOO,
      img: '/team/datuna.jpg',
      linkedin: BB_COMPANY_LINKEDIN,
    },
    {
      name: 'Giorgi Menteshashvili',
      role: t.roleHeadEng,
      img: '/team/giorgi.jpg',
      linkedin: BB_COMPANY_LINKEDIN,
    },
    {
      name: 'Irakli Lomidze',
      role: t.roleCLO,
      img: '/team/irakli-l.jpg',
      linkedin: BB_COMPANY_LINKEDIN,
    },
  ];

  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[2000px] mx-auto px-6 md:px-16 xl:px-24">
        <Reveal>
          <div className="grid md:grid-cols-2 gap-10 items-end mb-14">
            <div>
              <SectionEyebrow num="08" label={t.ourTeam} />
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-[-0.035em]">{t.teamTitle}</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg max-w-xl">{t.teamDesc}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {members.map((m, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${m.name} on LinkedIn`}
                className="group block text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl"
              >
                <div className={`relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-4 border transition-all duration-300 bg-zinc-50 dark:bg-zinc-900 ${
                  m.founder
                    ? 'border-blue-500/40 shadow-lg shadow-blue-500/20 group-hover:border-blue-400/60'
                    : 'border-zinc-200 dark:border-white/[0.06] group-hover:border-blue-500/30'
                }`}>
                  <picture>
                    <source type="image/webp" srcSet={m.img.replace('.jpg', '.webp')} />
                    <img
                      src={m.img}
                      alt={`${m.name}, ${m.role}`}
                      loading="lazy"
                      decoding="async"
                      width="300"
                      height="400"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </picture>
                  {m.founder && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-blue-500/90 backdrop-blur-sm text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                      {t.founderBadge}
                    </div>
                  )}
                  {/* LinkedIn hover hint */}
                  <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#0a66c2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                    <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                    </svg>
                  </div>
                </div>
                <div className="min-h-[3.25rem] flex flex-col items-center justify-start">
                  <h3 className="font-semibold text-sm tracking-tight mb-1 line-clamp-1 w-full px-1 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                    {m.name}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1 w-full px-1">
                    {m.role}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partners({ t }: { t: ReturnType<typeof getT> }) {
  // Real partner ecosystem (wordmarks rendered as type — no fake logos)
  // What each vendor is USED for, not partner-program claims: the old tier
  // strings ("Cloud Partner", "Verified Org") named statuses in third-party
  // programs the studio does not hold, the same fault as the awards ribbon.
  const partners = [
    { name: 'AWS', tier: 'Cloud infra' },
    { name: 'Vercel', tier: 'Deploys' },
    { name: 'Supabase', tier: 'Data' },
    { name: 'Stripe', tier: 'Payments' },
    { name: 'OpenAI', tier: 'LLM APIs' },
    { name: 'Google Cloud', tier: 'Cloud Run' },
    { name: 'Cloudflare', tier: 'Edge' },
    { name: 'GitHub', tier: 'CI/CD' },
    { name: 'Linear', tier: 'Planning' },
    { name: 'Figma', tier: 'Design' },
    { name: 'Sentry', tier: 'Monitoring' },
    { name: 'Datadog', tier: 'Observability' },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-[2000px] mx-auto px-6 md:px-16 xl:px-24 mb-10">
        <Reveal>
          <p className="text-center text-zinc-600 dark:text-zinc-400 text-[11px] uppercase tracking-[0.32em] font-medium mb-3">
            {t.partners}
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-center max-w-3xl mx-auto">
            {t.partnersTitle}
          </h2>
        </Reveal>
      </div>

      {/* Static wrap, third auto-scroller removed: a strip people try to READ
          kept moving away from them, and the hover borders promised a click
          that goes nowhere. */}
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 lg:grid lg:grid-cols-3 xl:grid-cols-4 max-w-[1200px] mx-auto px-6">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex flex-col items-center justify-center gap-1 px-4 py-3 sm:inline-flex sm:flex-row sm:gap-3 sm:px-6 rounded-2xl border border-zinc-200 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.015] whitespace-nowrap"
            >
              <span className="text-[15px] md:text-base font-bold tracking-tight text-black dark:text-white">
                {p.name}
              </span>
              <span className="hidden sm:block w-px h-4 bg-black/[0.12] dark:bg-white/[0.12]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400 font-mono">
                {p.tier}
              </span>
            </div>
          ))}
      </div>
    </section>
  );
}
