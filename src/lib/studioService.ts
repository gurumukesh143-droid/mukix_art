import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  INITIAL_ARTWORKS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
  DEFAULT_STUDIO_SETTINGS,
} from '../data/seedData';
import {
  Artwork,
  Inquiry,
  InquiryStatus,
  ServiceCategory,
  StudioSettings,
  Testimonial,
} from '../types';
import { db, handleFirestoreError, OperationType } from './firebase';
import { LIMITS, makeSafeId, sanitizeText } from './validation';

// ---------------------------------------------------------------------------
// Public Catalog Reads (with graceful fallback to local studio seed data)
// ---------------------------------------------------------------------------
export async function fetchStudioData(): Promise<{
  settings: StudioSettings;
  artworks: Artwork[];
  services: ServiceCategory[];
  testimonials: Testimonial[];
  hasRemoteArtworks: boolean;
}> {
  const [settingsRes, artworksRes, servicesRes, testimonialsRes] = await Promise.allSettled([
    getDoc(doc(db, 'studioSettings', 'main')),
    getDocs(query(collection(db, 'artworks'), orderBy('displayOrder', 'asc'), limit(60))),
    getDocs(query(collection(db, 'services'), orderBy('displayOrder', 'asc'), limit(20))),
    getDocs(
      query(
        collection(db, 'testimonials'),
        where('approved', '==', true),
        limit(30),
      ),
    ),
  ]);

  let settings: StudioSettings = DEFAULT_STUDIO_SETTINGS;
  if (settingsRes.status === 'fulfilled' && settingsRes.value.exists()) {
    settings = { ...DEFAULT_STUDIO_SETTINGS, ...(settingsRes.value.data() as StudioSettings) };
  }

  let artworks: Artwork[] = INITIAL_ARTWORKS;
  let hasRemoteArtworks = false;
  if (artworksRes.status === 'fulfilled' && !artworksRes.value.empty) {
    artworks = artworksRes.value.docs.map((d) => ({
      ...(d.data() as Omit<Artwork, 'id'>),
      id: d.id,
    }));
    hasRemoteArtworks = true;
  }

  let services: ServiceCategory[] = INITIAL_SERVICES;
  if (servicesRes.status === 'fulfilled' && !servicesRes.value.empty) {
    services = servicesRes.value.docs.map((d) => ({
      ...(d.data() as Omit<ServiceCategory, 'id'>),
      id: d.id,
    }));
  }

  let testimonials: Testimonial[] = INITIAL_TESTIMONIALS;
  if (testimonialsRes.status === 'fulfilled' && !testimonialsRes.value.empty) {
    testimonials = testimonialsRes.value.docs.map((d) => ({
      ...(d.data() as Omit<Testimonial, 'id'>),
      id: d.id,
    }));
  }

  return { settings, artworks, services, testimonials, hasRemoteArtworks };
}

