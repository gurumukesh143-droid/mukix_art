import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { submitInquiry } from '../lib/studioService';
import { formatWhatsAppUrl, getInstagramUrl, isValidEmail, LIMITS } from '../lib/validation';
import { StudioSettings } from '../types';

interface ContactSectionProps {
  settings: StudioSettings;
}

export function ContactSection({ settings }: ContactSectionProps): React.ReactElement {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    `Hello ${settings.brandName}, I have an inquiry about your art services.`,
  );
  const igUrl = getInstagramUrl(settings.instagramHandle);

  const hasMapLocation = Boolean(settings.googleMapsQuery?.trim());
  const mapEmbedUrl = hasMapLocation
    ? `https://maps.google.com/maps?q=${encodeURIComponent(settings.googleMapsQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : '';
  const mapExternalUrl = hasMapLocation
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.googleMapsQuery)}`
    : '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (customerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 5) {
      setError('Please write a short message.');
      return;
    }

    setSubmitting(true);
    try {
      await submitInquiry({
        type: 'contact',
        customerName,
        email,
        whatsapp,
        subject,
        description,
      });
      setSubmitted(true);
      setCustomerName('');
      setEmail('');
      setWhatsapp('');
      setSubject('');
      setDescription('');
    } catch {
      setError('We could not send your message right now. Please try WhatsApp or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-white border border-[#141311]/15 px-4 py-3 text-sm text-[#141311] placeholder:text-[#9A9083] focus:outline-none focus:border-[#A6813B]';
  const labelClass = 'block text-xs font-medium tracking-[0.1em] uppercase text-[#5E564C] mb-2';

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
            Contact Us
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141311] leading-tight mb-4">
            Start a Conversation With the Studio
          </h2>
          <p className="text-[15px] text-[#5E564C] leading-relaxed">
            Reach out on WhatsApp, Instagram, email, or through the inquiry form below for custom
            artworks, mural collaborations, or commercial commissions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Direct Channels & Location */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 bg-[#F3EFE7] hairline-all hover:border-[#A6813B] transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <MessageCircle className="w-5 h-5 text-[#A6813B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#786F64]">WhatsApp</p>
                    <p className="text-base font-medium text-[#141311] tabular-nums">
                      +91 {settings.whatsappNumber}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#786F64] group-hover:text-[#141311] shrink-0" />
              </a>

              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 bg-[#F3EFE7] hairline-all hover:border-[#A6813B] transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Instagram className="w-5 h-5 text-[#A6813B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#786F64]">Instagram</p>
                    <p className="text-base font-medium text-[#141311]">
                      {settings.instagramHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#786F64] group-hover:text-[#141311] shrink-0" />
              </a>

              <a
                href={`mailto:${settings.email}`}
                className="flex items-center justify-between gap-4 p-5 bg-[#F3EFE7] hairline-all hover:border-[#A6813B] transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Mail className="w-5 h-5 text-[#A6813B] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#786F64]">Email</p>
                    <p className="text-base font-medium text-[#141311] break-all">
                      {settings.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#786F64] group-hover:text-[#141311] shrink-0" />
              </a>
            </div>

            {/* Editable Business Location & Conditional Google Maps Embed */}
            <div className="pt-4 hairline-t space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#A6813B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-2xl text-[#141311]">{settings.locationName}</h3>
                  <p className="text-sm text-[#5E564C] leading-relaxed mt-1">
                    {settings.locationAddress}
                  </p>
                  <p className="text-xs text-[#786F64] mt-2">{settings.studioHours}</p>
                </div>
              </div>

              {hasMapLocation ? (
                <div className="space-y-2">
                  <div className="aspect-[16/10] w-full overflow-hidden hairline-all bg-[#EFEAE1]">
                    <iframe
                      title={`${settings.brandName} Studio Location`}
                      src={mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>
                  <a
                    href={mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#A6813B] hover:text-[#141311] font-medium"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <div className="p-5 bg-[#F3EFE7]/70 hairline-all text-xs text-[#5E564C] leading-relaxed">
                  Studio address and interactive Google Map can be added anytime inside the{' '}
                  <span className="font-medium text-[#141311]">Studio Admin</span> panel once your
                  physical location is finalized.
                </div>
              )}
            </div>
          </div>

          {/* General Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-[#F3EFE7] border border-[#A6813B]/40 p-8 sm:p-10 space-y-4">
                <CheckCircle2 className="w-8 h-8 text-[#A6813B]" />
                <h3 className="font-serif text-3xl text-[#141311]">Message Sent</h3>
                <p className="text-sm text-[#5E564C] leading-relaxed">
                  Thank you for writing to {settings.brandName}. Our studio will respond to your
                  email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#F3EFE7]/65 p-6 sm:p-10 hairline-all space-y-6">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#141311]">
                  Send an Inquiry
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ct-name" className={labelClass}>
                      Your Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      maxLength={LIMITS.CUSTOMER_NAME_MAX}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={labelClass}>
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      required
                      maxLength={LIMITS.EMAIL_MAX}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-whatsapp" className={labelClass}>
                      Phone / WhatsApp
                    </label>
                    <input
                      id="ct-whatsapp"
                      type="tel"
                      maxLength={LIMITS.WHATSAPP_MAX}
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-subject" className={labelClass}>
                      Subject
                    </label>
                    <input
                      id="ct-subject"
                      type="text"
                      maxLength={LIMITS.SUBJECT_MAX}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Collaboration, Mural, Portrait…"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ct-message" className={labelClass}>
                    Message *
                  </label>
                  <textarea
                    id="ct-message"
                    required
                    rows={5}
                    maxLength={LIMITS.DESC_MAX}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="How can MUKIX_ART bring your space or idea to life?"
                    className={inputClass}
                  />
                </div>
                {error && <p className="text-sm text-[#8F2D1E]">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
