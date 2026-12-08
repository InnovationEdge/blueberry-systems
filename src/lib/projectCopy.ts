import type { Project } from '../data';
import type { T } from '../i18n';

export type ProjectCopy = Pick<Project, 'category' | 'desc' | 'challenge' | 'solution'>;

/**
 * The card text for a project in the current language. Translations are
 * looked up by the project's copySlot, never by its position in PORTFOLIO,
 * so reordering or adding cards cannot hand one project another's text.
 * Any field a locale lacks falls back to the English in PORTFOLIO.
 */
export function projectCopy(t: T, p: Project): ProjectCopy {
  const slot = p.copySlot;
  if (!slot) return { category: p.category, desc: p.desc, challenge: p.challenge, solution: p.solution };
  return {
    category: t[`proj${slot}Category` as const] ?? p.category,
    desc: t[`proj${slot}Desc` as const] ?? p.desc,
    challenge: t[`proj${slot}Challenge` as const] ?? p.challenge,
    solution: t[`proj${slot}Solution` as const] ?? p.solution,
  };
}
