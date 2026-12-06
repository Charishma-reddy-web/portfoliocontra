import { Upload } from 'lucide-react';
import { BrandProjectCaseStudy } from '../types/portfolio';

interface BrandBoardVisualProps {
  project: BrandProjectCaseStudy;
  isDarkSurface: boolean;
  onUploadImage: (file: File | undefined) => void;
}

export function BrandBoardVisual({
  project,
  isDarkSurface,
  onUploadImage,
}: BrandBoardVisualProps) {
  if (project.boardImageUrl) {
    return (
      <div className="space-y-3">
        <div
          className={`relative w-full overflow-hidden rounded-xl border shadow-sm ${
            isDarkSurface ? 'border-white/15 bg-black/40' : 'border-[#D4CEC3] bg-[#EAE5DC]'
          }`}
        >
          <img
            src={project.boardImageUrl}
            alt={`${project.name} brand identity board`}
            className="block h-auto w-full"
          />
        </div>
        <span
          className={`font-mono text-[10px] uppercase tracking-wider ${
            isDarkSurface ? 'text-[#9E998F]' : 'text-[#6E6A63]'
          }`}
        >
          {project.name} · Self-Initiated Concept Brand Board
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border p-5 sm:p-8 select-none ${
          project.themeVariant === 'lumora'
            ? 'border-[#D6CFC3] bg-[#F2EFE8] text-[#1E1E1C]'
            : project.themeVariant === 'aurelle'
              ? 'border-[#CFC5B2] bg-[#EAE3D5] text-[#161514]'
              : project.themeVariant === 'kryptora'
                ? 'border-white/15 bg-[#0B0B0C] text-[#ECEAE3]'
                : project.themeVariant === 'maison-elan'
                  ? 'border-[#D5CCB9] bg-[#ECE6DA] text-[#1F2B24]'
                  : 'border-white/15 bg-[#0B0F15] text-[#F3F6FA]'
        }`}
      >
        {/* Top Placeholder Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/15 pb-3">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-80">
            {project.boardStatusLabel}
          </span>
          <span className="font-mono text-[10px] opacity-60">
            {project.number} / {project.name}
          </span>
        </div>

        {/* Bespoke Brand Visual Placeholder Composition */}
        <div className="flex h-[calc(100%-80px)] flex-col justify-between py-5">
          {project.themeVariant === 'lumora' && (
            <div className="grid h-full grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#7D8779]">
                  Botanical Skincare Concept
                </div>
                <div className="font-serif text-4xl tracking-[0.14em] sm:text-5xl">
                  LUMORA
                </div>
                <div className="h-px w-24 bg-[#1E1E1C]/25" />
                <p className="max-w-xs text-xs leading-relaxed opacity-70">
                  Packaging, minimalist vessel typography &amp; calm editorial brand sheet placeholder.
                </p>
              </div>
              <div className="col-span-5 flex h-full items-center justify-center">
                <div className="flex h-36 w-28 flex-col justify-between rounded-t-2xl rounded-b-lg border border-[#1E1E1C]/20 bg-[#FAF8F4] p-3 shadow-sm sm:h-44 sm:w-32">
                  <div className="mx-auto h-3 w-12 rounded-sm bg-[#D9D2C4]" />
                  <div className="text-center">
                    <div className="font-serif text-xs tracking-[0.2em]">LUMORA</div>
                    <div className="mt-1 font-mono text-[8px] opacity-55">SERUM 01</div>
                  </div>
                  <div className="h-px w-full bg-[#1E1E1C]/15" />
                </div>
              </div>
            </div>
          )}

          {project.themeVariant === 'aurelle' && (
            <div className="grid h-full grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8A6D3B]">
                  Fine Jewellery Concept
                </div>
                <div className="font-serif text-4xl tracking-[0.16em] sm:text-5xl">
                  AURELLE
                </div>
                <div className="h-px w-24 bg-[#C49B63]" />
                <p className="max-w-xs text-xs leading-relaxed opacity-70">
                  Monogram emblem, velvet jewellery box &amp; collector stationery board placeholder.
                </p>
              </div>
              <div className="col-span-5 flex h-full items-center justify-center">
                <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#C49B63]/60 bg-[#FAF7F0] p-4 shadow-sm sm:h-40 sm:w-40">
                  <div className="font-serif text-3xl italic text-[#8A6D3B]">A·E</div>
                  <div className="mt-1 font-mono text-[8px] tracking-[0.25em] opacity-60">
                    MONOGRAM
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.themeVariant === 'kryptora' && (
            <div className="grid h-full grid-cols-12 items-center gap-4">
              <div className="col-span-8 space-y-3">
                <div className="inline-block rounded bg-[#D4F542] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-[#0F0F10]">
                  Drop 01 // Concept Layout
                </div>
                <div className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                  KRYPTORA
                </div>
                <p className="max-w-xs font-mono text-[11px] leading-relaxed text-zinc-400">
                  Apparel graphic grid, woven neck-label spec &amp; street poster placeholder.
                </p>
              </div>
              <div className="col-span-4 flex h-full items-center justify-center">
                <div className="flex h-36 w-24 flex-col justify-between border border-dashed border-[#D4F542]/60 bg-white/[0.03] p-3">
                  <span className="font-mono text-[8px] text-[#D4F542]">TAG · 03</span>
                  <div className="font-mono text-[10px] font-bold tracking-widest">KRP—26</div>
                  <div className="h-6 border-t border-white/20 pt-1 font-mono text-[7px] text-zinc-500">
                    WIP VISUAL
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.themeVariant === 'maison-elan' && (
            <div className="grid h-full grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A4E2D]">
                  Boutique Hospitality Concept
                </div>
                <div className="font-serif text-4xl tracking-tight sm:text-5xl">
                  MAISON ÉLAN
                </div>
                <div className="h-px w-24 bg-[#7A4E2D]/50" />
                <p className="max-w-xs text-xs leading-relaxed opacity-75">
                  Check-in stationery, dining menu grid &amp; brass signage placeholder.
                </p>
              </div>
              <div className="col-span-5 flex h-full items-center justify-center">
                <div className="flex h-36 w-28 flex-col justify-between border border-[#7A4E2D]/40 bg-[#F7F4ED] p-3.5 text-center shadow-sm sm:h-40 sm:w-32">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-[#7A4E2D]">
                    MENU · SUITE
                  </span>
                  <div className="font-serif text-2xl italic text-[#1F2B24]">MÉ</div>
                  <span className="border-t border-[#7A4E2D]/25 pt-1.5 font-mono text-[8px] opacity-60">
                    CONCEPT MOCK
                  </span>
                </div>
              </div>
            </div>
          )}

          {project.themeVariant === 'nexora' && (
            <div className="grid h-full grid-cols-12 items-center gap-4">
              <div className="col-span-7 space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA]">
                  Technology Systems Concept
                </div>
                <div className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  NEXORA
                </div>
                <p className="max-w-xs font-mono text-[11px] leading-relaxed text-slate-400">
                  Homepage art direction, modular deck template &amp; digital brand system placeholder.
                </p>
              </div>
              <div className="col-span-5 flex h-full items-center justify-center">
                <div className="w-full max-w-[190px] space-y-2 rounded-lg border border-white/15 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#4F8DF5]" />
                    <span className="h-1.5 w-16 rounded bg-white/25" />
                  </div>
                  <div className="h-14 rounded border border-[#4F8DF5]/35 bg-[#4F8DF5]/10" />
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-6 rounded bg-white/10" />
                    <div className="h-6 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Palette Swatches Row Inside Placeholder */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {project.palette.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center gap-1.5 rounded-full border border-current/15 bg-current/[0.04] px-2.5 py-1"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/20"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-mono text-[9px] opacity-80">{swatch.hex}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clear Placeholder Caption + Direct Upload Option */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`font-mono text-[10px] leading-relaxed ${
            isDarkSurface ? 'text-[#9E998F]' : 'text-[#6E6A63]'
          }`}
        >
          {project.boardPlaceholderCaption}
        </span>
        <label
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${
            isDarkSurface
              ? 'border-white/20 text-[#D98A4E] hover:border-[#D98A4E]'
              : 'border-[#C9C2B6] text-[#B85A32] hover:border-[#141413] hover:text-[#141413]'
          }`}
        >
          <Upload className="h-3 w-3" />
          <span>Upload Brand Board</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onUploadImage(e.target.files?.[0])}
          />
        </label>
      </div>
    </div>
  );
}
