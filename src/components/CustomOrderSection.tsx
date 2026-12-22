import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, X } from 'lucide-react';
import { ALL_SERVICE_OPTIONS } from '../data/seedData';
import { processImageUpload } from '../lib/imageUpload';
import { submitInquiry } from '../lib/studioService';
import { formatWhatsAppUrl, isValidEmail, LIMITS } from '../lib/validation';

interface CustomOrderSectionProps {
  preselectedService: string;
  whatsappNumber: string;
}

export function CustomOrderSection({
  preselectedService,
  whatsappNumber,
}: CustomOrderSectionProps): React.ReactElement {
  const fileRef = useRef<HTMLInputElement>(null);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [artService, setArtService] = useState(preselectedService || ALL_SERVICE_OPTIONS[0]);
  const [artworkSize, setArtworkSize] = useState('');
  const [preferredStyle, setPreferredStyle] = useState('');
  const [budgetRange, setBudgetRange] = useState('Open / Need Recommendation');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [description, setDescription] = useState('');
  const [referenceImageUrl, setReferenceImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setArtService(preselectedService);
    }
  }, [preselectedService]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const res = await processImageUpload(file, 'references', LIMITS.IMAGE_DATA_MAX);
      setReferenceImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload image.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 5) {
      setError('Please share a brief description of your custom artwork idea.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitInquiry({
        type: 'custom-art',
        customerName,
        email,
        whatsapp,
        artService,
        artworkSize,
        preferredStyle,
        budgetRange,
        deliveryDate,
        description,
        referenceImageUrl,
      });
      setSubmittedId(id);
      setCustomerName('');
      setEmail('');
      setWhatsapp('');
      setArtworkSize('');
      setPreferredStyle('');
      setDeliveryDate('');
      setDescription('');
      setReferenceImageUrl('');
    } catch {
      setError('We could not save your request right now. Please try again or reach us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-white border border-[#141311]/15 px-4 py-3 text-sm text-[#141311] placeholder:text-[#9A9083] focus:outline-none focus:border-[#A6813B] transition-colors';
  const labelClass = 'block text-xs font-medium tracking-[0.1em] uppercase text-[#5E564C] mb-2';

  return (
    <section id="custom-order" className="bg-[#FAF9F6] py-20 lg:py-28 hairline-t scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Editorial Guidance Column */}
        <div className="lg:col-span-4 space-y-6">
          <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B]">
            Bespoke Commissions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#141311] leading-tight">
            Custom Art Request
          </h2>
          <p className="text-[15px] text-[#5E564C] leading-relaxed">
            Every artwork is priced individually based on surface dimensions, medium, subject
            complexity, and framing requirements. Submit your brief to receive a personalized
            proposal — never fixed templates.
          </p>

          <div className="hairline-t pt-6 space-y-4">
            <div>
              <p className="font-serif text-xl text-[#141311]">Get a Custom Quote</p>
              <p className="text-xs text-[#786F64] mt-1 leading-relaxed">
                We review your reference photo, recommend archival materials, and reply with
                timelines and custom pricing within 24 hours.
              </p>
            </div>
            <div>
              <p className="font-serif text-xl text-[#141311]">Work-in-Progress Updates</p>
              <p className="text-xs text-[#786F64] mt-1 leading-relaxed">
                Receive photo approvals before varnishing and final protective packaging.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-8">
          {submittedId ? (
            <div className="bg-[#F3EFE7] border border-[#A6813B]/40 p-8 sm:p-10 space-y-5">
              <CheckCircle2 className="w-9 h-9 text-[#A6813B]" strokeWidth={1.5} />
              <h3 className="font-serif text-3xl text-[#141311]">
                Custom Art Request Received
              </h3>
              <p className="text-sm text-[#5E564C] leading-relaxed max-w-xl">
                Thank you for commissioning MUKIX_ART. Your brief has been saved securely under
                reference <span className="font-mono text-[#141311]">{submittedId}</span>. We will
                review your details and send your personalized quote shortly.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={formatWhatsAppUrl(
                    whatsappNumber,
                    `Hello MUKIX_ART, I just submitted a custom art request (Ref: ${submittedId}). Looking forward to your quote!`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] transition-colors"
                >
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="px-6 py-3 border border-[#141311]/25 text-[#141311] text-xs font-semibold tracking-[0.14em] uppercase hover:border-[#141311] transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#F3EFE7]/70 p-6 sm:p-10 space-y-6 hairline-all">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="ca-name" className={labelClass}>
                    Customer Name *
                  </label>
                  <input
                    id="ca-name"
                    type="text"
                    required
                    maxLength={LIMITS.CUSTOMER_NAME_MAX}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ca-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="ca-email"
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
                  <label htmlFor="ca-whatsapp" className={labelClass}>
                    WhatsApp Number
                  </label>
                  <input
                    id="ca-whatsapp"
                    type="tel"
                    maxLength={LIMITS.WHATSAPP_MAX}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ca-service" className={labelClass}>
                    Select Art Service *
                  </label>
                  <select
                    id="ca-service"
                    value={artService}
                    onChange={(e) => setArtService(e.target.value)}
                    className={inputClass}
                  >
                    {ALL_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ca-size" className={labelClass}>
                    Artwork Size
                  </label>
                  <input
                    id="ca-size"
                    type="text"
                    maxLength={LIMITS.SHORT_MAX}
                    value={artworkSize}
                    onChange={(e) => setArtworkSize(e.target.value)}
                    placeholder="e.g., 24 × 36 inches or A3 paper"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ca-style" className={labelClass}>
                    Preferred Style
                  </label>
                  <input
                    id="ca-style"
                    type="text"
                    maxLength={LIMITS.SHORT_MAX}
                    value={preferredStyle}
                    onChange={(e) => setPreferredStyle(e.target.value)}
                    placeholder="e.g., Minimalist, Realistic, Gold-leaf"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="ca-budget" className={labelClass}>
                    Budget Range
                  </label>
                  <select
                    id="ca-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Open / Need Recommendation">Open / Need Recommendation</option>
                    <option value="Under ₹5,000">Under ₹5,000</option>
                    <option value="₹5,000 – ₹15,000">₹5,000 – ₹15,000</option>
                    <option value="₹15,000 – ₹40,000">₹15,000 – ₹40,000</option>
                    <option value="₹40,000+">₹40,000+</option>
                    <option value="International / USD Custom Quote">
                      International / USD Custom Quote
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ca-date" className={labelClass}>
                    Required Delivery Date
                  </label>
                  <input
                    id="ca-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Reference Image Upload */}
              <div>
                <span className={labelClass}>Upload Reference Photograph (Optional)</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleFileChange}
                  className="sr-only"
                  id="ca-ref-upload"
                />
                {referenceImageUrl ? (
                  <div className="flex items-center gap-4 bg-white p-3 border border-[#141311]/15">
                    <img
                      src={referenceImageUrl}
                      alt="Uploaded reference preview"
                      className="w-20 h-20 object-cover bg-[#EFEAE1] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#141311]">Reference attached</p>
                      <p className="text-xs text-[#786F64]">
                        Optimized securely for your studio inquiry.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReferenceImageUrl('')}
                      aria-label="Remove reference image"
                      className="p-2 text-[#5E564C] hover:text-[#141311] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="ca-ref-upload"
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full py-6 px-4 bg-white border border-dashed border-[#141311]/25 hover:border-[#A6813B] transition-colors cursor-pointer text-center"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-[#A6813B]" />
                        <span className="text-sm text-[#5E564C]">Optimizing photograph…</span>
                      </>
                    ) : (
                      <>
                        <ImagePlus className="w-5 h-5 text-[#A6813B]" />
                        <span className="text-sm text-[#5E564C]">
                          Click to upload a reference photo (JPG, PNG, WebP)
                        </span>
                      </>
                    )}
                  </label>
                )}
              </div>

              <div>
                <label htmlFor="ca-desc" className={labelClass}>
                  Project Description *
                </label>
                <textarea
                  id="ca-desc"
                  required
                  rows={4}
                  maxLength={LIMITS.DESC_MAX}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your vision, colors, room lighting, gifting occasion, or framing ideas…"
                  className={inputClass}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#8F2D1E] bg-[#FDF2F0] border border-[#8F2D1E]/20 px-4 py-3">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting || uploading}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Custom Art Request
                </button>
                <p className="text-xs text-[#786F64]">
                  No instant charges &middot; Get a Custom Quote
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
