export type ArtworkCategory =
  | 'Portraits'
  | 'Canvas Painting'
  | 'Wall Painting'
  | 'Murals'
  | 'Sketches'
  | 'Digital Art';

export const ARTWORK_CATEGORIES: ArtworkCategory[] = [
  'Portraits',
  'Canvas Painting',
  'Wall Painting',
  'Murals',
  'Sketches',
  'Digital Art',
];

export type GalleryFilter = 'All Artwork' | ArtworkCategory;

export type AspectRatioHint = 'landscape' | 'portrait' | 'square';

export type ServiceCategoryKey =
  | 'custom-artwork'
  | 'portrait-sketching'
  | 'wall-painting'
  | 'illustration-digital';

export type InquiryType = 'custom-art' | 'wall-painting' | 'contact';

export type InquiryStatus =
  | 'new'
  | 'reviewed'
  | 'quoted'
  | 'in-progress'
  | 'completed'
  | 'archived';

export type WallSetting = '' | 'Indoor' | 'Outdoor' | 'Both';

export interface Artwork {
  id: string;
  title: string;
  category: ArtworkCategory;
  description: string;
  medium?: string;
  dimensions?: string;
  year?: string;
  imageUrl: string;
  featured: boolean;
  showInInstagram: boolean;
  aspect: AspectRatioHint;
  displayOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceCategory {
  id: string;
  categoryKey: ServiceCategoryKey;
  categoryTitle: string;
  indexLabel: string;
  summary: string;
  description: string;
  imageUrl: string;
  items: string[];
  ctaLabel: string;
  inquiryType: 'custom-art' | 'wall-painting';
  displayOrder: number;
  updatedAt?: unknown;
}

export interface Testimonial {
  id: string;
  customerName: string;
  roleOrLocation?: string;
  review: string;
  rating: number;
  photoUrl?: string;
  projectType?: string;
  approved: boolean;
  createdAt?: unknown;
}

export interface Inquiry {
  id: string;
  type: InquiryType;
  status: InquiryStatus;
  customerName: string;
  email: string;
  whatsapp?: string;
  artService?: string;
  artworkSize?: string;
  preferredStyle?: string;
  budgetRange?: string;
  deliveryDate?: string;
  wallDimensions?: string;
  wallLocation?: string;
  wallSetting?: WallSetting;
  designPreference?: string;
  projectAddress?: string;
  preferredSchedule?: string;
  subject?: string;
  description: string;
  referenceImageUrl?: string;
  adminNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudioSettings {
  brandName: string;
  tagline: string;
  heroHeading: string;
  heroSubtitle: string;
  aboutHeading: string;
  aboutBody: string;
  whatsappNumber: string;
  email: string;
  instagramHandle: string;
  locationName: string;
  locationAddress: string;
  googleMapsQuery: string;
  studioHours: string;
  footerQuote: string;
  updatedAt?: unknown;
}

export type ActiveRoute = 'home' | 'privacy' | 'terms' | 'admin';
