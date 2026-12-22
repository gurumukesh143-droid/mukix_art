import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ActiveRoute } from '../types';

interface HeaderProps {
  brandName: string;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
}

export function Header({ brandName, activeRoute, onNavigate }: HeaderProps): React.ReactElement {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; sectionId: string }[] = [
    { label: 'Services', sectionId: 'services' },
    { label: 'Portfolio', sectionId: 'portfolio' },
    { label: 'Custom Art', sectionId: 'custom-order' },
    { label: 'Murals', sectionId: 'wall-painting' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  const handleLink = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('home', sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || activeRoute !== 'home' || mobileOpen
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md hairline-b'
          : 'bg-[#FAF9F6]/85 backdrop-blur-sm hairline-b'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home', 'top');
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#141311] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
        >
          {brandName}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium tracking-wide text-[#5E564C]"
        >
          {navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLink(item.sectionId)}
              className="gold-underline hover:text-[#141311] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('custom-order')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#141311] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#A6813B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
          >
            Book Art
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141311] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF9F6] hairline-b px-5 py-6 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLink(item.sectionId)}
              className="block w-full text-left py-3 text-base font-serif text-[#141311] hairline-b last:border-b-0 hover:text-[#A6813B] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => handleLink('custom-order')}
              className="w-full py-3 bg-[#141311] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase cursor-pointer"
            >
              Book Your Custom Art
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
