import React from 'react';
import { Instagram, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { ActiveRoute, ServiceCategory, StudioSettings } from '../types';
import { formatWhatsAppUrl, getInstagramUrl } from '../lib/validation';

interface FooterProps {
  settings: StudioSettings;
  services: ServiceCategory[];
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
}

export function Footer({ settings, services, onNavigate }: FooterProps): React.ReactElement {
  const year = new Date().getFullYear();
  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.brandName}, I would love to discuss a custom artwork or wall painting project.`,
  );
  const igUrl = getInstagramUrl(settings.instagramHandle);

  return (
    <footer className="bg-[#141311] text-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-4">
            <p className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#FAF9F6]">
              {settings.brandName}
            </p>
            <p className="text-xs tracking-[0.14em] uppercase text-[#C9A86A]">
              Custom Art &amp; Wall Painting Studio
            </p>
            <p className="font-serif italic text-lg text-[#E7DFD1] leading-relaxed">
              &ldquo;{settings.footerQuote}&rdquo;
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MUKIX_ART on Instagram"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-[#FAF9F6] hover:border-[#A6813B] hover:text-[#C9A86A] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-[#FAF9F6] hover:border-[#A6813B] hover:text-[#C9A86A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                aria-label="Email MUKIX_ART"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-[#FAF9F6] hover:border-[#A6813B] hover:text-[#C9A86A] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A86A] mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D4C8B4]">
              {[
                { label: 'Home', id: 'top' },
                { label: 'Our Art Services', id: 'services' },
                { label: 'Portfolio Gallery', id: 'portfolio' },
                { label: 'Custom Art Request', id: 'custom-order' },
                { label: 'Wall Painting Booking', id: 'wall-painting' },
                { label: 'About Studio', id: 'about' },
                { label: 'Customer Reviews', id: 'reviews' },
                { label: 'Contact Us', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', item.id)}
                    className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A86A] mb-5">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D4C8B4]">
              {services.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', `service-${svc.categoryKey}`)}
                    className="hover:text-[#FAF9F6] transition-colors cursor-pointer text-left"
                  >
                    {svc.categoryTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-3 text-sm text-[#D4C8B4]">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A86A] mb-5">
              Studio Connect
            </h3>
            <p>
              <span className="text-[#FAF9F6]">Instagram:</span>{' '}
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#A6813B]/60 underline-offset-4 hover:text-[#FAF9F6]"
              >
                {settings.instagramHandle}
              </a>
            </p>
            <p>
              <span className="text-[#FAF9F6]">WhatsApp:</span>{' '}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums underline decoration-[#A6813B]/60 underline-offset-4 hover:text-[#FAF9F6]"
              >
                +91 {settings.whatsappNumber}
              </a>
            </p>
            <p>
              <span className="text-[#FAF9F6]">Email:</span>{' '}
              <a
                href={`mailto:${settings.email}`}
                className="break-all underline decoration-[#A6813B]/60 underline-offset-4 hover:text-[#FAF9F6]"
              >
                {settings.email}
              </a>
            </p>
            <p className="text-xs text-[#9C9284] pt-2 leading-relaxed">{settings.studioHours}</p>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C9284]">
          <p>
            &copy; {year} {settings.brandName} &ndash; Custom Art &amp; Wall Painting Studio. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 hover:text-[#C9A86A] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Studio Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
