import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionEyebrow } from './primitives';
import { BorderBeam } from './ui/border-beam';
import { useHoverCapable } from '../hooks';
import { WorkShot, LogoTile } from './WorkShot';
import { PORTFOLIO } from '../data';
import type { getT } from '../i18n';

/* ─── Abstract product mockup (CSS-only, no images) ─── */
function ProductMockup({ accent, gradient }: { accent: string; gradient: string }) {
  return (
    <div
      className="relative w-full h-full overflow-hidden rounded-t-3xl"
      style={{ background: gradient }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at top right, black, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top right, black, transparent 70%)',
        }}
        aria-hidden
      />

      {/* Mock window chrome */}
      <div className="absolute top-3 left-3 right-3 flex items-center gap-1.5">
        <span className="mockup-dot" style={{ background: '#fff', opacity: 0.4 }} />
        <span className="mockup-dot" style={{ background: '#fff', opacity: 0.25 }} />
        <span className="mockup-dot" style={{ background: '#fff', opacity: 0.18 }} />
        <span className="flex-1 mockup-bar h-1.5 ml-2 max-w-[60%]" />
      </div>

      {/* Mock content rows */}
      <div className="absolute inset-x-5 top-10 space-y-2">
        <div className="mockup-bar h-2" style={{ width: '70%' }} />
        <div className="mockup-bar h-2" style={{ width: '40%' }} />
      </div>

      {/* Mock chart */}
      <svg
        className="absolute bottom-3 left-3 right-3 h-16 w-[calc(100%-1.5rem)]"
        viewBox="0 0 100 30"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id={`grad-${accent.replace('#', '')}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,22 L10,18 L20,20 L30,12 L40,15 L50,9 L60,11 L70,6 L80,8 L90,3 L100,5 L100,30 L0,30 Z"
          fill={`url(#grad-${accent.replace('#', '')})`}
        />
        <path
          d="M0,22 L10,18 L20,20 L30,12 L40,15 L50,9 L60,11 L70,6 L80,8 L90,3 L100,5"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="0.6"
          fill="none"
        />
      </svg>

      {/* Floating metric badge */}
      <div
        className="absolute top-12 right-5 px-3 py-1.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-mono text-white"
      >
        ↑ Live
      </div>
    </div>
  );
}

export function Portfolio({ t, onOpen }: { t: ReturnType<typeof getT>; onOpen: (i: number) => void }) {
  const hoverCapable = useHoverCapable();
  return (
    <section id="portfolio" className="py-24 md:py-36 bg-white dark:bg-black">
      <div className="max-w-[2000px] mx-auto px-6 md:px-16 xl:px-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow num="04" label={t.selectedWork} />
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.035em] max-w-3xl">
                {t.portfolioTitle}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mt-4 max-w-md text-base">
                {t.portfolioSubtitle}
              </p>
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors items-center gap-2 self-end"
            >
              {t.bookCall} <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Equal grid (no featured pedestal) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO.map((p, idx) => {
            const localizedCategory = [t.proj1Category, t.proj2Category, t.proj3Category, t.proj4Category, t.proj5Category, t.proj6Category][idx] ?? p.category;
            const localizedDesc = [t.proj1Desc, t.proj2Desc, t.proj3Desc, t.proj4Desc, t.proj5Desc, t.proj6Desc][idx] ?? p.desc;
            return (
              <Reveal key={p.title} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => onOpen(idx)}
                  className="group relative w-full text-left lift rounded-3xl border border-zinc-200 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.015] hover:border-zinc-400 dark:hover:border-white/[0.14] overflow-hidden h-full flex flex-col"
                >
                  {/* Only on devices that can hover: the beam is revealed by
                      group-hover, so on touch it was six permanently invisible
                      motion loops. */}
                  {hoverCapable && (
                    <BorderBeam
                      size={70}
                      duration={6}
                      delay={idx * 0.5}
                      colorFrom={p.accent}
                      colorTo="rgba(255,255,255,0)"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  )}
                  {/* Real screenshot where we have one; the abstract mockup
                      is the fallback so a project without a usable capture
                      still gets a card that looks finished. */}
                  <div className="relative aspect-[16/10]">
                    {p.shot ? (
                      <WorkShot
                        shot={p.shot}
                        shotKind={p.shotKind}
                        shotAlt={p.shotAlt ?? p.title}
                        hero={p.hero}
                      />
                    ) : (
                      <ProductMockup accent={p.accent} gradient={p.hero} />
                    )}
                    {/* Sits over either variant: a project can have a mark
                        without having a usable screenshot yet. */}
                    {p.logo && <LogoTile logo={p.logo} title={p.title} />}
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.22em]"
                        style={{ color: p.accent }}
                      >
                        {localizedCategory}
                      </span>
                      <span className="text-[10px] text-zinc-600 dark:text-zinc-400 font-mono">{p.year}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 tracking-tight">{p.title}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5 flex-1">{localizedDesc}</p>
                    <div className="flex items-center justify-between text-[12px] text-zinc-600 dark:text-zinc-400 pt-4 border-t border-zinc-200 dark:border-white/[0.06] group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                      <span>{t.viewProject}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
