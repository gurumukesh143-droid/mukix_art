import React, { useEffect, useRef, useState } from 'react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  Database,
  ImagePlus,
  Loader2,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  googleProvider,
  isVerifiedOwner,
} from '../lib/firebase';
import { processImageUpload } from '../lib/imageUpload';
import {
  deleteArtworkAdmin,
  deleteInquiryAdmin,
  deleteTestimonialAdmin,
  fetchAllInquiriesAdmin,
  fetchAllTestimonialsAdmin,
  saveArtworkAdmin,
  saveServiceAdmin,
  saveStudioSettingsAdmin,
  saveTestimonialAdmin,
  seedInitialStudioCatalogAdmin,
  updateInquiryStatusAdmin,
} from '../lib/studioService';
import { formatWhatsAppUrl, LIMITS } from '../lib/validation';
import {
  ARTWORK_CATEGORIES,
  Artwork,
  ArtworkCategory,
  AspectRatioHint,
  Inquiry,
  InquiryStatus,
  ServiceCategory,
  StudioSettings,
  Testimonial,
} from '../types';
import { SafeImage } from './SafeImage';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
  settings: StudioSettings;
  artworks: Artwork[];
  services: ServiceCategory[];
  hasRemoteArtworks: boolean;
  onRefreshPublic: () => Promise<void>;
  onBack: () => void;
}

type TabKey = 'inquiries' | 'portfolio' | 'services' | 'reviews' | 'settings';

const STATUS_OPTIONS: InquiryStatus[] = [
  'new',
  'reviewed',
  'quoted',
  'in-progress',
  'completed',
  'archived',
];

