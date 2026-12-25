import { useState } from 'react';
import { Coffee, Menu, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS } from '../data/cafeData';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOpenOrder: () => void;
}

export function Navbar({ activeSection, cartCount, onOpenOrder }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-sm shadow-sm">
      <div className="flex justify-between items-center gap-8 w-full max-w-7xl mx-auto px-5 md:px-8 py-4">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg"
        >
          <Coffee className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline-sm text-primary tracking-tight font-semibold">
            ADONI BREW CAFÉ
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-label-lg whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded ${
                  isActive
                    ? 'text-secondary font-semibold'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="inline-flex items-center gap-2 bg-secondary text-on-secondary font-label-lg px-4 md:px-5 py-2.5 rounded-lg hover:bg-on-secondary-container transition-all duration-200 active:scale-95 ambient-shadow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ShoppingBag className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            {cartCount > 0 && (
              <span
                aria-label={`${cartCount} items in order`}
                className="ml-0.5 px-1.5 py-0.5 text-[11px] leading-none rounded-full bg-surface text-primary font-semibold tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-primary hover:bg-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-surface-container-low px-6 py-5 space-y-3 border-t border-outline-variant/40"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 font-label-lg transition-colors ${
                  isActive
                    ? 'text-secondary font-semibold'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
