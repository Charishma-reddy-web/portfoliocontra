import { ArrowUpRight } from 'lucide-react';
import { EditableLink } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onOpenLink: (link: EditableLink) => void;
}

export function Footer({ onOpenLink }: FooterProps) {
  const { data } = usePortfolio();
  const { identity, socialLinks } = data;
  const year = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: EditableLink) => {
    if (link.isPlaceholder) {
      e.preventDefault();
      onOpenLink(link);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0D0D0C] py-10 text-[#F5F2EB]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold tracking-tight text-[#F5F2EB]">
                {identity.studioMark}
              </span>
              <span className="text-white/25">·</span>
              <span className="text-xs text-[#9E998F]">{identity.roleTitle}</span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-[#6E6A63]">
              © {year} {identity.displayName}. All five featured projects are independent
              self-initiated concept studies, not commissioned client work.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleLinkClick(e, social)}
                className="inline-flex items-center gap-1 font-mono text-xs text-[#9E998F] transition-colors hover:text-[#D98A4E]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
