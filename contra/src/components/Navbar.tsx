import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const navItems = [
  { label: 'Index', href: '#index' },
  { label: '01 Lumora', href: '#project-lumora' },
  { label: '02 Aurelle', href: '#project-aurelle' },
  { label: '03 Kryptora', href: '#project-kryptora' },
  { label: '04 Maison Élan', href: '#project-maison-elan' },
  { label: '05 Nexora', href: '#project-nexora' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data } = usePortfolio();
  const { identity } = data;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#DDD8CE] bg-[#F5F2EB]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex min-w-0 items-baseline gap-2.5 focus:outline-none"
          aria-label={`${identity.studioMark} home`}
        >
          <span className="truncate text-sm font-semibold tracking-[-0.02em] text-[#141413] sm:text-base">
            {identity.studioMark}
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-[#5C5953] transition-colors hover:text-[#141413]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4CEC3] text-[#141413] transition-colors hover:bg-[#EAE5DC] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DDD8CE] bg-[#F5F2EB] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#3F3D38] transition-colors hover:bg-[#EAE5DC] hover:text-[#141413]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
