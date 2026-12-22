import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/seedData';
import { Artwork, ServiceCategory, StudioSettings } from '../types';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  settings: StudioSettings;
  featuredArtworks: Artwork[];
  services: ServiceCategory[];
  onExplore: () => void;
  onBookCustom: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onSelectService: (service: ServiceCategory) => void;
}

export function HeroSection({
  settings,
  featuredArtworks,
  services,
  onExplore,
  onBookCustom,
  onSelectArtwork,
  onSelectService,
}: HeroSectionProps): React.ReactElement {
  const marqueeText = [
    'Custom Canvas Paintings',
    'Realistic Portraits',
    'Wall Painting & Murals',
    '3D Textured Reliefs',
    'Charcoal & Pencil Sketches',
    'Digital Illustrations',
  ];

  const topFeatured = featuredArtworks.slice(0, 3);

  return (
    <section id="top" className="pt-16 lg:pt-[72px]">
      {/* Full-bleed Architectural Hero */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] w-full flex items-end overflow-hidden bg-[#141311]">
        <SafeImage
          src={HERO_IMAGE}
          alt="Monumental custom gold leaf and textured plaster mural by MUKIX_ART in a sunlit minimalist gallery space"
          loading="eager"
          fallbackTitle={settings.brandName}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Measured contrast scrim ensuring >4.5:1 legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141311]/90 via-[#141311]/45 to-[#141311]/20"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl fade-in-up">
            <p className="text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#DFC48F] mb-5">
              {settings.tagline} &nbsp;&middot;&nbsp; {settings.instagramHandle}
            </p>
            <h1 className="font-serif font-medium text-[#FAF9F6] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06] tracking-[-0.01em] mb-6">
              {settings.heroHeading}
            </h1>
            <p className="text-base sm:text-lg text-[#E7DFD1] max-w-2xl leading-relaxed mb-9">
              {settings.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FAF9F6] text-[#141311] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#DFC48F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC48F]"
              >
                Explore Our Artworks
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onBookCustom}
                className="inline-flex items-center justify-center px-7 py-3.5 border border-[#FAF9F6]/65 text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#FAF9F6]/10 hover:border-[#DFC48F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC48F]"
              >
                Book Your Custom Art
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="bg-[#141311] text-[#D4C8B4] border-t border-white/10 overflow-hidden py-3.5" aria-hidden="true">
        <div className="marquee-track items-center gap-10">
          {[...marqueeText, ...marqueeText, ...marqueeText].map((label, i) => (
            <span key={i} className="inline-flex items-center gap-10 text-xs tracking-[0.2em] uppercase whitespace-nowrap">
              <span>{label}</span>
              <span className="text-[#A6813B]">&middot;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Operational & Audience Strip */}
      <div className="bg-[#F3EFE7] hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#141311] tabular-nums">4 Disciplines</p>
            <p className="text-xs text-[#5E564C] mt-1">Canvas, Portraits, Murals &amp; Digital</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#141311]">100% Handcrafted</p>
            <p className="text-xs text-[#5E564C] mt-1">Archival pigments &amp; bespoke designs</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#141311]">Get a Custom Quote</p>
            <p className="text-xs text-[#5E564C] mt-1">Tailored to size, style &amp; surface</p>
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-[#141311]">Homes &amp; Commercial</p>
            <p className="text-xs text-[#5E564C] mt-1">Residences, cafes, hotels &amp; offices</p>
          </div>
        </div>
      </div>

      {/* Featured Works & Popular Services Highlight */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-2">
              Curated Highlights
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#141311] leading-tight">
              Featured Works &amp; Signature Services
            </h2>
          </div>
          <button
            type="button"
            onClick={onExplore}
            className="gold-underline self-start md:self-auto inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#141311] cursor-pointer whitespace-nowrap"
          >
            View Full Portfolio
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Featured 3-piece Exhibition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {topFeatured.map((art, idx) => (
            <button
              key={art.id}
              type="button"
              onClick={() => onSelectArtwork(art)}
              className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE1] mb-4">
                <SafeImage
                  src={art.imageUrl}
                  alt={art.title}
                  fallbackTitle={art.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-[#786F64] mb-1.5">
                <span className="tabular-nums">0{idx + 1}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{art.category}</span>
                {art.year && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <span className="tabular-nums">{art.year}</span>
                  </>
                )}
              </div>
              <h3 className="font-serif text-2xl text-[#141311] group-hover:text-[#A6813B] transition-colors">
                {art.title}
              </h3>
              <p className="text-sm text-[#5E564C] line-clamp-2 mt-1.5 leading-relaxed">
                {art.medium || art.description}
              </p>
            </button>
          ))}
        </div>

        {/* Popular Services Quiet Index */}
        <div className="hairline-t pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => onSelectService(svc)}
              className="group text-left flex flex-col justify-between pb-5 hairline-b hover:border-[#A6813B] transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs text-[#A6813B] tabular-nums mb-2">{svc.indexLabel}.</p>
                <h3 className="font-serif text-2xl text-[#141311] group-hover:text-[#A6813B] transition-colors mb-2">
                  {svc.categoryTitle}
                </h3>
                <p className="text-sm text-[#5E564C] leading-relaxed">{svc.summary}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#141311] group-hover:text-[#A6813B] transition-colors">
                Explore offerings
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
