import { ContactInfo, NAV_LINKS } from '../data/cafeData';

interface FooterProps {
  activeSection: string;
  contactInfo: ContactInfo;
}

export function Footer({ activeSection, contactInfo }: FooterProps) {
  return (
    <footer className="bg-surface-container-low">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-5 md:px-8 py-8 gap-6">
        <div className="space-y-1 text-center md:text-left">
          <p className="font-headline-sm text-primary tracking-tight">ADONI BREW CAFÉ</p>
          <p className="font-body-sm text-on-surface-variant tabular-nums">
            Adoni, Andhra Pradesh, India · {contactInfo.phone}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`font-body-sm transition-colors duration-200 ${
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

        <p className="font-body-sm text-on-surface-variant text-center md:text-right">
          © 2025 ADONI BREW CAFÉ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
