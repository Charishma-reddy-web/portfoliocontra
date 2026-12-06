import { PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * EDITABLE INTERNATIONAL BRAND PORTFOLIO CONFIGURATION
 * ============================================================================
 * - Features five clearly labeled self-initiated concept projects:
 *   LUMORA, AURELLE, KRYPTORA, MAISON ÉLAN, and NEXORA (not client commissions).
 * - Replace boardImageUrl paths or upload images live inside Studio Editor.
 */
export const portfolioData: PortfolioConfig = {
  identity: {
    displayName: 'Charishma Reddy',
    studioMark: 'CHARISHMA REDDY',
    roleTitle: 'Brand Identity Designer · Visual Systems & Art Direction',
    locationTimezone: 'UTC+0 / London · Available Worldwide',
    availabilityBadge: 'Brand Identity Portfolio · 01 — 05',
  },

  hero: {
    eyebrow: 'International Brand Design Portfolio',
    headlinePrefix: 'Refined brand identities across ',
    headlineAccent: 'luxury, fashion',
    headlineSuffix: ', hospitality & technology.',
    subheadline:
      'Selected visual identity systems exploring minimalism, craftsmanship, typography, packaging direction, and digital brand worlds.',
    conceptDisclosure:
      'Portfolio Note: All five case studies below are independent, self-initiated concept projects created to explore distinct brand territories—not commissioned client work.',
  },

  caseStudies: {
    sectionTitle: 'Selected Concept Case Studies',
    disclosureBanner:
      'All five projects below—LUMORA, AURELLE, KRYPTORA, MAISON ÉLAN, and NEXORA—are independent, self-initiated concept projects, not commissioned client work.',
    projects: [
      {
        id: 'lumora',
        slug: 'project-lumora',
        number: '01',
        name: 'LUMORA',
        subtitle: 'Luxury Skincare Brand Identity',
        tagline: 'Beauty in Every Detail.',
        industry: 'Skincare & Botanical Luxury',
        classificationLabel: 'SELF-INITIATED CONCEPT PROJECT',
        projectType: 'Self-Initiated Concept Project',
        description:
          'LUMORA is a self-initiated luxury skincare branding concept created to express elegance, simplicity and modern beauty.',
        overviewParagraphs: [
          'LUMORA is a self-initiated luxury skincare branding concept created to express elegance, simplicity and modern beauty.',
          'The visual identity combines refined typography, a calming neutral color palette and sophisticated packaging to create a premium and memorable brand experience.',
        ],
        objectives: [
          'Establish a distinctive and recognizable brand identity.',
          'Communicate luxury through minimal and elegant design.',
          'Create a consistent visual experience across product packaging and digital platforms.',
        ],
        designDirection:
          'Minimalist luxury, soft neutrals, botanical elements and elegant typography.',
        directionSummary:
          'Minimalist luxury, soft neutrals, botanical elements and elegant typography.',
        deliverables: [
          'Primary, secondary and monogram logo designs',
          'Brand color palette and typography system',
          'Serum, moisturizer and cleanser packaging concepts',
          'Business cards and stationery',
          'Instagram social media designs',
          'Website homepage concept',
          'Brand identity guidelines',
        ],
        tools: ['Figma'],
        boardImageUrl: '/media/lumora-board.jpg',
        boardStatusLabel: 'SELF-INITIATED CONCEPT BRAND BOARD',
        boardPlaceholderCaption:
          'LUMORA concept brand board showcasing logo variations, color palette, typography, packaging, stationery & social creatives.',
        themeVariant: 'lumora',
        palette: [
          { name: 'Porcelain Silk', hex: '#F8F5EF' },
          { name: 'Warm Sand', hex: '#E8DED0' },
          { name: 'Muted Sage', hex: '#A8AD91' },
          { name: 'Olive Botanical', hex: '#656B50' },
          { name: 'Deep Charcoal', hex: '#282822' },
        ],
        typographyDirection: 'Playfair Display (Headings) + DM Sans (Body Text)',
      },
      {
        id: 'aurelle',
        slug: 'project-aurelle',
        number: '02',
        name: 'AURELLE',
        subtitle: 'Luxury Jewellery Brand Identity',
        tagline: 'Timeless Elegance.',
        industry: 'Fine Jewellery & Maison',
        classificationLabel: 'SELF-INITIATED CONCEPT PROJECT',
        projectType: 'Self-Initiated Concept Project',
        description:
          'AURELLE is a self-initiated luxury jewellery branding concept inspired by timeless beauty, sophistication and craftsmanship.',
        overviewParagraphs: [
          'AURELLE is a self-initiated luxury jewellery branding concept inspired by timeless beauty, sophistication and craftsmanship.',
          'The identity uses rich burgundy tones, champagne gold accents and elegant typography to establish a refined visual language that reflects the exclusivity of fine jewellery.',
        ],
        objectives: [
          'Build a sophisticated and recognizable jewellery brand.',
          'Create a premium unboxing and customer experience.',
          'Develop a consistent identity across packaging and promotional materials.',
        ],
        designDirection:
          'Timeless luxury, editorial elegance, rich burgundy and champagne gold.',
        directionSummary:
          'Timeless luxury, editorial elegance, rich burgundy and champagne gold.',
        deliverables: [
          'Primary logo and custom monogram',
          'Brand color palette and typography',
          'Jewellery box and packaging design',
          'Shopping bags and product tags',
          'Business cards and thank-you cards',
          'Jewellery campaign and promotional visuals',
          'Brand guidelines',
        ],
        tools: ['Figma'],
        boardImageUrl: '/media/aurelle-board.jpg',
        boardStatusLabel: 'SELF-INITIATED CONCEPT BRAND BOARD',
        boardPlaceholderCaption:
          'AURELLE concept brand board featuring editorial portrait lookbook, monogram & burgundy/champagne palette, packaging bag, and collector stationery.',
        themeVariant: 'aurelle',
        palette: [
          { name: 'Alabaster Silk', hex: '#F6F2EA' },
          { name: 'Champagne Gold', hex: '#C9A66B' },
          { name: 'Royal Burgundy', hex: '#5A1E2B' },
          { name: 'Bordeaux Velvet', hex: '#3B121B' },
          { name: 'Obsidian Ink', hex: '#1C1819' },
        ],
        typographyDirection: 'Palatino Serif (Headings) + Segoe Light (Body Text)',
      },
      {
        id: 'kryptora',
        slug: 'project-kryptora',
        number: '03',
        name: 'KRYPTORA',
        subtitle: 'Premium Streetwear Brand Identity',
        tagline: 'Wear the Future.',
        industry: 'Contemporary Streetwear & Apparel',
        classificationLabel: 'SELF-INITIATED CONCEPT PROJECT',
        projectType: 'Self-Initiated Concept Project',
        description:
          'KRYPTORA is a self-initiated streetwear branding concept designed for a fashion-forward generation.',
        overviewParagraphs: [
          'KRYPTORA is a self-initiated streetwear branding concept designed for a fashion-forward generation.',
          'The identity combines bold typography, striking visual elements and a modern monochromatic aesthetic to create a distinctive fashion brand with a strong personality.',
        ],
        objectives: [
          'Develop a bold and recognizable streetwear identity.',
          'Create a consistent visual language across apparel and accessories.',
          'Establish a strong brand presence through fashion campaigns and digital content.',
        ],
        designDirection:
          'Contemporary streetwear, bold typography, monochrome aesthetics and futuristic elements.',
        directionSummary:
          'Contemporary streetwear, bold typography, monochrome aesthetics and futuristic elements.',
        deliverables: [
          'Custom logo and monogram',
          'Brand color palette and typography',
          'T-shirt and hoodie graphic concepts',
          'Clothing labels and hang tags',
          'Shopping bags and packaging',
          'Fashion campaign posters',
          'Social media branding',
          'Brand guidelines',
        ],
        tools: ['Figma'],
        boardImageUrl: '/media/kryptora-board.jpg',
        boardStatusLabel: 'SELF-INITIATED CONCEPT BRAND BOARD',
        boardPlaceholderCaption:
          'KRYPTORA concept brand board featuring lookbook banner, monochrome palette, hangtag packaging, campaign poster & woven label sheet.',
        themeVariant: 'kryptora',
        palette: [
          { name: 'Carbon Void', hex: '#0B0B0C' },
          { name: 'Charcoal Steel', hex: '#1E1E22' },
          { name: 'Graphite Zinc', hex: '#52525B' },
          { name: 'Silver Ash', hex: '#A1A1AA' },
          { name: 'Chalk White', hex: '#F4F4F5' },
        ],
        typographyDirection: 'Franklin Display (Headings) + Bahnschrift (Body Text)',
      },
      {
        id: 'maison-elan',
        slug: 'project-maison-elan',
        number: '04',
        name: 'MAISON ÉLAN',
        subtitle: 'Luxury Hospitality Brand Identity',
        tagline: 'An Experience Beyond Stay.',
        industry: 'Boutique Hotel & Dining',
        classificationLabel: 'SELF-INITIATED CONCEPT PROJECT',
        projectType: 'Self-Initiated Concept Project',
        description:
          'MAISON ÉLAN is a self-initiated luxury hospitality branding concept inspired by refined interiors, exceptional guest experiences and timeless elegance.',
        overviewParagraphs: [
          'MAISON ÉLAN is a self-initiated luxury hospitality branding concept inspired by refined interiors, exceptional guest experiences and timeless elegance.',
          'The visual identity focuses on sophisticated typography, warm neutral colors and carefully considered design details to create a welcoming yet exclusive brand experience.',
        ],
        objectives: [
          'Create a distinctive identity for a premium hospitality brand.',
          'Communicate elegance, comfort and exclusivity.',
          'Maintain a consistent visual experience across guest touchpoints.',
        ],
        designDirection:
          'Contemporary luxury, understated elegance, warm neutrals and editorial typography.',
        directionSummary:
          'Contemporary luxury, understated elegance, warm neutrals and editorial typography.',
        deliverables: [
          'Primary logo and secondary logo variations',
          'Brand color palette and typography',
          'Hotel stationery and letterheads',
          'Guest welcome cards and key card designs',
          'Restaurant menu design',
          'Signage and wayfinding concepts',
          'Social media templates',
          'Brand guidelines',
        ],
        tools: ['Figma'],
        boardImageUrl: '/media/maison-elan-board.jpg',
        boardStatusLabel: 'SELF-INITIATED CONCEPT BRAND BOARD',
        boardPlaceholderCaption:
          'MAISON ÉLAN concept brand board featuring Parisian suite framing, material sample board, dinner menu & brass key signage.',
        themeVariant: 'maison-elan',
        palette: [
          { name: 'Linen Cream', hex: '#F4F0E7' },
          { name: 'Travertine Sand', hex: '#DFD4C2' },
          { name: 'Brushed Brass', hex: '#A88762' },
          { name: 'Cognac Bronze', hex: '#7A4E2D' },
          { name: 'Cypress Green', hex: '#1F2B24' },
        ],
        typographyDirection: 'Palatino Serif (Headings) + Segoe Semibold (Body Text)',
      },
      {
        id: 'nexora',
        slug: 'project-nexora',
        number: '05',
        name: 'NEXORA',
        subtitle: 'Technology Brand Identity',
        tagline: 'Innovate. Evolve. Lead.',
        industry: 'Enterprise & Deep Tech',
        classificationLabel: 'SELF-INITIATED CONCEPT PROJECT',
        projectType: 'Self-Initiated Concept Project',
        description:
          'NEXORA is a self-initiated technology branding concept designed to represent innovation, digital transformation and forward-thinking solutions.',
        overviewParagraphs: [
          'NEXORA is a self-initiated technology branding concept designed to represent innovation, digital transformation and forward-thinking solutions.',
          'The visual identity combines a modern logo system, confident typography and a sophisticated digital color palette to establish a professional and future-focused brand presence.',
        ],
        objectives: [
          'Develop a modern and memorable technology brand identity.',
          'Communicate innovation, trust and professionalism.',
          'Create a consistent visual system across digital platforms.',
        ],
        designDirection:
          'Modern technology, futuristic aesthetics, deep navy, electric blue and violet accents.',
        directionSummary:
          'Modern technology, futuristic aesthetics, deep navy, electric blue and violet accents.',
        deliverables: [
          'Primary logo and custom brand symbol',
          'Brand color palette and typography',
          'Brand guidelines',
          'Website homepage UI concept',
          'Presentation and pitch deck design',
          'LinkedIn and social media templates',
          'Digital marketing assets',
        ],
        tools: ['Figma'],
        boardImageUrl: '/media/nexora-board.jpg',
        boardStatusLabel: 'SELF-INITIATED CONCEPT BRAND BOARD',
        boardPlaceholderCaption:
          'NEXORA concept brand board featuring design token rail, website homepage UI concept, presentation slide & social asset templates.',
        themeVariant: 'nexora',
        palette: [
          { name: 'Deep Navy', hex: '#0A1020' },
          { name: 'Midnight Slate', hex: '#172342' },
          { name: 'Electric Blue', hex: '#2563EB' },
          { name: 'Violet Pulse', hex: '#8B5CF6' },
          { name: 'Cloud Ivory', hex: '#F3F6FA' },
        ],
        typographyDirection: 'Bahnschrift (Headings) + Segoe UI (Body Text)',
      },
    ],
  },

  socialLinks: [
    {
      label: 'Contra',
      url: 'https://contra.com/your-handle',
      isPlaceholder: true,
      configKey: 'socialLinks[0].url',
      placeholderNote: 'Replace with your live Contra profile URL.',
    },
    {
      label: 'Behance',
      url: 'https://behance.net/your-handle',
      isPlaceholder: true,
      configKey: 'socialLinks[1].url',
      placeholderNote: 'Replace with your Behance URL.',
    },
    {
      label: 'Dribbble',
      url: 'https://dribbble.com/your-handle',
      isPlaceholder: true,
      configKey: 'socialLinks[2].url',
      placeholderNote: 'Replace with your Dribbble URL.',
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/your-handle',
      isPlaceholder: true,
      configKey: 'socialLinks[3].url',
      placeholderNote: 'Replace with your LinkedIn URL.',
    },
  ],
};
