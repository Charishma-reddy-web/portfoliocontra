import { ArrowDown, ArrowUp, CheckCircle2, Sparkles } from 'lucide-react';
import { BrandProjectCaseStudy } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { BrandBoardVisual } from './BrandBoardVisual';

interface ProjectCaseStudyProps {
  project: BrandProjectCaseStudy;
  index: number;
  nextSlug?: string;
  nextLabel?: string;
}

const sectionSurfaces: Record<
  BrandProjectCaseStudy['themeVariant'],
  { wrapper: string; border: string; accentText: string; badge: string; mutedText: string }
> = {
  lumora: {
    wrapper: 'bg-[#FAF8F4] text-[#141413]',
    border: 'border-[#DDD8CE]',
    accentText: 'text-[#6A7665]',
    badge: 'border-[#6A7665]/35 bg-[#6A7665]/10 text-[#4D5749]',
    mutedText: 'text-[#5C5953]',
  },
  aurelle: {
    wrapper: 'bg-[#EFECE4] text-[#141413]',
    border: 'border-[#D4CEC3]',
    accentText: 'text-[#5A1E2B]',
    badge: 'border-[#5A1E2B]/35 bg-[#5A1E2B]/10 text-[#5A1E2B]',
    mutedText: 'text-[#5C5953]',
  },
  kryptora: {
    wrapper: 'bg-[#121211] text-[#F4F4F5]',
    border: 'border-white/15',
    accentText: 'text-[#F4F4F5]',
    badge: 'border-white/25 bg-white/10 text-[#F4F4F5]',
    mutedText: 'text-[#A1A1AA]',
  },
  'maison-elan': {
    wrapper: 'bg-[#F5F2EB] text-[#141413]',
    border: 'border-[#DDD8CE]',
    accentText: 'text-[#7A4E2D]',
    badge: 'border-[#7A4E2D]/35 bg-[#7A4E2D]/10 text-[#7A4E2D]',
    mutedText: 'text-[#5C5953]',
  },
  nexora: {
    wrapper: 'bg-[#0A1020] text-[#F3F6FA]',
    border: 'border-white/15',
    accentText: 'text-[#60A5FA]',
    badge: 'border-[#8B5CF6]/40 bg-[#2563EB]/15 text-[#93C5FD]',
    mutedText: 'text-[#94A3B8]',
  },
};

export function ProjectCaseStudy({
  project,
  index,
  nextSlug,
  nextLabel,
}: ProjectCaseStudyProps) {
  const { updateProject } = usePortfolio();
  const theme = sectionSurfaces[project.themeVariant];
  const isDarkSurface =
    project.themeVariant === 'kryptora' || project.themeVariant === 'nexora';
  const isReversed = index % 2 === 1;

  const handleUploadImage = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateProject(project.id, { boardImageUrl: url });
  };

  return (
    <section
      id={project.slug}
      className={`border-t ${theme.border} ${theme.wrapper} py-20 sm:py-28`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-b ${theme.border} pb-5`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className={`font-mono text-xs font-semibold tracking-widest ${theme.accentText}`}>
              {project.number} — {project.name}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${theme.badge}`}
            >
              <Sparkles className="h-2.5 w-2.5" />
              {project.classificationLabel}
            </span>
          </div>

          <span className={`font-mono text-[11px] ${theme.mutedText}`}>
            Tools: {project.tools.join(', ')}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div
            className={`space-y-8 lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div>
              <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${theme.accentText}`}>
                {project.industry}
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
                {project.name}
              </h2>
              <p className={`mt-1.5 text-sm font-semibold ${theme.mutedText}`}>
                {project.subtitle}
              </p>
              <p className={`mt-2 font-serif text-lg italic ${theme.accentText}`}>
                {project.tagline}
              </p>
              <div className="mt-4 space-y-3">
                {project.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed opacity-90 sm:text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className={`border-t ${theme.border} pt-5`}>
              <h3 className={`font-mono text-[10px] uppercase tracking-[0.18em] ${theme.mutedText}`}>
                Project Objectives
              </h3>
              <ul className="mt-3 space-y-2">
                {project.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${theme.accentText}`} />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border-t ${theme.border} pt-5`}>
              <h3 className={`font-mono text-[10px] uppercase tracking-[0.18em] ${theme.mutedText}`}>
                Deliverables
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border-t ${theme.border} pt-5`}>
              <h3 className={`font-mono text-[10px] uppercase tracking-[0.18em] ${theme.mutedText}`}>
                Design Direction
              </h3>
              <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${theme.mutedText}`}>
                {project.designDirection}
              </p>
            </div>

            <div className={`border-t ${theme.border} pt-5 space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={`font-mono text-[10px] uppercase tracking-wider ${theme.mutedText}`}>
                  Typography
                </span>
                <span className="font-medium">{project.typographyDirection}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={`font-mono text-[10px] uppercase tracking-wider ${theme.mutedText}`}>
                  Tools
                </span>
                <span className="font-mono text-xs font-semibold">{project.tools.join(', ')}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={`font-mono text-[10px] uppercase tracking-wider ${theme.mutedText}`}>
                  Project Type
                </span>
                <span className="font-medium">{project.projectType}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {project.palette.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] ${theme.border}`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span>{swatch.hex}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {nextSlug && nextLabel ? (
                <a
                  href={`#${nextSlug}`}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                    isDarkSurface
                      ? 'border-white/20 text-zinc-200 hover:border-white/45 hover:text-white'
                      : 'border-[#C9C2B6] text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  <span>Next Case Study: {nextLabel}</span>
                  <ArrowDown className="h-3 w-3" />
                </a>
              ) : (
                <a
                  href="#index"
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                    isDarkSurface
                      ? 'border-white/20 text-zinc-200 hover:border-white/45 hover:text-white'
                      : 'border-[#C9C2B6] text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  <span>Back to Portfolio Index</span>
                  <ArrowUp className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
            <BrandBoardVisual
              project={project}
              isDarkSurface={isDarkSurface}
              onUploadImage={handleUploadImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
