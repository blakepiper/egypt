// Emits one real HTML entry point per route so a direct reload works on GitHub
// Pages, which has no rewrite rules. Every generated file is the built shell
// with a route-specific title and description; the client router reads the path
// and renders the matching view.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tripDates, tripDays, tripDescription, tripDetails, tripTitle } from '../../src/features/trip/itinerary.js';
import { cairoDays, packingGroups } from '../../src/features/trip/plans.js';
import { faqIntro, faqTopics, flightImages, importantLinks } from '../../src/features/trip/faq.js';
import type { ContentManifest, Journey, ObjectStudy } from '../../src/types/content.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const DIST = join(ROOT, 'dist');
const GENERATED = join(ROOT, 'src/generated');

interface RouteEntry { path: string; title: string; description: string; documentTitle?: string; fallback?: string; redirect?: string }

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function readJson<T>(name: string): T {
  return JSON.parse(readFileSync(join(GENERATED, name), 'utf8')) as T;
}

function relativeUrl(fromPath: string, targetPath: string): string {
  const target = targetPath.match(/^([^?#]*)(.*)$/);
  const pathname = target?.[1] ?? targetPath;
  const suffix = target?.[2] ?? '';
  const depth = fromPath.replace(/^\/|\/$/g, '').split('/').filter(Boolean).length;
  return `${'../'.repeat(depth)}${pathname.replace(/^\//, '')}${suffix}`;
}

function journeyFallback(journey: Journey, manifest: ContentManifest): string {
  const pageBySlug = new Map(manifest.pages.map((page) => [page.slug, page]));
  const sourceLinks = (ids: string[]) => ids.map((id) => `<a href="${relativeUrl(`/journeys/${journey.id}/`, `/archive/sources/?catalog=${id.startsWith('R') ? 'research' : 'archive'}#${id.toLowerCase()}`)}">${escapeHtml(id)}</a>`).join(', ');
  const pageLinks = (slugs: string[]) => slugs.map((slug) => {
    const page = pageBySlug.get(slug);
    return page ? `<li><a href="${relativeUrl(`/journeys/${journey.id}/`, page.route)}">${escapeHtml(page.title)}</a></li>` : '';
  }).join('');
  const stages = journey.scenes.map((scene, index) => {
    const detail = scene.detail?.length
      ? `<ul>${scene.detail.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`
      : '';
    const sources = scene.sourceIds.length ? `<p><strong>Sources:</strong> ${sourceLinks(scene.sourceIds)}</p>` : '';
    const reading = scene.sourcePages?.length
      ? `<p><strong>Read alongside this stage:</strong></p><ul>${pageLinks(scene.sourcePages)}</ul>`
      : '';
    const reflection = scene.reflection ? `<p><strong>Pause and reflect:</strong> ${escapeHtml(scene.reflection)}</p>` : '';
    return `<li><h3>${escapeHtml(scene.title)}</h3><p class="muted">${escapeHtml(scene.kicker)} · Stage ${index + 1} · Day ${scene.day ?? index + 1}${scene.place ? ` · ${escapeHtml(scene.place)}` : ''}</p><p>${escapeHtml(scene.body)}</p>${detail}${sources}${reading}${reflection}</li>`;
  }).join('');
  return `<article class="no-script-fallback" aria-labelledby="no-script-journey-title"><p class="kicker">Text-only route</p><h1 id="no-script-journey-title">${escapeHtml(journey.title)}</h1><p>${escapeHtml(journey.question)}</p><p class="muted">${escapeHtml(journey.place)} · ${escapeHtml(journey.period)}</p>${journey.includedScope ? `<h2>Included route</h2><p>${escapeHtml(journey.includedScope)}</p>` : ''}${journey.optionalExtensions ? `<h2>Separate optional extensions</h2><p>${escapeHtml(journey.optionalExtensions)}</p>` : ''}<h2>The whole journey as text</h2><p>${escapeHtml(journey.accessibleSummary)}</p><ol>${stages}</ol><p><a href="${relativeUrl(`/journeys/${journey.id}/`, '/journeys/')}">See all journeys</a></p></article>`;
}

function itineraryFallback(): string {
  const days = tripDays.map((day) => {
    const stops = day.stops.map((stop) => `<li>${escapeHtml(stop)}</li>`).join('');
    return `<section id="day-${day.date}" class="trip-day"><h2><time datetime="${day.date}">${escapeHtml(day.label)}</time> · ${escapeHtml(day.title)}</h2>${day.birthday ? '<p><strong>Sydney’s 30th birthday</strong></p>' : ''}<ul>${stops}</ul>${day.note ? `<p>${escapeHtml(day.note)}</p>` : ''}</section>`;
  }).join('');
  const details = tripDetails.map((group) => `<h3>${escapeHtml(group.title)}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`).join('');
  return `<main id="main-content" class="page trip"><h1>Cruise Itinerary</h1><p>${escapeHtml(tripTitle)} · ${escapeHtml(tripDates)}</p><p>${escapeHtml(tripDescription)}</p>${days}<section id="trip-details"><h2>Trip details</h2>${details}</section></main>`;
}

function listFallback(title: string, groups: typeof cairoDays): string {
  const sections = groups.map(group => {
    const items = group.items.map(item => `<li>${escapeHtml(item)}</li>`).join('');
    return `<section><h2>${escapeHtml(group.title)}</h2><ul>${items}</ul></section>`;
  }).join('');
  return `<main class="page trip"><h1>${title}</h1>${sections}</main>`;
}

function faqFallback(): string {
  const resources = importantLinks.map(link => `<li><a href="${escapeHtml(link.path)}">${escapeHtml(link.label)}</a></li>`).join('');
  const topics = faqTopics.map((topic) => {
    const answers = topic.answers.map((answer) => {
      const paragraphs = answer.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
      const links = answer.links?.map((link) => {
        const url = link.path.startsWith('/') ? relativeUrl('/faq/', link.path) : link.path;
        return `<li><a href="${escapeHtml(url)}">${escapeHtml(link.label)}</a></li>`;
      }).join('');
      const images = answer.screenshots ? flightImages.map(image =>
        `<p><a href="${relativeUrl('/faq/', image.path)}">${escapeHtml(image.caption)} · original screenshot</a></p>`).join('') : '';
      return `<h3>${escapeHtml(answer.question)}</h3>${paragraphs}${images}${links ? `<ul>${links}</ul>` : ''}`;
    }).join('');
    return `<section id="${escapeHtml(topic.id)}"><h2>${escapeHtml(topic.title)}</h2>${answers}</section>`;
  }).join('');
  return `<main id="main-content" class="page trip"><h1>FAQ &amp; Important Links</h1><p>${escapeHtml(faqIntro)}</p><ul>${resources}</ul>${topics}</main>`;
}

export function collectRoutes(): RouteEntry[] {
  const manifest = readJson<ContentManifest>('content-manifest.json');
  const journeys = readJson<Journey[]>('journeys.json');
  const objects = readJson<ObjectStudy[]>('objects.json');

  const routes: RouteEntry[] = [
    { path: '/', title: tripTitle, documentTitle: tripTitle, description: `Group trip · ${tripDates}. ${tripDescription}` },
    { path: '/itinerary/', title: 'Cruise Itinerary', documentTitle: `Cruise Itinerary — ${tripTitle}`, description: `The day-by-day plan for ${tripDates}.`, fallback: itineraryFallback() },
    { path: '/cairo/', title: 'Cairo Itinerary', documentTitle: `Cairo Itinerary — ${tripTitle}`, description: 'Cairo and Giza before and after the cruise.', fallback: listFallback('Cairo Itinerary', cairoDays) },
    { path: '/packing/', title: 'Packing List', documentTitle: `Packing List — ${tripTitle}`, description: 'What to bring for Cairo and the Nile cruise.', fallback: listFallback('Packing List', packingGroups) },
    { path: '/faq/', title: 'FAQ & Important Links', documentTitle: `FAQ & Important Links — ${tripTitle}`, description: faqIntro, fallback: faqFallback() },
    { path: '/trip-details/', title: 'Trip details', documentTitle: `Trip details — ${tripTitle}`, description: 'Transfers, cruise inclusions, and what to know before boarding.', redirect: '/itinerary/#trip-details' },
    { path: '/learn/', title: 'The Living Archive', documentTitle: 'The Living Archive', description: 'A sourced guide to ancient Egyptian religion, with evidence and uncertainty kept visible.' },
    { path: '/wiki/', title: 'Encyclopedia', description: `All ${manifest.counts.pages} articles in the archive, grouped by hub.` },
    { path: '/atlas/', title: 'Atlas', description: 'Sacred geography along the Nile: cult centres, the Red Land, and the west.' },
    { path: '/chronology/', title: 'Chronology', description: 'Periods, overlapping funerary corpora, institutions, and what survives from each stretch of time.' },
    { path: '/graph/', title: 'Knowledge graph', description: `${manifest.counts.nodes} nodes and ${manifest.counts.edges} relationships across articles, entities, places, periods, and sources.` },
    { path: '/journeys/', title: 'Journeys', description: 'Guided sequences that state their period, place, evidence, and limits.' },
    { path: '/objects/', title: 'Objects and texts', description: 'Close reading of images and manuscripts, and the visual decoder.' },
    { path: '/objects/decoder/', title: 'Visual decoder', description: 'Signs, crowns, priestly cues, and funerary scene cues, with identification confidence visible.' },
    { path: '/objects/alphabet/', title: 'Alphabet lineage', description: 'A table-derived comparison of Egyptian source signs, early alphabetic forms, Phoenician, Greek, and Latin.' },
    { path: '/explore/', title: 'Explore', description: 'Browse ancient Egyptian religion by subject and source.' },
    { path: '/archive/', title: 'Archive', description: 'Sources, audits, research notes, and the maintenance record.' },
    { path: '/archive/sources/', title: 'Source catalog', description: `${manifest.counts.sources} intellectual-source groups with stable C and R IDs, access notes, and limitations.` },
    { path: '/field-guide/', title: 'Field guide', description: 'What to notice at sites and museums.' },
    { path: '/search/', title: 'Search', description: 'Search titles, headings, body text, tags, periods, places, and source IDs.' },
    { path: '/browse/', title: 'Browse', description: 'Alphabetical, hub, type, origin, deity, place, period, source, and media indexes.' },
    { path: '/specimen/', title: 'Design system specimen', description: 'The original interactive design-system reference, kept for comparison.' },
    { path: '/about/', title: 'About and privacy', description: 'What this archive is, how evidence is labelled, and what stays in your browser.' },
  ];

  for (const page of manifest.pages) {
    routes.push({
      path: page.route,
      title: page.title,
      description: page.summary || `An article in the archive: ${page.title}.`,
    });
  }
  for (const journey of journeys) {
    routes.push({ path: `/journeys/${journey.id}/`, title: journey.title, description: journey.question, fallback: journeyFallback(journey, manifest) });
  }
  for (const view of [
    { id: 'personhood', title: 'Personhood constellation', description: 'Body, heart, name, shadow, ka, ba, and akh, with what each aspect was for.' },
    { id: 'creation', title: 'Creation traditions side by side', description: 'Compare local Egyptian cosmogonies without forcing one of them to win.' },
    { id: 'funerary-corpora', title: 'Funerary corpus river', description: 'Four overlapping funerary corpora on one time axis.' },
  ]) {
    routes.push({ path: `/views/${view.id}/`, title: view.title, description: view.description });
  }
  for (const object of objects) {
    routes.push({ path: `/objects/${object.id}/`, title: object.title, description: object.subtitle });
  }
  return routes;
}

function render(shell: string, entry: RouteEntry): string {
  const title = entry.documentTitle ?? `${entry.title} — The Living Archive`;
  if (entry.redirect) {
    const target = escapeHtml(relativeUrl(entry.path, entry.redirect));
    return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${escapeHtml(title)}</title><meta http-equiv="refresh" content="0; url=${target}"><p><a href="${target}">Open the itinerary’s trip details</a></p></html>`;
  }
  const withFallback = entry.fallback
    ? shell.replace('<div id="root"></div>', `<div id="root"><noscript>${entry.fallback}</noscript></div>`)
    : shell;
  return withFallback
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escapeHtml(entry.description)}$2`);
}

export function buildRoutes(): number {
  const shellPath = join(DIST, 'index.html');
  if (!existsSync(shellPath)) {
    throw new Error('dist/index.html is missing. Run the Vite build before generating routes.');
  }
  const shell = readFileSync(shellPath, 'utf8');
  const routes = collectRoutes();

  const manifestPath = join(GENERATED, 'content-manifest.json');
  const manifest = readJson<ContentManifest>('content-manifest.json');
  writeFileSync(manifestPath, `${JSON.stringify({ ...manifest, counts: { ...manifest.counts, routes: routes.length } }, null, 2)}\n`);

  for (const entry of routes) {
    const html = render(shell, entry);
    if (entry.path === '/') {
      writeFileSync(shellPath, html);
      continue;
    }
    const directory = join(DIST, entry.path.replace(/^\/|\/$/g, ''));
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), html);
  }

  // GitHub Pages serves 404.html for anything it cannot find. The application's
  // own not-found view then offers search and nearby matches.
  writeFileSync(join(DIST, '404.html'), render(shell, {
    path: '/404/',
    title: 'Page not found',
    description: 'That address is not in the archive. Search, or start from the encyclopedia index.',
  }));

  // Jekyll would otherwise skip files and directories beginning with an underscore.
  writeFileSync(join(DIST, '.nojekyll'), '');

  return routes.length;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const count = buildRoutes();
  console.log(`Wrote ${count} static route entry points, 404.html, and .nojekyll.`);
}
