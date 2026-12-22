import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  LayoutGrid,
  Columns3,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
  Check,
} from 'lucide-react';
import { ARTWORK_CATEGORIES, Artwork, GalleryFilter } from '../types';
import { getInstagramUrl } from '../lib/validation';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  artworks: Artwork[];
  instagramHandle: string;
  selectedArtwork: Artwork | null;
  onSelectArtwork: (artwork: Artwork | null) => void;
  onRequestSimilar: (artwork: Artwork) => void;
}

const FILTER_OPTIONS: GalleryFilter[] = ['All Artwork', ...ARTWORK_CATEGORIES];

export function PortfolioSection({
  artworks,
  instagramHandle,
  selectedArtwork,
  onSelectArtwork,
  onRequestSimilar,
}: PortfolioSectionProps): React.ReactElement {
  const [filter, setFilter] = useState<GalleryFilter>('All Artwork');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'masonry'>('grid');
  const [zoomed, setZoomed] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredArtworks =
    filter === 'All Artwork'
      ? artworks
      : artworks.filter((item) => item.category === filter);

  const instagramItems = artworks.filter((a) => a.showInInstagram).slice(0, 6);
  const igUrl = getInstagramUrl(instagramHandle);

  const currentIdx = selectedArtwork
    ? filteredArtworks.findIndex((a) => a.id === selectedArtwork.id)
    : -1;

  useEffect(() => {
    setZoomed(false);
  }, [selectedArtwork?.id]);

  useEffect(() => {
    if (!selectedArtwork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArtwork(null);
      if (e.key === 'ArrowRight' && filteredArtworks.length > 1) {
        const nextIdx = (currentIdx + 1) % filteredArtworks.length;
        onSelectArtwork(filteredArtworks[nextIdx]);
      }
      if (e.key === 'ArrowLeft' && filteredArtworks.length > 1) {
        const prevIdx = (currentIdx - 1 + filteredArtworks.length) % filteredArtworks.length;
        onSelectArtwork(filteredArtworks[prevIdx]);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedArtwork, currentIdx, filteredArtworks, onSelectArtwork]);

  const handleShare = async (art: Artwork) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#portfolio`;
    const text = `${art.title} — ${art.category} by MUKIX_ART (${instagramHandle})`;
    if (navigator.share) {
      try {
        await navigator.share({ title: art.title, text, url: shareUrl });
        return;
      } catch {
        // Fall through to clipboard copy.
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${shareUrl}`);
      setCopiedId(art.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + Layout Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
              Selected Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141311] leading-tight">
              Gallery &amp; Completed Commissions
            </h2>
          </div>

          {/* Grid / Masonry Toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#EFEAE1] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setLayoutMode('grid')}
              aria-pressed={layoutMode === 'grid'}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                layoutMode === 'grid'
                  ? 'bg-[#141311] text-[#FAF9F6]'
                  : 'text-[#5E564C] hover:text-[#141311]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode('masonry')}
              aria-pressed={layoutMode === 'masonry'}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap ${
                layoutMode === 'masonry'
                  ? 'bg-[#141311] text-[#FAF9F6]'
                  : 'text-[#5E564C] hover:text-[#141311]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              Masonry
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4 mb-12 hairline-b"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(option)}
                className={`relative pb-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#141311]' : 'text-[#786F64] hover:text-[#141311]'
                }`}
              >
                {option}
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A6813B]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredArtworks.length === 0 ? (
          <div className="py-20 text-center bg-[#F3EFE7] px-6">
            <p className="font-serif text-2xl text-[#141311] mb-2">
              No pieces in {filter} yet
            </p>
            <p className="text-sm text-[#5E564C] mb-6">
              Browse another discipline or commission a custom {filter.toLowerCase()} piece directly.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All Artwork')}
              className="px-6 py-2.5 bg-[#141311] text-[#FAF9F6] text-xs font-medium tracking-[0.14em] uppercase cursor-pointer"
            >
              Show All Artwork
            </button>
          </div>
        ) : layoutMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredArtworks.map((art) => (
              <article key={art.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectArtwork(art)}
                  className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE1] mb-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
                >
                  <SafeImage
                    src={art.imageUrl}
                    alt={art.title}
                    fallbackTitle={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#141311]/0 group-hover:bg-[#141311]/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 bg-[#FAF9F6] text-[#141311] text-xs font-medium tracking-[0.12em] uppercase inline-flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" />
                      View Piece
                    </span>
                  </div>
                </button>
                <div className="flex items-center gap-2 text-xs text-[#786F64] mb-1">
                  <span>{art.category}</span>
                  {art.dimensions && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{art.dimensions}</span>
                    </>
                  )}
                </div>
                <h3 className="font-serif text-2xl text-[#141311] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className="text-left hover:text-[#A6813B] transition-colors cursor-pointer"
                  >
                    {art.title}
                  </button>
                </h3>
                <p className="text-sm text-[#5E564C] line-clamp-2 mt-1.5 leading-relaxed">
                  {art.description}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredArtworks.map((art) => {
              const aspectClass =
                art.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : art.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]';
              return (
                <article key={art.id} className="break-inside-avoid group">
                  <button
                    type="button"
                    onClick={() => onSelectArtwork(art)}
                    className={`relative w-full ${aspectClass} overflow-hidden bg-[#EFEAE1] mb-3 block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]`}
                  >
                    <SafeImage
                      src={art.imageUrl}
                      alt={art.title}
                      fallbackTitle={art.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </button>
                  <div className="flex items-center gap-2 text-xs text-[#786F64] mb-1">
                    <span>{art.category}</span>
                    {art.year && (
                      <>
                        <span aria-hidden="true">&middot;</span>
                        <span className="tabular-nums">{art.year}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-serif text-xl text-[#141311] group-hover:text-[#A6813B] transition-colors">
                    {art.title}
                  </h3>
                </article>
              );
            })}
          </div>
        )}

        {/* Instagram Gallery Integration Strip */}
        <div className="mt-24 pt-16 hairline-t">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-2">
                Follow the Studio Process
              </p>
              <h3 className="font-serif text-3xl text-[#141311]">
                On Instagram &middot; {instagramHandle}
              </h3>
            </div>
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#141311] text-[#141311] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#141311] hover:text-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4" />
              Follow {instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {instagramItems.map((item) => (
              <a
                key={`ig-${item.id}`}
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-[#EFEAE1] block"
                aria-label={`${item.title} on Instagram`}
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#141311]/0 group-hover:bg-[#141311]/45 transition-colors flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-[#FAF9F6] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArtwork.title}
          className="fixed inset-0 z-50 bg-[#141311]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => onSelectArtwork(null)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#FAF9F6] text-[#141311] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => onSelectArtwork(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#FAF9F6]/90 text-[#141311] border border-[#141311]/15 flex items-center justify-center hover:bg-[#141311] hover:text-[#FAF9F6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Artwork Frame */}
            <div className="relative lg:col-span-8 bg-[#1A1816] flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[58vh] lg:max-h-[86vh] overflow-auto">
              <SafeImage
                src={selectedArtwork.imageUrl}
                alt={selectedArtwork.title}
                fallbackTitle={selectedArtwork.title}
                className={`transition-transform duration-300 ${
                  zoomed
                    ? 'scale-150 cursor-zoom-out max-w-none'
                    : 'max-w-full max-h-[58vh] lg:max-h-[86vh] object-contain cursor-zoom-in'
                }`}
              />

              {/* Zoom Control */}
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-2 bg-[#141311]/80 text-[#FAF9F6] text-xs tracking-wider uppercase hover:bg-[#A6813B] transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                {zoomed ? 'Reset' : 'Zoom'}
              </button>

              {/* Prev / Next */}
              {filteredArtworks.length > 1 && (
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous artwork"
                    onClick={() => {
                      const prev =
                        (currentIdx - 1 + filteredArtworks.length) % filteredArtworks.length;
                      onSelectArtwork(filteredArtworks[prev]);
                    }}
                    className="w-9 h-9 bg-[#141311]/80 text-[#FAF9F6] flex items-center justify-center hover:bg-[#A6813B] transition-colors cursor-pointer"
                  >
                    {currentIdx >= 0 ? <ChevronLeft className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Next artwork"
                    onClick={() => {
                      const next = (currentIdx + 1) % filteredArtworks.length;
                      onSelectArtwork(filteredArtworks[next]);
                    }}
                    className="w-9 h-9 bg-[#141311]/80 text-[#FAF9F6] flex items-center justify-center hover:bg-[#A6813B] transition-colors cursor-pointer"
                  >
                    {currentIdx >= 0 ? <ChevronRight className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>

            {/* Metadata Details Panel */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[34vh] lg:max-h-[86vh]">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#A6813B] mb-2">
                  {selectedArtwork.category}
                </p>
                <h3 className="font-serif text-3xl text-[#141311] leading-tight mb-4">
                  {selectedArtwork.title}
                </h3>
                <p className="text-sm text-[#5E564C] leading-relaxed mb-6">
                  {selectedArtwork.description}
                </p>

                <dl className="divide-y divide-[#141311]/10 text-sm mb-8">
                  {selectedArtwork.medium && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#786F64]">Medium</dt>
                      <dd className="text-[#141311] text-right">{selectedArtwork.medium}</dd>
                    </div>
                  )}
                  {selectedArtwork.dimensions && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#786F64]">Dimensions</dt>
                      <dd className="text-[#141311] tabular-nums text-right">
                        {selectedArtwork.dimensions}
                      </dd>
                    </div>
                  )}
                  {selectedArtwork.year && (
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#786F64]">Year</dt>
                      <dd className="text-[#141311] tabular-nums text-right">
                        {selectedArtwork.year}
                      </dd>
                    </div>
                  )}
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#786F64]">Availability</dt>
                    <dd className="text-[#141311] text-right">Made to Order &middot; Custom Quote</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const art = selectedArtwork;
                    onSelectArtwork(null);
                    onRequestSimilar(art);
                  }}
                  className="w-full py-3.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] transition-colors cursor-pointer"
                >
                  Commission a Similar Piece
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare(selectedArtwork)}
                  className="w-full py-2.5 border border-[#141311]/20 text-[#141311] text-xs font-medium tracking-[0.12em] uppercase hover:border-[#141311] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedId === selectedArtwork.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A6813B]" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      Share Artwork
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
