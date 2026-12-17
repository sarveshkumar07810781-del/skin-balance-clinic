import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {LotusLogo} from './LotusLogo';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({onBookClick}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    {label: 'Treatments', href: '#treatments'},
    {label: 'Transformations', href: '#transformations'},
    {label: 'Why Skin Balance', href: '#why-choose-us'},
    {label: 'Contact', href: '#contact-footer'},
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-md border-b border-[#C9A45C]/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#top"
          aria-label="SKIN BALANCE — YOUNG FOREVER Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C] rounded-sm"
        >
          <LotusLogo compact />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F6F1E7]/80 hover:text-[#DFC07C] transition-colors duration-200 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C9A45C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Gold CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#0B0B0C] bg-gradient-to-r from-[#DFC07C] via-[#C9A45C] to-[#B89246] hover:from-[#EAD092] hover:to-[#C9A45C] rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F1E7]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F1E7] hover:text-[#C9A45C] transition-colors rounded-sm border border-[#C9A45C]/25 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#C9A45C]/20 bg-[#0B0B0C] px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-3 text-base font-medium text-[#F6F1E7]/90 hover:text-[#C9A45C] border-b border-[#F6F1E7]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-[#0B0B0C] bg-gradient-to-r from-[#DFC07C] via-[#C9A45C] to-[#B89246] rounded-sm cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
