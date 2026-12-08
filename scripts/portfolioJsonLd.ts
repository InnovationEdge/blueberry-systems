import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { PORTFOLIO, type Project } from '../src/data.ts';

/*
 * Writes the portfolio's structured data (an ItemList plus one
 * SoftwareApplication per card) into index.html at build time, from the same
 * PORTFOLIO array the page renders.
 *
 * It was hand-written before, and by the time the cards were rewritten it
 * still said "Six production systems", described Direct's encryption core as
 * MLS, listed Reach as running paid ads, and offered every project InStock at
 * price 0, including two that are in no store. Generated, it can only say
 * what the cards say.
 */

const SITE = 'https://blueberrysystems.codes';
const MARKER = '<!-- portfolio-jsonld -->';

const idOf = (p: Project) => `${SITE}/#project-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

/** Width and height from a PNG's IHDR chunk, which always sits at byte 16. */
function pngSize(file: string) {
  const buf = readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function application(p: Project, publicDir: string) {
  const { schema } = p;
  // An illustrative card shows a mock-up and the client's mark, neither of
  // which is this product's own screenshot or logo.
  const media = !schema.illustrative;
  return {
    '@type': 'SoftwareApplication',
    '@id': idOf(p),
    name: p.title,
    description: p.desc,
    applicationCategory: schema.category,
    operatingSystem: schema.os,
    inLanguage: schema.languages,
    creator: { '@id': `${SITE}/#organization` },
    author: { '@id': `${SITE}/#organization` },
    isPartOf: { '@id': `${SITE}/#website` },
    keywords: p.stack.join(', '),
    ...(schema.url && { url: schema.url }),
    ...(media &&
      p.shot && {
        screenshot: {
          '@type': 'ImageObject',
          url: SITE + p.shot,
          ...pngSize(path.join(publicDir, p.shot)),
        },
      }),
    ...(media && typeof p.logo === 'string' && { image: SITE + p.logo }),
  };
}

export function portfolioJsonLd(): Plugin {
  let publicDir = '';
  return {
    name: 'portfolio-jsonld',
    configResolved(config) {
      publicDir = config.publicDir;
    },
    transformIndexHtml(html) {
      if (!html.includes(MARKER)) throw new Error(`index.html has lost the ${MARKER} marker`);
      const graph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ItemList',
            '@id': `${SITE}/#portfolio`,
            name: 'Blueberry Systems Recent Projects',
            description: `${PORTFOLIO.length} systems designed and built by Blueberry Systems.`,
            numberOfItems: PORTFOLIO.length,
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            itemListElement: PORTFOLIO.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.title,
              item: { '@id': idOf(p) },
            })),
          },
          ...PORTFOLIO.map((p) => application(p, publicDir)),
        ],
      };
      // "<" escaped so no description can ever close the script element.
      const json = JSON.stringify(graph, null, 2).replace(/</g, '\\u003c');
      return html.replace(MARKER, `<script type="application/ld+json">\n${json}\n    </script>`);
    },
  };
}