export function AdminDashboard({
  user,
  authReady,
  settings,
  artworks,
  services,
  hasRemoteArtworks,
  onRefreshPublic,
  onBack,
}: AdminDashboardProps): React.ReactElement {
  const [tab, setTab] = useState<TabKey>('inquiries');
  const [authError, setAuthError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  // Data
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<'all' | Inquiry['type']>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>('new');

  const [adminReviews, setAdminReviews] = useState<Testimonial[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);

  // Artwork Form
  const artFileRef = useRef<HTMLInputElement>(null);
  const [editingArtworkId, setEditingArtworkId] = useState<string | null>(null);
  const [artTitle, setArtTitle] = useState('');
  const [artCategory, setArtCategory] = useState<ArtworkCategory>('Canvas Painting');
  const [artDescription, setArtDescription] = useState('');
  const [artMedium, setArtMedium] = useState('');
  const [artDimensions, setArtDimensions] = useState('');
  const [artYear, setArtYear] = useState('2026');
  const [artImageUrl, setArtImageUrl] = useState('');
  const [artAspect, setArtAspect] = useState<AspectRatioHint>('landscape');
  const [artFeatured, setArtFeatured] = useState(true);
  const [artInstagram, setArtInstagram] = useState(true);
  const [artOrder, setArtOrder] = useState(artworks.length + 1);
  const [uploadingArt, setUploadingArt] = useState(false);

  // Service Editing
  const [serviceDrafts, setServiceDrafts] = useState<ServiceCategory[]>(services);

  // Review Form
  const [newRevName, setNewRevName] = useState('');
  const [newRevRole, setNewRevRole] = useState('');
  const [newRevText, setNewRevText] = useState('');
  const [newRevRating, setNewRevRating] = useState(5);

  // Settings Draft
  const [settingsDraft, setSettingsDraft] = useState<StudioSettings>(settings);

  const authorized = isVerifiedOwner(user);

  useEffect(() => {
    setServiceDrafts(services);
  }, [services]);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3500);
  };

  const loadProtectedData = async () => {
    if (!authorized) return;
    setLoadingAdminData(true);
    try {
      const [inqList, revList] = await Promise.all([
        fetchAllInquiriesAdmin(),
        fetchAllTestimonialsAdmin(),
      ]);
      setInquiries(inqList);
      setAdminReviews(revList);
    } catch {
      setAuthError('Could not load protected studio records. Ensure rules are deployed.');
    } finally {
      setLoadingAdminData(false);
    }
  };

  useEffect(() => {
    if (authReady && authorized) {
      void loadProtectedData();
    }
  }, [authReady, authorized]);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in was cancelled or failed.');
    }
  };

  const handleSeedCatalog = async () => {
    setBusy(true);
    setAuthError('');
    try {
      await seedInitialStudioCatalogAdmin();
      await onRefreshPublic();
      await loadProtectedData();
      showNotice('Initial studio catalog, services, reviews, and settings saved to Firestore.');
    } catch {
      setAuthError('Failed to initialize catalog in Firestore.');
    } finally {
      setBusy(false);
    }
  };

  const handleArtFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingArt(true);
    try {
      const res = await processImageUpload(file, 'artworks', LIMITS.IMAGE_DATA_MAX);
      setArtImageUrl(res.url);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingArt(false);
      if (artFileRef.current) artFileRef.current.value = '';
    }
  };

  const resetArtworkForm = () => {
    setEditingArtworkId(null);
    setArtTitle('');
    setArtCategory('Canvas Painting');
    setArtDescription('');
    setArtMedium('');
    setArtDimensions('');
    setArtYear('2026');
    setArtImageUrl('');
    setArtAspect('landscape');
    setArtFeatured(true);
    setArtInstagram(true);
    setArtOrder(artworks.length + 1);
  };

  const startEditArtwork = (art: Artwork) => {
    setEditingArtworkId(art.id);
    setArtTitle(art.title);
    setArtCategory(art.category);
    setArtDescription(art.description);
    setArtMedium(art.medium || '');
    setArtDimensions(art.dimensions || '');
    setArtYear(art.year || '2026');
    setArtImageUrl(art.imageUrl);
    setArtAspect(art.aspect);
    setArtFeatured(art.featured);
    setArtInstagram(art.showInInstagram);
    setArtOrder(art.displayOrder);
  };

  const handleSaveArtwork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artImageUrl.trim()) {
      setAuthError('Please enter a title and upload or paste an image URL.');
      return;
    }
    setBusy(true);
    setAuthError('');
    try {
      await saveArtworkAdmin(
        {
          title: artTitle,
          category: artCategory,
          description: artDescription || `${artCategory} piece by MUKIX_ART.`,
          medium: artMedium,
          dimensions: artDimensions,
          year: artYear,
          imageUrl: artImageUrl,
          featured: artFeatured,
          showInInstagram: artInstagram,
          aspect: artAspect,
          displayOrder: artOrder,
        },
        editingArtworkId ?? undefined,
      );
      await onRefreshPublic();
      resetArtworkForm();
      showNotice(editingArtworkId ? 'Artwork updated.' : 'Artwork added to gallery.');
    } catch {
      setAuthError('Could not save artwork.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArtwork = async (id: string) => {
    setBusy(true);
    try {
      await deleteArtworkAdmin(id);
      await onRefreshPublic();
      showNotice('Artwork removed.');
    } catch {
      setAuthError('Could not delete artwork.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveInquiryUpdate = async () => {
    if (!selectedInquiry) return;
    setBusy(true);
    try {
      await updateInquiryStatusAdmin(selectedInquiry.id, statusDraft, noteDraft);
      setInquiries((prev) =>
        prev.map((i) =>
          i.id === selectedInquiry.id ? { ...i, status: statusDraft, adminNotes: noteDraft } : i,
        ),
      );
      setSelectedInquiry((prev) =>
        prev ? { ...prev, status: statusDraft, adminNotes: noteDraft } : null,
      );
      showNotice('Inquiry status and notes updated.');
    } catch {
      setAuthError('Could not update inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setBusy(true);
    try {
      await deleteInquiryAdmin(id);
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
      showNotice('Inquiry deleted.');
    } catch {
      setAuthError('Could not delete inquiry.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveService = async (service: ServiceCategory) => {
    setBusy(true);
    try {
      await saveServiceAdmin(service);
      await onRefreshPublic();
      showNotice(`Saved ${service.categoryTitle}.`);
    } catch {
      setAuthError('Could not save service.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRevName.trim() || newRevText.trim().length < 10) return;
    setBusy(true);
    try {
      await saveTestimonialAdmin({
        customerName: newRevName,
        roleOrLocation: newRevRole,
        review: newRevText,
        rating: newRevRating,
        approved: true,
      });
      setNewRevName('');
      setNewRevRole('');
      setNewRevText('');
      setNewRevRating(5);
      await loadProtectedData();
      await onRefreshPublic();
      showNotice('Review added and published.');
    } catch {
      setAuthError('Could not save review.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleApprove = async (rev: Testimonial) => {
    setBusy(true);
    try {
      await saveTestimonialAdmin({ ...rev, approved: !rev.approved }, rev.id);
      await loadProtectedData();
      await onRefreshPublic();
      showNotice(!rev.approved ? 'Review approved & published.' : 'Review hidden from public view.');
    } catch {
      setAuthError('Could not update review.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveStudioSettingsAdmin(settingsDraft);
      await onRefreshPublic();
      showNotice('Studio details, contact channels, and map location saved.');
    } catch {
      setAuthError('Could not save studio settings.');
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    'w-full bg-white border border-[#141311]/15 px-3.5 py-2.5 text-sm text-[#141311] focus:outline-none focus:border-[#A6813B]';
  const labelClass = 'block text-[11px] font-medium tracking-[0.1em] uppercase text-[#5E564C] mb-1.5';

  if (!authReady) {
    return (
      <main className="pt-28 pb-24 min-h-[75vh] flex items-center justify-center bg-[#FAF9F6]">
        <Loader2 className="w-6 h-6 animate-spin text-[#A6813B]" />
      </main>
    );
  }

  if (!authorized) {
    return (
      <main className="pt-28 pb-24 min-h-[75vh] bg-[#FAF9F6] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white hairline-all p-8 sm:p-10 space-y-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#786F64] hover:text-[#141311] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Studio
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#A6813B] mb-2">Studio CMS</p>
            <h1 className="font-serif text-3xl text-[#141311] mb-2">MUKIX_ART Admin Sign-In</h1>
            <p className="text-sm text-[#5E564C] leading-relaxed">
              Sign in with the verified studio owner Google account ({BOOTSTRAPPED_ADMIN_EMAIL})
              to manage inquiries, gallery artworks, services, reviews, and studio location.
            </p>
          </div>
          {user && !authorized && (
            <div className="text-xs text-[#8F2D1E] bg-[#FDF2F0] border border-[#8F2D1E]/20 p-3 space-y-2">
              <p>
                Signed in as <strong>{user.email}</strong>, which is not authorized as a studio
                admin.
              </p>
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="underline font-medium cursor-pointer"
              >
                Sign out and switch account
              </button>
            </div>
          )}
          {authError && <p className="text-xs text-[#8F2D1E]">{authError}</p>}
          <button
            type="button"
            onClick={handleSignIn}
            className="w-full py-3.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] transition-colors cursor-pointer"
          >
            Continue with Google
          </button>
        </div>
      </main>
    );
  }

  const filteredInquiries =
    inquiryFilter === 'all' ? inquiries : inquiries.filter((i) => i.type === inquiryFilter);

  return (
    <main className="pt-24 pb-24 min-h-screen bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Admin Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 hairline-b mb-8">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#786F64] hover:text-[#141311] mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Website
            </button>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#141311]">
              Studio Admin Dashboard
            </h1>
            <p className="text-xs text-[#786F64] mt-1">
              Signed in as {user?.email} &middot; {inquiries.length} inquiries &middot;{' '}
              {artworks.length} gallery pieces
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {!hasRemoteArtworks && (
              <button
                type="button"
                disabled={busy}
                onClick={handleSeedCatalog}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#A6813B] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#876629] disabled:opacity-60 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                Initialize Studio Catalog
              </button>
            )}
            <button
              type="button"
              onClick={() => void signOut(auth)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141311]/20 text-[#141311] text-xs font-medium tracking-[0.12em] uppercase hover:border-[#141311] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {notice && (
          <div className="mb-6 bg-[#F3EBD8] border border-[#A6813B]/40 text-[#141311] px-4 py-3 text-sm flex items-center gap-2">
            <Check className="w-4 h-4 text-[#A6813B]" />
            {notice}
          </div>
        )}
        {authError && (
          <div className="mb-6 bg-[#FDF2F0] border border-[#8F2D1E]/30 text-[#8F2D1E] px-4 py-3 text-sm flex items-center justify-between">
            <span>{authError}</span>
            <button type="button" onClick={() => setAuthError('')} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 hairline-b pb-3">
          {(
            [
              { key: 'inquiries', label: `Inquiries (${inquiries.length})` },
              { key: 'portfolio', label: `Portfolio (${artworks.length})` },
              { key: 'services', label: 'Services' },
              { key: 'reviews', label: `Reviews (${adminReviews.length})` },
              { key: 'settings', label: 'Studio & Maps' },
            ] as { key: TabKey; label: string }[]
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                tab === t.key
                  ? 'bg-[#141311] text-[#FAF9F6]'
                  : 'bg-[#F3EFE7] text-[#5E564C] hover:text-[#141311]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: INQUIRIES */}
        {tab === 'inquiries' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'custom-art', 'wall-painting', 'contact'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setInquiryFilter(f)}
                  className={`px-3.5 py-1.5 text-xs capitalize border cursor-pointer ${
                    inquiryFilter === f
                      ? 'border-[#A6813B] bg-[#F3EBD8] text-[#141311]'
                      : 'border-[#141311]/15 text-[#5E564C]'
                  }`}
                >
                  {f === 'all' ? 'All Requests' : f.replace('-', ' ')}
                </button>
              ))}
            </div>

            {loadingAdminData ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-[#A6813B]" />
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="p-12 bg-[#F3EFE7]/60 text-center text-sm text-[#5E564C]">
                No inquiries received in this category yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 space-y-3">
                  {filteredInquiries.map((inq) => (
                    <button
                      key={inq.id}
                      type="button"
                      onClick={() => {
                        setSelectedInquiry(inq);
                        setStatusDraft(inq.status);
                        setNoteDraft(inq.adminNotes || '');
                      }}
                      className={`w-full text-left p-4 hairline-all transition-colors cursor-pointer ${
                        selectedInquiry?.id === inq.id
                          ? 'bg-[#F3EBD8] border-[#A6813B]'
                          : 'bg-white hover:bg-[#F3EFE7]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#786F64] mb-1">
                        <span className="uppercase tracking-wider">{inq.type.replace('-', ' ')}</span>
                        <span className="font-medium text-[#A6813B] uppercase">{inq.status}</span>
                      </div>
                      <p className="font-serif text-xl text-[#141311]">{inq.customerName}</p>
                      <p className="text-xs text-[#5E564C] truncate mt-0.5">
                        {inq.artService || inq.subject || inq.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-7">
                  {selectedInquiry ? (
                    <div className="bg-white hairline-all p-6 sm:p-8 space-y-6">
                      <div className="flex items-start justify-between gap-4 hairline-b pb-4">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-[#A6813B]">
                            {selectedInquiry.type.replace('-', ' ')} &middot; {selectedInquiry.id}
                          </p>
                          <h2 className="font-serif text-3xl text-[#141311]">
                            {selectedInquiry.customerName}
                          </h2>
                          <p className="text-sm text-[#5E564C]">{selectedInquiry.email}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                          aria-label="Delete inquiry"
                          className="p-2 text-[#8F2D1E] hover:bg-[#FDF2F0] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                        {selectedInquiry.whatsapp && (
                          <div>
                            <dt className="text-xs text-[#786F64]">WhatsApp</dt>
                            <dd className="tabular-nums text-[#141311]">{selectedInquiry.whatsapp}</dd>
                          </div>
                        )}
                        {selectedInquiry.artService && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Service</dt>
                            <dd className="text-[#141311]">{selectedInquiry.artService}</dd>
                          </div>
                        )}
                        {selectedInquiry.artworkSize && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Size</dt>
                            <dd className="text-[#141311]">{selectedInquiry.artworkSize}</dd>
                          </div>
                        )}
                        {selectedInquiry.preferredStyle && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Style</dt>
                            <dd className="text-[#141311]">{selectedInquiry.preferredStyle}</dd>
                          </div>
                        )}
                        {selectedInquiry.budgetRange && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Budget</dt>
                            <dd className="text-[#141311]">{selectedInquiry.budgetRange}</dd>
                          </div>
                        )}
                        {selectedInquiry.deliveryDate && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Delivery Date</dt>
                            <dd className="tabular-nums text-[#141311]">{selectedInquiry.deliveryDate}</dd>
                          </div>
                        )}
                        {selectedInquiry.wallDimensions && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Wall Dimensions</dt>
                            <dd className="text-[#141311]">{selectedInquiry.wallDimensions}</dd>
                          </div>
                        )}
                        {selectedInquiry.wallLocation && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Wall Location / Setting</dt>
                            <dd className="text-[#141311]">
                              {selectedInquiry.wallLocation}
                              {selectedInquiry.wallSetting ? ` · ${selectedInquiry.wallSetting}` : ''}
                            </dd>
                          </div>
                        )}
                        {selectedInquiry.designPreference && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Design Preference</dt>
                            <dd className="text-[#141311]">{selectedInquiry.designPreference}</dd>
                          </div>
                        )}
                        {selectedInquiry.projectAddress && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Project Address</dt>
                            <dd className="text-[#141311]">{selectedInquiry.projectAddress}</dd>
                          </div>
                        )}
                        {selectedInquiry.preferredSchedule && (
                          <div>
                            <dt className="text-xs text-[#786F64]">Preferred Schedule</dt>
                            <dd className="text-[#141311]">{selectedInquiry.preferredSchedule}</dd>
                          </div>
                        )}
                      </dl>

                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#786F64] mb-1.5">
                          Project Description
                        </p>
                        <p className="text-sm text-[#141311] leading-relaxed bg-[#FAF9F6] p-4 border border-[#141311]/10">
                          {selectedInquiry.description}
                        </p>
                      </div>

                      {selectedInquiry.referenceImageUrl && (
                        <div>
                          <p className="text-xs uppercase tracking-wider text-[#786F64] mb-2">
                            Reference Photograph
                          </p>
                          <img
                            src={selectedInquiry.referenceImageUrl}
                            alt="Customer uploaded reference"
                            className="max-h-64 border border-[#141311]/10 bg-[#F3EFE7] object-contain"
                          />
                        </div>
                      )}

                      <div className="pt-4 hairline-t space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="inq-status" className={labelClass}>
                              Status
                            </label>
                            <select
                              id="inq-status"
                              value={statusDraft}
                              onChange={(e) => setStatusDraft(e.target.value as InquiryStatus)}
                              className={inputClass}
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div>
                          <label htmlFor="inq-notes" className={labelClass}>
                            Private Admin Notes
                          </label>
                          <textarea
                            id="inq-notes"
                            rows={3}
                            maxLength={LIMITS.NOTES_MAX}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            placeholder="Quote amount, mockup notes, follow-up date…"
                            className={inputClass}
                          />
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={handleSaveInquiryUpdate}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141311] text-[#FAF9F6] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#A6813B] cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Save Update
                          </button>
                          {selectedInquiry.whatsapp && (
                            <a
                              href={formatWhatsAppUrl(
                                selectedInquiry.whatsapp,
                                `Hello ${selectedInquiry.customerName}, thank you for contacting MUKIX_ART regarding your ${selectedInquiry.artService || 'art'} inquiry.`,
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#141311]/25 text-[#141311] text-xs font-medium tracking-[0.12em] uppercase hover:border-[#141311]"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              Reply on WhatsApp
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-12 bg-[#F3EFE7]/50 text-center text-sm text-[#5E564C]">
                      Select an inquiry from the list to view full details, reference photos, and
                      reply.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PORTFOLIO */}
        {tab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form onSubmit={handleSaveArtwork} className="lg:col-span-5 bg-white hairline-all p-6 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#141311]">
                  {editingArtworkId ? 'Edit Artwork' : 'Add New Artwork'}
                </h2>
                {editingArtworkId && (
                  <button
                    type="button"
                    onClick={resetArtworkForm}
                    className="text-xs text-[#786F64] underline cursor-pointer"
                  >
                    Cancel edit
                  </button>
                )}
              </div>

              <div>
                <label className={labelClass}>Title *</label>
                <input
                  type="text"
                  required
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  className={inputClass}
                  placeholder="Artwork title"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={artCategory}
                    onChange={(e) => setArtCategory(e.target.value as ArtworkCategory)}
                    className={inputClass}
                  >
                    {ARTWORK_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Aspect</label>
                  <select
                    value={artAspect}
                    onChange={(e) => setArtAspect(e.target.value as AspectRatioHint)}
                    className={inputClass}
                  >
                    <option value="landscape">Landscape</option>
                    <option value="portrait">Portrait</option>
                    <option value="square">Square</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelClass}>Dimensions</label>
                  <input
                    type="text"
                    value={artDimensions}
                    onChange={(e) => setArtDimensions(e.target.value)}
                    placeholder="24×36 in"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Year</label>
                  <input
                    type="text"
                    value={artYear}
                    onChange={(e) => setArtYear(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Order</label>
                  <input
                    type="number"
                    min={0}
                    value={artOrder}
                    onChange={(e) => setArtOrder(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Medium</label>
                <input
                  type="text"
                  value={artMedium}
                  onChange={(e) => setArtMedium(e.target.value)}
                  placeholder="Acrylic & gold leaf on linen"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Artwork Image *</label>
                <input
                  ref={artFileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleArtFile}
                  className="sr-only"
                  id="admin-art-upload"
                />
                <div className="space-y-2">
                  <label
                    htmlFor="admin-art-upload"
                    className="flex items-center justify-center gap-2 py-3 border border-dashed border-[#141311]/25 hover:border-[#A6813B] text-xs text-[#5E564C] cursor-pointer"
                  >
                    {uploadingArt ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#A6813B]" />
                    ) : (
                      <ImagePlus className="w-4 h-4 text-[#A6813B]" />
                    )}
                    {uploadingArt ? 'Uploading & optimizing…' : 'Upload Artwork Photo'}
                  </label>
                  <input
                    type="text"
                    value={artImageUrl.startsWith('data:') ? '' : artImageUrl}
                    onChange={(e) => setArtImageUrl(e.target.value)}
                    placeholder="Or paste HTTPS image URL"
                    className={inputClass}
                  />
                  {artImageUrl && (
                    <img
                      src={artImageUrl}
                      alt="Artwork preview"
                      className="w-full h-36 object-cover bg-[#EFEAE1]"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  rows={3}
                  value={artDescription}
                  onChange={(e) => setArtDescription(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-wrap gap-5 text-xs text-[#141311]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={artFeatured}
                    onChange={(e) => setArtFeatured(e.target.checked)}
                  />
                  Featured on Homepage
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={artInstagram}
                    onChange={(e) => setArtInstagram(e.target.checked)}
                  />
                  Show in Instagram Strip
                </label>
              </div>

              <button
                type="submit"
                disabled={busy || uploadingArt}
                className="w-full py-3 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] cursor-pointer"
              >
                {editingArtworkId ? 'Update Artwork' : 'Add to Portfolio'}
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
              {artworks.map((art) => (
                <div key={art.id} className="bg-white hairline-all p-3 flex flex-col gap-3">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
                    <SafeImage
                      src={art.imageUrl}
                      alt={art.title}
                      fallbackTitle={art.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-[#A6813B]">
                        {art.category}
                      </p>
                      <p className="font-serif text-lg text-[#141311] truncate">{art.title}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditArtwork(art)}
                        aria-label={`Edit ${art.title}`}
                        className="p-2 text-[#5E564C] hover:text-[#141311] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteArtwork(art.id)}
                        aria-label={`Delete ${art.title}`}
                        className="p-2 text-[#8F2D1E] hover:bg-[#FDF2F0] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {tab === 'services' && (
          <div className="space-y-6">
            {serviceDrafts.map((svc, idx) => (
              <div key={svc.id} className="bg-white hairline-all p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl text-[#141311]">
                    {svc.indexLabel}. {svc.categoryTitle}
                  </h2>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSaveService(svc)}
                    className="inline-flex items-center gap-2 px-5 py-2 bg-[#141311] text-[#FAF9F6] text-xs uppercase tracking-[0.12em] hover:bg-[#A6813B] cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Service
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Category Title</label>
                    <input
                      type="text"
                      value={svc.categoryTitle}
                      onChange={(e) => {
                        const copy = [...serviceDrafts];
                        copy[idx] = { ...svc, categoryTitle: e.target.value };
                        setServiceDrafts(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>CTA Button Label</label>
                    <input
                      type="text"
                      value={svc.ctaLabel}
                      onChange={(e) => {
                        const copy = [...serviceDrafts];
                        copy[idx] = { ...svc, ctaLabel: e.target.value };
                        setServiceDrafts(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={2}
                      value={svc.description}
                      onChange={(e) => {
                        const copy = [...serviceDrafts];
                        copy[idx] = { ...svc, description: e.target.value };
                        setServiceDrafts(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Service Items (one per line)</label>
                    <textarea
                      rows={4}
                      value={svc.items.join('\n')}
                      onChange={(e) => {
                        const copy = [...serviceDrafts];
                        copy[idx] = {
                          ...svc,
                          items: e.target.value.split('\n').slice(0, LIMITS.SERVICE_ITEMS_MAX),
                        };
                        setServiceDrafts(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: REVIEWS */}
        {tab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form onSubmit={handleAddReview} className="lg:col-span-5 bg-white hairline-all p-6 space-y-4 h-fit">
              <h2 className="font-serif text-2xl text-[#141311]">Add Testimonial</h2>
              <div>
                <label className={labelClass}>Customer Name *</label>
                <input
                  type="text"
                  required
                  value={newRevName}
                  onChange={(e) => setNewRevName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Role / Location</label>
                <input
                  type="text"
                  value={newRevRole}
                  onChange={(e) => setNewRevRole(e.target.value)}
                  placeholder="Homeowner · Mumbai"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Rating (1–5)</label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={newRevRating}
                  onChange={(e) => setNewRevRating(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Review *</label>
                <textarea
                  rows={3}
                  required
                  value={newRevText}
                  onChange={(e) => setNewRevText(e.target.value)}
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#141311] text-[#FAF9F6] text-xs uppercase tracking-[0.14em] hover:bg-[#A6813B] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Publish Review
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {adminReviews.length === 0 ? (
                <div className="p-8 bg-[#F3EFE7]/60 text-sm text-[#5E564C]">
                  No testimonials in Firestore yet. Click &ldquo;Initialize Studio Catalog&rdquo; or
                  add one on the left.
                </div>
              ) : (
                adminReviews.map((rev) => (
                  <div key={rev.id} className="bg-white hairline-all p-5 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-0.5 text-[#A6813B]">
                          <Star className="w-3.5 h-3.5 fill-[#A6813B]" />
                          {rev.rating}
                        </span>
                        <span className="uppercase tracking-wider text-[#786F64]">
                          {rev.approved ? 'Published' : 'Pending Approval'}
                        </span>
                      </div>
                      <p className="font-serif text-xl text-[#141311]">{rev.customerName}</p>
                      <p className="text-sm text-[#5E564C]">&ldquo;{rev.review}&rdquo;</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleApprove(rev)}
                        className="px-3 py-1.5 border border-[#141311]/20 text-xs hover:border-[#A6813B] cursor-pointer"
                      >
                        {rev.approved ? 'Hide' : 'Approve'}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteTestimonialAdmin(rev.id);
                          await loadProtectedData();
                          await onRefreshPublic();
                        }}
                        className="px-3 py-1.5 text-xs text-[#8F2D1E] hover:bg-[#FDF2F0] cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: STUDIO & MAPS */}
        {tab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="max-w-3xl bg-white hairline-all p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl text-[#141311]">
              Studio Content, Contact &amp; Google Maps Location
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Brand Name</label>
                <input
                  type="text"
                  value={settingsDraft.brandName}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, brandName: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Instagram Handle</label>
                <input
                  type="text"
                  value={settingsDraft.instagramHandle}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, instagramHandle: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>WhatsApp Number</label>
                <input
                  type="text"
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={settingsDraft.email}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Tagline</label>
                <input
                  type="text"
                  value={settingsDraft.tagline}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, tagline: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Hero Heading</label>
                <input
                  type="text"
                  value={settingsDraft.heroHeading}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroHeading: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Hero Subtitle</label>
                <input
                  type="text"
                  value={settingsDraft.heroSubtitle}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroSubtitle: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>About Heading</label>
                <input
                  type="text"
                  value={settingsDraft.aboutHeading}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, aboutHeading: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>About Body</label>
                <textarea
                  rows={4}
                  value={settingsDraft.aboutBody}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, aboutBody: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Business Location Title</label>
                <input
                  type="text"
                  value={settingsDraft.locationName}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, locationName: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Studio Hours</label>
                <input
                  type="text"
                  value={settingsDraft.studioHours}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, studioHours: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Editable Street Address</label>
                <input
                  type="text"
                  value={settingsDraft.locationAddress}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, locationAddress: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Google Maps Location Query (enables live map embed on Contact section)
                </label>
                <input
                  type="text"
                  value={settingsDraft.googleMapsQuery}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, googleMapsQuery: e.target.value })
                  }
                  placeholder="e.g., Bhubaneswar, Odisha, India"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Footer Quote</label>
                <input
                  type="text"
                  value={settingsDraft.footerQuote}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, footerQuote: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#141311] text-[#FAF9F6] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#A6813B] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Studio Settings
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
