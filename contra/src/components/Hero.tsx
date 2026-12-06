import { ArrowDownRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function Hero() {
  const { data } = usePortfolio();
  const { hero, caseStudies } = data;

  return (
    <section id="index" className="relative pt-20 pb-16 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Hero */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B85A32]">
              {hero.eyebrow}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] tracking-[-0.025em] text-[#141413] sm:text-6xl lg:text-[72px]">
              {hero.headlinePrefix}
              <span className="italic text-[#B85A32]">{hero.headlineAccent}</span>
              {hero.headlineSuffix}
            </h1>
          </div>

        </div>

        {/* 5-Project Editorial Index Navigation */}
        <div className="mt-10 border-t border-[#DDD8CE] pt-8">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7B766D]">
              Case Study Index · 01 — 05
            </span>
            <span className="font-mono text-[10px] text-[#7B766D]">
              Self-Initiated Concept Portfolio
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#DDD8CE] border-y border-[#DDD8CE] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {caseStudies.projects.map((proj) => (
              <a
                key={proj.id}
                href={`#${proj.slug}`}
                className="group flex flex-col justify-between p-4 transition-colors hover:bg-[#EAE5DC]/60"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#B85A32]">{proj.number}</span>
                  <ArrowDownRight className="h-3 w-3 text-[#8C877E] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#141413]" />
                </div>
                <div className="mt-4">
                  <div className="font-serif text-xl tracking-tight text-[#141413] group-hover:text-[#B85A32]">
                    {proj.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#5C5953]">{proj.subtitle}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
