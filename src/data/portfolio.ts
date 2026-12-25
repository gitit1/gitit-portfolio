/**
 * Portfolio registry — the four current public/active projects, art
 * included. Single source of truth for both the rotating hero spotlight
 * (ProjectSpotlight.tsx) and the full Projects index section
 * (components/sections/Projects.tsx). The legacy `src/data/projects.ts`
 * (2019/2020 project write-ups) has been retired — this registry replaced
 * it outright, it doesn't sit alongside it.
 *
 * The plain facts (name/tagline/state/year/links) live in
 * `portfolio-content.ts`, which has no asset imports — see that file's
 * header comment for why. This file only adds one thing on top: real art.
 * Node-safe consumers (data/resume.ts, api/mcp.ts) should import
 * `portfolio-content.ts` directly rather than this file.
 */

// Explicit per-file imports rather than the original `new URL(`...${a}/${b}`,
// import.meta.url)` helper. That helper DID resolve correctly under
// production build (verified: `vite build` emits all four files and the
// generated lookup map keys them right) — the two-dynamic-segment template
// was not actually the landmine it looked like. Switched anyway to the
// more legible, unambiguous form, since it was already suspect enough to
// need a full build+bundle audit once. (Historical note: mfl/hero.jpg used
// to be byte-identical to the legacy Projects section's
// src/styles/assets/projects/mfl/1.JPG, which made Rollup collapse the two
// into one output file under a filename inherited from the other
// reference. Now that the legacy gallery importer (old Projects.tsx) is
// gone — see G4-A2 — nothing references that file anymore, so hero.jpg
// gets its own hash again; verified in a production build.)
import wildhearthArt from '../styles/assets/portfolio/wildhearth/title-vista.png';
// 2026-11-04 (owner: the MFL and Friends World images were wrong). MFL's old
// hero was a 2020 screenshot with other people's fic covers; str-hero.jpg is a
// brand card rendered only from the project's own brand code (rainbow arcs,
// gate marks, gate names). Friends World showed its app icon; d-home.jpg is a
// real screenshot of the live public site, taken 2026-11-04.
import mflArt from '../styles/assets/portfolio/mfl/str-hero.jpg';
import assafFriendsGamesArt from '../styles/assets/portfolio/friends-world/d-home.jpg';
import homebaseArt from '../styles/assets/portfolio/homebase/apps.png';
import { portfolioContent, type ProjectState, type PortfolioProjectContent } from './portfolio-content';
import { findProjectPage } from './project-pages-content';

export type { ProjectState };

export type PortfolioArt = {
  src: string;
  alt: string;
  /**
   * How the art fills its frame. Default is `cover` (scene/screenshot
   * art). Square app icons should crop badly in a wide 16/10 frame, so
   * they opt into `contain` instead — centered at reduced size on a
   * tinted backdrop rather than cropped edge-to-edge.
   */
  fit?: 'cover' | 'contain';
};

export type PortfolioProject = PortfolioProjectContent & {
  art?: PortfolioArt;
};

const art: Partial<Record<string, PortfolioArt>> = {
  wildhearth: {
    src: wildhearthArt,
    alt: "Wildhearth's in-game title screen: a pixel-art farmhouse on a hillside at sunset.",
  },
  mfl: {
    src: mflArt,
    alt: 'Shipping the Rainbow: a pride rainbow over the site name and its three gates, Fanfic Rainbow, OTP Rainbow and Vertical Rainbow.',
  },
  'assaf-friends-games': {
    src: assafFriendsGamesArt,
    alt: 'עולם החברים (Friends World) home screen: the number-friends and the game categories.',
  },
  homebase: {
    src: homebaseArt,
    alt: 'Homebase: tiles for its six apps, budget, tasks, media, investments, recipes and files.',
  },
};

export const portfolio: PortfolioProject[] = portfolioContent.map((project) => ({
  ...project,
  art: art[project.slug],
}));

export type SpotlightTarget =
  | { kind: 'case'; href: string }
  | { kind: 'external'; href: string }
  | { kind: 'none' };

// Project pages (wave 1, 2026-11-04): a project's own page inside this site
// is a plain path (`/wildhearth`), rendered by components/pages/ProjectPage
// from data/project-pages-content.ts. `caseRoute` is only set in the
// registry once that page really exists, so its presence IS the gate — the
// old LIVE_CASE_ROUTES allow-list (from the `#/case/*` hash-route plan that
// never shipped) is gone.
//
// Click target resolution, in order: the project's own page inside this site,
// else its real external link, else no link at all (e.g. Homebase) — never an
// invented destination. A project with BOTH (assaf) links to its own page;
// that page carries the link out to the live site.
// Since 2026-11-05 a `caseRoute` counts only when its page is published
// (PUBLISHED_PAGE_IDS): a card never links to an unapproved draft page.
export function resolveTarget(project: PortfolioProjectContent): SpotlightTarget {
  if (project.caseRoute && findProjectPage(project.caseRoute)) return { kind: 'case', href: project.caseRoute };
  if (project.externalLink) return { kind: 'external', href: project.externalLink };
  return { kind: 'none' };
}
