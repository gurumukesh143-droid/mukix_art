import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ServiceCategory } from '../types';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  services: ServiceCategory[];
  onInquireService: (service: ServiceCategory, specificItem?: string) => void;
}

export function ServicesSection({
  services,
  onInquireService,
}: ServicesSectionProps): React.ReactElement {
  return (
    <section id="services" className="bg-[#F3EFE7]/65 hairline-t hairline-b py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-16 lg:mb-20">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
            Our Art Services
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141311] leading-tight mb-5">
            Four Studios Under One Creative Roof
          </h2>
          <p className="text-base text-[#5E564C] leading-relaxed">
            Every project is commissioned individually — no automated fixed pricing. Share your
            preferred size, medium, wall dimensions, or vision to{' '}
            <span className="text-[#141311] font-medium">Get a Custom Quote</span> tailored to your
            space.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={`service-${service.categoryKey}`}
                key={service.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
              >
                {/* Visual Column */}
                <div
                  className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative h-full min-h-[300px] sm:min-h-[380px] aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#E7DFD1]">
                    <SafeImage
                      src={service.imageUrl}
                      alt={service.categoryTitle}
                      fallbackTitle={service.categoryTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs tracking-[0.16em] uppercase text-[#A6813B] mb-3">
                      <span className="tabular-nums">{service.indexLabel}.</span>
                      <span aria-hidden="true">/</span>
                      <span>Get a Custom Quote</span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#141311] leading-tight mb-4">
                      {service.categoryTitle}
                    </h3>
                    <p className="text-[15px] text-[#5E564C] leading-relaxed mb-8 max-w-xl">
                      {service.description}
                    </p>

                    {/* Clean two-column list of offerings — no pill clutter */}
                    <div className="hairline-t pt-6 mb-9">
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#786F64] mb-4">
                        Included Specializations
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {service.items.map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => onInquireService(service, item)}
                              className="group w-full flex items-center justify-between gap-2 text-left text-sm text-[#24211D] py-1.5 hairline-b hover:border-[#A6813B] hover:text-[#A6813B] transition-colors cursor-pointer"
                            >
                              <span className="truncate">{item}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 shrink-0 transition-opacity" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onInquireService(service)}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A6813B]"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-[#786F64]">
                      Personalized pricing upon inquiry
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
