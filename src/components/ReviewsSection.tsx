import React, { useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, Star, X } from 'lucide-react';
import { processImageUpload } from '../lib/imageUpload';
import { submitPublicTestimonial } from '../lib/studioService';
import { LIMITS } from '../lib/validation';
import { Testimonial } from '../types';
import { SafeImage } from './SafeImage';

interface ReviewsSectionProps {
  testimonials: Testimonial[];
}

export function ReviewsSection({ testimonials }: ReviewsSectionProps): React.ReactElement {
  const fileRef = useRef<HTMLInputElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [roleOrLocation, setRoleOrLocation] = useState('');
  const [projectType, setProjectType] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const res = await processImageUpload(file, 'testimonials', LIMITS.PHOTO_DATA_MAX);
      setPhotoUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload photo.');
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
    if (review.trim().length < 10) {
      setError('Please share at least a short sentence about your experience.');
      return;
    }
    setSubmitting(true);
    try {
      await submitPublicTestimonial({
        customerName,
        roleOrLocation,
        projectType,
        rating,
        review,
        photoUrl,
      });
      setSubmitted(true);
      setCustomerName('');
      setRoleOrLocation('');
      setProjectType('');
      setRating(5);
      setReview('');
      setPhotoUrl('');
    } catch {
      setError('Could not submit your review right now. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-white border border-[#141311]/15 px-4 py-3 text-sm text-[#141311] placeholder:text-[#9A9083] focus:outline-none focus:border-[#A6813B]';

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#F3EFE7]/70 hairline-t hairline-b scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A6813B] mb-3">
              Client Voices
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141311] leading-tight">
              Words From Our Collectors &amp; Clients
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setShowForm((prev) => !prev);
            }}
            className="px-6 py-3 border border-[#141311] text-[#141311] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#141311] hover:text-[#FAF9F6] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            {showForm ? 'Close Review Form' : 'Leave a Review'}
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="bg-[#FAF9F6] p-7 sm:p-8 hairline-all flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating
                          ? 'fill-[#A6813B] text-[#A6813B]'
                          : 'text-[#D4C8B4]'
                      }`}
                    />
                  ))}
                </div>
                <p className="font-serif text-xl text-[#141311] leading-relaxed italic">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              <footer className="flex items-center gap-3.5 pt-5 hairline-t">
                {t.photoUrl ? (
                  <SafeImage
                    src={t.photoUrl}
                    alt={t.customerName}
                    fallbackTitle={t.customerName.charAt(0)}
                    className="w-11 h-11 rounded-full object-cover shrink-0 bg-[#E7DFD1]"
                  />
                ) : (
                  <div
                    className="w-11 h-11 rounded-full bg-[#E7DFD1] text-[#141311] font-serif text-lg flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {t.customerName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#141311] truncate">{t.customerName}</p>
                  <p className="text-xs text-[#786F64] truncate">
                    {t.roleOrLocation || t.projectType || 'Verified Client'}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Add Review Form */}
        {showForm && (
          <div className="mt-12 max-w-2xl bg-[#FAF9F6] p-7 sm:p-9 hairline-all">
            {submitted ? (
              <div className="space-y-3">
                <CheckCircle2 className="w-7 h-7 text-[#A6813B]" />
                <h3 className="font-serif text-2xl text-[#141311]">Thank you for your review</h3>
                <p className="text-sm text-[#5E564C]">
                  Your testimonial has been received and will appear here once approved by the
                  studio team.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-2xl text-[#141311]">Share Your Experience</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rev-name" className="block text-xs uppercase tracking-wider text-[#5E564C] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      maxLength={LIMITS.NAME_MAX}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={inputClass}
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-role" className="block text-xs uppercase tracking-wider text-[#5E564C] mb-1.5">
                      City or Project Role
                    </label>
                    <input
                      id="rev-role"
                      type="text"
                      maxLength={LIMITS.NAME_MAX}
                      value={roleOrLocation}
                      onChange={(e) => setRoleOrLocation(e.target.value)}
                      className={inputClass}
                      placeholder="e.g., Homeowner · Living Room"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#5E564C] mb-1.5">
                      Rating
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          aria-label={`Rate ${value} stars`}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              value <= rating ? 'fill-[#A6813B] text-[#A6813B]' : 'text-[#D4C8B4]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhoto}
                      className="sr-only"
                      id="rev-photo"
                    />
                    {photoUrl ? (
                      <div className="flex items-center gap-3">
                        <img
                          src={photoUrl}
                          alt="Customer preview"
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <span className="text-xs text-[#5E564C]">Photo added</span>
                        <button
                          type="button"
                          onClick={() => setPhotoUrl('')}
                          aria-label="Remove photo"
                          className="text-[#786F64] hover:text-[#141311] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="rev-photo"
                        className="inline-flex items-center gap-2 text-xs text-[#5E564C] hover:text-[#141311] border border-dashed border-[#141311]/25 px-4 py-2.5 cursor-pointer"
                      >
                        {uploading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <ImagePlus className="w-4 h-4 text-[#A6813B]" />
                        )}
                        Optional photo
                      </label>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-text" className="block text-xs uppercase tracking-wider text-[#5E564C] mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    id="rev-text"
                    required
                    rows={3}
                    maxLength={LIMITS.REVIEW_MAX}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share how the artwork or mural transformed your space…"
                    className={inputClass}
                  />
                </div>

                {error && <p className="text-sm text-[#8F2D1E]">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting || uploading}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Review
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
