import React from 'react';
import { CANVAS_IMAGE } from '../data/seedData';
import { StudioSettings } from '../types';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  settings: StudioSettings;
}

export function AboutSection({ settings }: AboutSectionProps): React.ReactElement {
  const pillars = [
    {
      index: '01',
      title: 'Creativity',
      body: 'Every canvas and mural begins with an original compositional study tailored to your architecture and light.',
    },
    {
      index: '02',
      title: 'Quality',
      body: 'Archival cotton papers, gallery-grade linen, low-VOC architectural paints, and protective matte finishes.',
    },
    {
      index: '03',
      title: 'Originality',
      body: 'Hand-painted one-of-one works crafted without shortcuts or mass-printed reproductions.',
    },
    {
      index: '04',
      title: 'Satisfaction',
      body: 'Transparent milestone previews and attentive revisions so the finished artwork feels effortlessly right.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
                About MUKIX_ART
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141311] leading-tight mb-7">
                {settings.aboutHeading}
              </h2>
              <p className="text-[16px] text-[#3E3932] leading-[1.8] max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-[#A6813B]">
                {settings.aboutBody}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 hairline-t pt-8">
              {pillars.map((pillar) => (
                <div key={pillar.index}>
                  <p className="text-xs text-[#A6813B] tabular-nums mb-1.5">{pillar.index}.</p>
                  <h3 className="font-serif text-2xl text-[#141311] mb-1.5">{pillar.title}</h3>
                  <p className="text-sm text-[#5E564C] leading-relaxed">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Studio Image Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative h-full min-h-[340px] overflow-hidden bg-[#EFEAE1]">
              <SafeImage
                src={CANVAS_IMAGE}
                alt="Hand-painted textured canvas artwork in the MUKIX_ART studio"
                fallbackTitle="MUKIX_ART Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-serif italic text-[#786F64]">
              Fig. 01 &mdash; Archival linen canvas featuring impasto textures and burnished gold leaf accents.
            </p>
          </div>
        </div>

        {/* Who We Work With */}
        <div className="mt-16 pt-8 hairline-t flex flex-wrap items-center gap-x-8 gap-y-3 text-xs tracking-[0.14em] uppercase text-[#786F64]">
          <span className="text-[#141311] font-medium">Trusted By</span>
          <span aria-hidden="true">/</span>
          <span>Homeowners</span>
          <span aria-hidden="true">&middot;</span>
          <span>Interior Designers</span>
          <span aria-hidden="true">&middot;</span>
          <span>Cafes &amp; Restaurants</span>
          <span aria-hidden="true">&middot;</span>
          <span>Hotels</span>
          <span aria-hidden="true">&middot;</span>
          <span>Offices</span>
          <span aria-hidden="true">&middot;</span>
          <span>Schools &amp; Commercial Spaces</span>
        </div>
      </div>
    </section>
  );
}