// ---------------------------------------------------------------------------
// Public Submissions (strictly validated against firebase-blueprint.json)
// ---------------------------------------------------------------------------
export async function submitInquiry(
  payload: Omit<Inquiry, 'id' | 'status' | 'adminNotes' | 'createdAt' | 'updatedAt'>,
): Promise<string> {
  const id = makeSafeId(payload.type === 'wall-painting' ? 'wall' : payload.type === 'custom-art' ? 'art' : 'msg');
  const path = `inquiries/${id}`;

  const data: Record<string, unknown> = {
    type: payload.type,
    status: 'new',
    customerName: sanitizeText(payload.customerName, LIMITS.CUSTOMER_NAME_MAX),
    email: sanitizeText(payload.email, LIMITS.EMAIL_MAX),
    whatsapp: sanitizeText(payload.whatsapp ?? '', LIMITS.WHATSAPP_MAX),
    artService: sanitizeText(payload.artService ?? '', LIMITS.SHORT_MAX),
    artworkSize: sanitizeText(payload.artworkSize ?? '', LIMITS.SHORT_MAX),
    preferredStyle: sanitizeText(payload.preferredStyle ?? '', LIMITS.SHORT_MAX),
    budgetRange: sanitizeText(payload.budgetRange ?? '', LIMITS.BUDGET_MAX),
    deliveryDate: sanitizeText(payload.deliveryDate ?? '', LIMITS.DATE_MAX),
    wallDimensions: sanitizeText(payload.wallDimensions ?? '', LIMITS.SHORT_MAX),
    wallLocation: sanitizeText(payload.wallLocation ?? '', LIMITS.SHORT_MAX),
    wallSetting: payload.wallSetting ?? '',
    designPreference: sanitizeText(payload.designPreference ?? '', LIMITS.PREF_MAX),
    projectAddress: sanitizeText(payload.projectAddress ?? '', LIMITS.ADDRESS_MAX),
    preferredSchedule: sanitizeText(payload.preferredSchedule ?? '', LIMITS.SHORT_MAX),
    subject: sanitizeText(payload.subject ?? '', LIMITS.SUBJECT_MAX),
    description: sanitizeText(payload.description, LIMITS.DESC_MAX),
    referenceImageUrl: sanitizeText(payload.referenceImageUrl ?? '', LIMITS.IMAGE_DATA_MAX),
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'inquiries', id), data);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitPublicTestimonial(input: {
  customerName: string;
  roleOrLocation?: string;
  review: string;
  rating: number;
  projectType?: string;
  photoUrl?: string;
}): Promise<string> {
  const id = makeSafeId('rev');
  const path = `testimonials/${id}`;
  const data = {
    customerName: sanitizeText(input.customerName, LIMITS.NAME_MAX),
    roleOrLocation: sanitizeText(input.roleOrLocation ?? '', LIMITS.NAME_MAX),
    review: sanitizeText(input.review, LIMITS.REVIEW_MAX),
    rating: Math.max(1, Math.min(5, Math.round(input.rating))),
    projectType: sanitizeText(input.projectType ?? '', LIMITS.NAME_MAX),
    photoUrl: sanitizeText(input.photoUrl ?? '', LIMITS.PHOTO_DATA_MAX),
    approved: false,
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'testimonials', id), data);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------------------------------------------------------------------------
// Admin Operations (Require verified admin session)
// ---------------------------------------------------------------------------
export async function fetchAllInquiriesAdmin(): Promise<Inquiry[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(100)),
    );
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Inquiry, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function updateInquiryStatusAdmin(
  id: string,
  status: InquiryStatus,
  adminNotes: string,
): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), {
      status,
      adminNotes: sanitizeText(adminNotes, LIMITS.NOTES_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryAdmin(id: string): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllTestimonialsAdmin(): Promise<Testimonial[]> {
  try {
    const snap = await getDocs(query(collection(db, 'testimonials'), limit(100)));
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Testimonial, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'testimonials');
  }
}

export async function saveTestimonialAdmin(
  item: Omit<Testimonial, 'id' | 'createdAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId ?? makeSafeId('rev');
  const path = `testimonials/${id}`;
  try {
    if (existingId) {
      await updateDoc(doc(db, 'testimonials', id), {
        customerName: sanitizeText(item.customerName, LIMITS.NAME_MAX),
        roleOrLocation: sanitizeText(item.roleOrLocation ?? '', LIMITS.NAME_MAX),
        review: sanitizeText(item.review, LIMITS.REVIEW_MAX),
        rating: Math.max(1, Math.min(5, Math.round(item.rating))),
        photoUrl: sanitizeText(item.photoUrl ?? '', LIMITS.PHOTO_DATA_MAX),
        projectType: sanitizeText(item.projectType ?? '', LIMITS.NAME_MAX),
        approved: Boolean(item.approved),
      });
    } else {
      await setDoc(doc(db, 'testimonials', id), {
        customerName: sanitizeText(item.customerName, LIMITS.NAME_MAX),
        roleOrLocation: sanitizeText(item.roleOrLocation ?? '', LIMITS.NAME_MAX),
        review: sanitizeText(item.review, LIMITS.REVIEW_MAX),
        rating: Math.max(1, Math.min(5, Math.round(item.rating))),
        photoUrl: sanitizeText(item.photoUrl ?? '', LIMITS.PHOTO_DATA_MAX),
        projectType: sanitizeText(item.projectType ?? '', LIMITS.NAME_MAX),
        approved: Boolean(item.approved),
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteTestimonialAdmin(id: string): Promise<void> {
  const path = `testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveArtworkAdmin(
  item: Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = existingId ?? makeSafeId('art');
  const path = `artworks/${id}`;
  const cleanPayload = {
    title: sanitizeText(item.title, LIMITS.TITLE_MAX),
    category: item.category,
    description: sanitizeText(item.description, LIMITS.ARTWORK_DESC_MAX),
    medium: sanitizeText(item.medium ?? '', LIMITS.SHORT_MAX),
    dimensions: sanitizeText(item.dimensions ?? '', 80),
    year: sanitizeText(item.year ?? '2026', 12),
    imageUrl: sanitizeText(item.imageUrl, LIMITS.IMAGE_DATA_MAX),
    featured: Boolean(item.featured),
    showInInstagram: Boolean(item.showInInstagram),
    aspect: item.aspect,
    displayOrder: Math.max(0, Math.min(10000, Number(item.displayOrder) || 0)),
    updatedAt: serverTimestamp(),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'artworks', id), cleanPayload);
    } else {
      await setDoc(doc(db, 'artworks', id), {
        ...cleanPayload,
        createdAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteArtworkAdmin(id: string): Promise<void> {
  const path = `artworks/${id}`;
  try {
    await deleteDoc(doc(db, 'artworks', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveServiceAdmin(service: ServiceCategory): Promise<void> {
  const path = `services/${service.id}`;
  try {
    await setDoc(
      doc(db, 'services', service.id),
      {
        categoryKey: service.categoryKey,
        categoryTitle: sanitizeText(service.categoryTitle, LIMITS.TITLE_MAX),
        indexLabel: sanitizeText(service.indexLabel, 10),
        summary: sanitizeText(service.summary, 600),
        description: sanitizeText(service.description, 1200),
        imageUrl: sanitizeText(service.imageUrl, LIMITS.IMAGE_DATA_MAX),
        items: service.items.map((s) => s.trim()).filter(Boolean).slice(0, LIMITS.SERVICE_ITEMS_MAX),
        ctaLabel: sanitizeText(service.ctaLabel, 80),
        inquiryType: service.inquiryType,
        displayOrder: Math.max(0, Math.min(100, Number(service.displayOrder) || 1)),
        updatedAt: serverTimestamp(),
      },
      { merge: false },
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveStudioSettingsAdmin(settings: StudioSettings): Promise<void> {
  const path = 'studioSettings/main';
  try {
    await setDoc(doc(db, 'studioSettings', 'main'), {
      brandName: sanitizeText(settings.brandName, 80),
      tagline: sanitizeText(settings.tagline, 160),
      heroHeading: sanitizeText(settings.heroHeading, 160),
      heroSubtitle: sanitizeText(settings.heroSubtitle, 300),
      aboutHeading: sanitizeText(settings.aboutHeading, 160),
      aboutBody: sanitizeText(settings.aboutBody, LIMITS.DESC_MAX),
      whatsappNumber: sanitizeText(settings.whatsappNumber, LIMITS.WHATSAPP_MAX),
      email: sanitizeText(settings.email, LIMITS.EMAIL_MAX),
      instagramHandle: sanitizeText(settings.instagramHandle, 60),
      locationName: sanitizeText(settings.locationName, 140),
      locationAddress: sanitizeText(settings.locationAddress, LIMITS.SETTINGS_ADDRESS_MAX),
      googleMapsQuery: sanitizeText(settings.googleMapsQuery, LIMITS.SETTINGS_ADDRESS_MAX),
      studioHours: sanitizeText(settings.studioHours, 160),
      footerQuote: sanitizeText(settings.footerQuote, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Seeds the studio's initial artworks, services, testimonials, and settings once
 * when explicitly triggered from the Admin Dashboard.
 */
export async function seedInitialStudioCatalogAdmin(): Promise<void> {
  const batch = writeBatch(db);
  INITIAL_ARTWORKS.forEach((art) => {
    const { id, ...rest } = art;
    batch.set(doc(db, 'artworks', id), {
      ...rest,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });
  INITIAL_SERVICES.forEach((svc) => {
    const { id, ...rest } = svc;
    batch.set(doc(db, 'services', id), {
      ...rest,
      updatedAt: serverTimestamp(),
    });
  });
  INITIAL_TESTIMONIALS.forEach((test) => {
    const { id, ...rest } = test;
    batch.set(doc(db, 'testimonials', id), {
      ...rest,
      createdAt: serverTimestamp(),
    });
  });
  batch.set(doc(db, 'studioSettings', 'main'), {
    ...DEFAULT_STUDIO_SETTINGS,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}
