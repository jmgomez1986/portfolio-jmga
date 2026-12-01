/**
 * Shape of every translated string in the site.
 * Adding a new locale = create `en.ts` with the same shape; no component changes.
 */
export interface HowIWorkItem {
  /** One or two words emphasized in italic serif. */
  keyword: string;
  /** Rest of the sentence. */
  rest: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  /** Frontend-side technologies; at least one. */
  frontendTags: string[];
  /** Backend-side technologies; may be empty for a frontend-only project. */
  backendTags: string[];
  repoFrontendUrl: string;
  repoBackendUrl: string;
  liveUrl: string;
  image: string;
}

export interface SiteCopy {
  badge: string;
  cvCta: string;
  navLinks: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    titlePlain: string;
    titleItalic: string;
    intro: string;
    /** Compact stack line shown under the intro. */
    stack: string;
    ctaPrimary: string;
    ctaSecondary: string;
    socials: { github: string; linkedin: string; email: string };
  };
  about: {
    title: string;
    paragraphs: string[];
    howIWorkTitle: string;
    howIWork: HowIWorkItem[];
  };
  skills: {
    title: string;
    intro: string;
    coreLabel: string;
    coreChips: string[];
    sapLine: string;
    toolsLabel: string;
    toolsChips: string[];
  };
  projects: {
    title: string;
    intro: string;
    frontendTagsLabel: string;
    backendTagsLabel: string;
    repoFrontendLabel: string;
    repoBackendLabel: string;
    liveLabel: string;
    placeholderNote: string;
  };
  contact: {
    title: string;
    subtitle: string;
    copyLabel: string;
    copiedLabel: string;
  };
  footer: {
    line: string;
  };
}
