import React, { useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, X } from 'lucide-react';
import { BEDROOM_MURAL_IMAGE } from '../data/seedData';
import { processImageUpload } from '../lib/imageUpload';
import { submitInquiry } from '../lib/studioService';
import { formatWhatsAppUrl, isValidEmail, LIMITS } from '../lib/validation';
import { WallSetting } from '../types';
import { SafeImage } from './SafeImage';

interface WallPaintingSectionProps {
  whatsappNumber: string;
}

export function WallPaintingSection({
  whatsappNumber,
}: WallPaintingSectionProps): React.ReactElement {
  const fileRef = useRef<HTMLInputElement>(null);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [wallDimensions, setWallDimensions] = useState('');
  const [wallLocation, setWallLocation] = useState('');
  const [wallSetting, setWallSetting] = useState<WallSetting>('Indoor');
  const [designPreference, setDesignPreference] = useState('');
  const [projectAddress, setProjectAddress] = useState('');
  const [budgetRange, setBudgetRange] = useState('Get a Custom Quote');
  const [preferredSchedule, setPreferredSchedule] = useState('');
  const [description, setDescription] = useState('');
  const [referenceImageUrl, setReferenceImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const res = await processImageUpload(file, 'references', LIMITS.IMAGE_DATA_MAX);
      setReferenceImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload wall photo.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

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
    if (!wallDimensions.trim()) {
      setError('Please share approximate wall dimensions (width × height).');
      return;
    }
    if (description.trim().length < 5) {
      setError('Please add a brief note about your wall concept or space.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitInquiry({
        type: 'wall-painting',
        customerName,
        email,
        whatsapp,
        artService: 'Wall Painting & Murals',
        wallDimensions,
        wallLocation,
        wallSetting,
        designPreference,
        projectAddress,
        budgetRange,
        preferredSchedule,
        description,
        referenceImageUrl,
      });
      setSubmittedId(id);
      setCustomerName('');
      setEmail('');
      setWhatsapp('');
      setWallDimensions('');
      setWallLocation('');
      setDesignPreference('');
      setProjectAddress('');
      setPreferredSchedule('');
      setDescription('');
      setReferenceImageUrl('');
    } catch {
      setError('Unable to book right now. Please try again or message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-[#1F1D1A] border border-white/15 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#8E8578] focus:outline-none focus:border-[#C9A86A] transition-colors';
  const labelClass = 'block text-xs font-medium tracking-[0.1em] uppercase text-[#C9A86A] mb-2';

  return (
    <section id="wall-painting" className="bg-[#141311] text-[#FAF9F6] py-20 lg:py-28 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left Visual & Consultation Context */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#C9A86A] mb-3">
              Architectural Murals &amp; Interiors
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#FAF9F6] leading-tight mb-5">
              Wall Painting Consultation
            </h2>
            <p className="text-[15px] text-[#D4C8B4] leading-relaxed">
              Ideal for residences, bedrooms, living rooms, kids rooms, offices, restaurants,
              cafes, schools, hotels, and commercial spaces. Every mural begins with a tailored
              scale study and surface assessment.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden bg-[#24211D]">
            <SafeImage
              src={BEDROOM_MURAL_IMAGE}
              alt="Sculpted beige and gold leaf bedroom wall relief mural by MUKIX_ART"
              fallbackTitle="Bespoke Wall Murals"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 pt-2 border-t border-white/10 text-xs text-[#D4C8B4]">
            <div>
              <p className="text-[#FAF9F6] font-medium mb-1">Surface Types</p>
              <p>Interior plaster, exterior masonry, brick, concrete &amp; textured 3D relief.</p>
            </div>
            <div>
              <p className="text-[#FAF9F6] font-medium mb-1">Pricing Model</p>
              <p>Custom square-foot &amp; complexity quote following consultation.</p>
            </div>
          </div>
        </div>

        {/* Right Dark Consultation Form */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {submittedId ? (
            <div className="border border-[#C9A86A]/50 bg-[#1F1D1A] p-8 sm:p-10 space-y-5">
              <CheckCircle2 className="w-9 h-9 text-[#C9A86A]" strokeWidth={1.5} />
              <h3 className="font-serif text-3xl text-[#FAF9F6]">
                Consultation Request Booked
              </h3>
              <p className="text-sm text-[#D4C8B4] leading-relaxed">
                Your wall painting inquiry is logged under reference{' '}
                <span className="font-mono text-[#FAF9F6]">{submittedId}</span>. We will contact
                you to confirm wall measurements, mockup direction, and site visit scheduling.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={formatWhatsAppUrl(
                    whatsappNumber,
                    `Hello MUKIX_ART, I booked a Wall Painting Consultation (Ref: ${submittedId}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#C9A86A] text-[#141311] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#FAF9F6] transition-colors"
                >
                  Confirm on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="px-6 py-3 border border-white/25 text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#C9A86A] transition-colors cursor-pointer"
                >
                  New Wall Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 border border-white/10 bg-[#1A1815] p-6 sm:p-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="wp-name" className={labelClass}>
                    Your Name *
                  </label>
                  <input
                    id="wp-name"
                    type="text"
                    required
                    maxLength={LIMITS.CUSTOMER_NAME_MAX}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name or business"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="wp-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="wp-email"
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
                  <label htmlFor="wp-whatsapp" className={labelClass}>
                    WhatsApp Number
                  </label>
                  <input
                    id="wp-whatsapp"
                    type="tel"
                    maxLength={LIMITS.WHATSAPP_MAX}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="wp-dimensions" className={labelClass}>
                    Wall Dimensions *
                  </label>
                  <input
                    id="wp-dimensions"
                    type="text"
                    required
                    maxLength={LIMITS.SHORT_MAX}
                    value={wallDimensions}
                    onChange={(e) => setWallDimensions(e.target.value)}
                    placeholder="e.g., 14 ft wide × 10 ft high"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="wp-location" className={labelClass}>
                    Wall Location / Room
                  </label>
                  <input
                    id="wp-location"
                    type="text"
                    maxLength={LIMITS.SHORT_MAX}
                    value={wallLocation}
                    onChange={(e) => setWallLocation(e.target.value)}
                    placeholder="Living room, Cafe wall, Bedroom…"
                    className={inputClass}
                  />
                </div>
                <div>
                  <span className={labelClass}>Indoor or Outdoor</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Indoor', 'Outdoor', 'Both'] as WallSetting[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setWallSetting(opt)}
                        className={`py-3 text-xs font-medium tracking-wider uppercase border transition-colors cursor-pointer ${
                          wallSetting === opt
                            ? 'bg-[#C9A86A] text-[#141311] border-[#C9A86A]'
                            : 'bg-transparent text-[#D4C8B4] border-white/15 hover:border-white/40'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="wp-design" className={labelClass}>
                    Design Preference
                  </label>
                  <input
                    id="wp-design"
                    type="text"
                    maxLength={LIMITS.PREF_MAX}
                    value={designPreference}
                    onChange={(e) => setDesignPreference(e.target.value)}
                    placeholder="Botanical, 3D relief, Traditional, Abstract…"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="wp-budget" className={labelClass}>
                    Budget Estimate
                  </label>
                  <select
                    id="wp-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Get a Custom Quote">Get a Custom Quote</option>
                    <option value="₹15,000 – ₹35,000">₹15,000 – ₹35,000</option>
                    <option value="₹35,000 – ₹75,000">₹35,000 – ₹75,000</option>
                    <option value="₹75,000 – ₹1,50,000">₹75,000 – ₹1,50,000</option>
                    <option value="₹1,50,000+ (Commercial)">₹1,50,000+ (Commercial)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="wp-address" className={labelClass}>
                    Project Address / City
                  </label>
                  <input
                    id="wp-address"
                    type="text"
                    maxLength={LIMITS.ADDRESS_MAX}
                    value={projectAddress}
                    onChange={(e) => setProjectAddress(e.target.value)}
                    placeholder="Area, city & state"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="wp-schedule" className={labelClass}>
                    Preferred Schedule
                  </label>
                  <input
                    id="wp-schedule"
                    type="text"
                    maxLength={LIMITS.SHORT_MAX}
                    value={preferredSchedule}
                    onChange={(e) => setPreferredSchedule(e.target.value)}
                    placeholder="e.g., Next month / Weekends"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Wall Photo Upload */}
              <div>
                <span className={labelClass}>Upload Wall or Reference Image (Optional)</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleUpload}
                  className="sr-only"
                  id="wp-ref-upload"
                />
                {referenceImageUrl ? (
                  <div className="flex items-center gap-4 bg-[#1F1D1A] p-3 border border-white/15">
                    <img
                      src={referenceImageUrl}
                      alt="Wall reference preview"
                      className="w-16 h-16 object-cover shrink-0"
                    />
                    <span className="text-xs text-[#D4C8B4] flex-1">Wall photo attached</span>
                    <button
                      type="button"
                      onClick={() => setReferenceImageUrl('')}
                      aria-label="Remove wall image"
                      className="p-2 text-[#D4C8B4] hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="wp-ref-upload"
                    className="flex items-center justify-center gap-3 w-full py-4 px-4 bg-[#1F1D1A] border border-dashed border-white/25 hover:border-[#C9A86A] transition-colors cursor-pointer"
                  >
                    {uploading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#C9A86A]" />
                    ) : (
                      <ImagePlus className="w-4 h-4 text-[#C9A86A]" />
                    )}
                    <span className="text-xs text-[#D4C8B4]">
                      {uploading ? 'Optimizing wall image…' : 'Attach a photo of your wall or inspiration'}
                    </span>
                  </label>
                )}
              </div>

              <div>
                <label htmlFor="wp-desc" className={labelClass}>
                  Project Vision &amp; Notes *
                </label>
                <textarea
                  id="wp-desc"
                  required
                  rows={3}
                  maxLength={LIMITS.DESC_MAX}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share color mood, wall condition, furniture pairing, or opening deadline…"
                  className={inputClass}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#F4B4A9] border border-[#F4B4A9]/30 px-4 py-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || uploading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A86A] text-[#141311] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#FAF9F6] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                Book a Wall Painting Consultation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
