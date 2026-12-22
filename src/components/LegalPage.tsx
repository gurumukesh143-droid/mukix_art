import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { StudioSettings } from '../types';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  settings: StudioSettings;
  onBack: () => void;
}

export function LegalPage({ mode, settings, onBack }: LegalPageProps): React.ReactElement {
  const isPrivacy = mode === 'privacy';

  return (
    <main className="pt-28 pb-24 bg-[#FAF9F6] min-h-[75vh]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#5E564C] hover:text-[#141311] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </button>

        <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
          {settings.brandName} &middot; Legal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#141311] mb-8">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        <div className="space-y-6 text-[15px] text-[#3E3932] leading-[1.8] hairline-t pt-8">
          {isPrivacy ? (
            <>
              <p>
                {settings.brandName} respects your privacy and safeguards every personal detail
                submitted through our custom artwork request, wall painting consultation, review,
                and contact forms.
              </p>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">Information We Collect</h2>
                <p>
                  We collect only the details you voluntarily provide: name, email address,
                  optional WhatsApp number, project address for wall painting consultations,
                  project descriptions, and optional reference photographs.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">How Information Is Used</h2>
                <p>
                  Your details and reference photos are used strictly to prepare custom artwork
                  quotes, coordinate consultations, share work-in-progress previews, and deliver
                  your commissioned work. Customer inquiries are accessible solely to authorized
                  studio administrators and are never sold or shared for third-party marketing.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">Reference Photographs &amp; Deletion</h2>
                <p>
                  To request removal of any inquiry data or reference photo, email us at{' '}
                  <a href={`mailto:${settings.email}`} className="underline decoration-[#A6813B]">
                    {settings.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <p>
                By commissioning custom artwork, portraits, digital illustrations, or wall painting
                services from {settings.brandName}, you agree to the following studio terms.
              </p>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">Custom Quotes &amp; Commissions</h2>
                <p>
                  All pricing is provided individually via a custom quote based on medium, size,
                  subject detail, wall surface condition, and travel requirements. Work commences
                  upon written confirmation and agreed advance deposit.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">Approvals &amp; Delivery</h2>
                <p>
                  Clients receive concept sketches and work-in-progress previews for minor
                  refinements before final varnishing, sealing, or shipment. Delivery timelines
                  are estimated individually during quotation.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif text-2xl text-[#141311]">Copyright &amp; Portfolio Rights</h2>
                <p>
                  Unless a private confidentiality agreement is requested in writing,{' '}
                  {settings.brandName} retains the right to photograph and showcase completed
                  artworks and murals in our portfolio and on {settings.instagramHandle}.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
