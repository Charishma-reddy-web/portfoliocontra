import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2, X } from 'lucide-react';
import { EditableLink } from '../types/portfolio';

interface PlaceholderModalProps {
  link: EditableLink | null;
  onClose: () => void;
}

export function PlaceholderModal({ link, onClose }: PlaceholderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!link) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [link, onClose]);

  if (!link) return null;

  const handleCopyKey = async () => {
    try {
      await navigator.clipboard.writeText(link.configKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#DDD8CE] bg-[#FAF8F4] p-6 text-[#141413] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B85A32]/35 bg-[#B85A32]/10 text-[#B85A32]">
              <Link2 className="h-4 w-4" />
            </span>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#B85A32]">
                Editable Link Placeholder
              </span>
              <h3 id="placeholder-modal-title" className="text-base font-semibold text-[#141413]">
                {link.label}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4CEC3] text-[#5C5953] hover:text-[#141413]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#4A4741]">{link.placeholderNote}</p>

        <div className="mt-4 rounded-xl border border-[#E4DFD5] bg-[#F5F2EB] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-[#6E6A63]">
              File: <code className="text-[#141413]">src/data/portfolio.ts</code>
            </span>
            <button
              type="button"
              onClick={handleCopyKey}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-[#B85A32] hover:underline"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? 'Copied key' : 'Copy key'}</span>
            </button>
          </div>
          <div className="mt-2 font-mono text-[11px] text-[#141413] break-all">
            {link.configKey} → <span className="text-[#6E6A63]">{link.url}</span>
          </div>
          <p className="mt-2 font-mono text-[10px] text-[#6E6A63]">
            Set <code className="text-[#141413]">isPlaceholder: false</code> in the portfolio configuration.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F5F2EB] hover:bg-[#B85A32]"
          >
            <span>Open URL Anyway</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
