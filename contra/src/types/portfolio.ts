export interface EditableLink {
  label: string;
  url: string;
  /** Keep true while using placeholder links so clicks open an editable guide instead of a dead URL. */
  isPlaceholder: boolean;
  configKey: string;
  placeholderNote: string;
}

export type ProjectThemeVariant =
  | 'lumora'
  | 'aurelle'
  | 'kryptora'
  | 'maison-elan'
  | 'nexora';

export interface BrandProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  tagline: string;
  industry: string;
  /** Explicit disclosure label (never fabricated client claims). */
  classificationLabel: string;
  projectType: string;
  description: string;
  overviewParagraphs: string[];
  objectives: string[];
  designDirection: string;
  directionSummary: string;
  deliverables: string[];
  tools: string[];
  /** Relative path in /public/media/ or uploaded blob URL. */
  boardImageUrl: string;
  boardStatusLabel: string;
  boardPlaceholderCaption: string;
  themeVariant: ProjectThemeVariant;
  palette: {
    name: string;
    hex: string;
  }[];
  typographyDirection: string;
}

export interface PortfolioConfig {
  identity: {
    displayName: string;
    studioMark: string;
    roleTitle: string;
    locationTimezone: string;
    availabilityBadge: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    conceptDisclosure: string;
  };
  caseStudies: {
    sectionTitle: string;
    disclosureBanner: string;
    projects: BrandProjectCaseStudy[];
  };
  socialLinks: EditableLink[];
}
