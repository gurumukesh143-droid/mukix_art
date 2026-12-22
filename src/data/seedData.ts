import { Artwork, ServiceCategory, StudioSettings, Testimonial } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_studio_mural_1797932419869.jpg';
export const CANVAS_IMAGE = '/src/assets/images/service_canvas_art_1797932419722.jpg';
export const PORTRAIT_IMAGE = '/src/assets/images/service_portrait_sketch_1797932418493.jpg';
export const MURAL_IMAGE = '/src/assets/images/service_wall_mural_1797932418955.jpg';
export const DIGITAL_IMAGE = '/src/assets/images/service_digital_art_1797932418995.jpg';
export const BEDROOM_MURAL_IMAGE = '/src/assets/images/gallery_living_mural_1797932417849.jpg';

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  brandName: 'MUKIX_ART',
  tagline: 'A new beginning, a new creative space!.',
  heroHeading: 'Art That Brings Your Imagination to Life.',
  heroSubtitle:
    'Custom Artwork, Portraits, Illustrations & Professional Wall Painting Services.',
  aboutHeading: 'Every Wall Has a Story. Every Artwork Has an Emotion.',
  aboutBody:
    'MUKIX_ART is a bespoke creative art studio dedicated to turning blank canvases and architectural walls into timeless visual experiences. From deeply personal charcoal portraits and museum-grade oil and acrylic paintings to full-scale residential, cafe, and commercial murals, every piece is conceived and hand-crafted to reflect your individuality and space. We unite fine-art discipline, archival materials, honest originality, and attentive collaboration — ensuring every client receives artwork that feels unmistakably theirs.',
  whatsappNumber: '7008193931',
  email: 'mukeshguru124@gmail.com',
  instagramHandle: '@mukix_art',
  locationName: 'MUKIX_ART Studio',
  locationAddress: 'Available for on-site wall painting & worldwide custom artwork shipping.',
  googleMapsQuery: '',
  studioHours: 'Mon – Sat · 10:00 AM – 7:00 PM',
  footerQuote: 'Making Spaces Beautiful, One Artwork at a Time.',
};

export const INITIAL_SERVICES: ServiceCategory[] = [
  {
    id: 'service_custom_artwork',
    categoryKey: 'custom-artwork',
    categoryTitle: 'Custom Artwork',
    indexLabel: '01',
    summary:
      'Original hand-painted canvases tailored to your interior palette, architectural scale, and emotional mood.',
    description:
      'Each painting is built with archival pigments, gessoed linen or heavy cotton canvas, and protective varnish. Whether anchoring a minimalist living room or defining a hotel lobby, we collaborate on color studies before the first brushstroke.',
    imageUrl: CANVAS_IMAGE,
    items: [
      'Custom Canvas Painting',
      'Acrylic Painting',
      'Oil Painting',
      'Watercolour Painting',
      'Abstract Art',
      'Modern Art',
      'Landscape Painting',
      'Decorative Art',
    ],
    ctaLabel: 'Request Custom Quote',
    inquiryType: 'custom-art',
    displayOrder: 1,
  },
  {
    id: 'service_portrait_sketching',
    categoryKey: 'portrait-sketching',
    categoryTitle: 'Portrait & Sketching',
    indexLabel: '02',
    summary:
      'Lifelike graphite, charcoal, and painted portraits crafted from cherished photographs to preserve timeless memories.',
    description:
      'Focusing on expressive light, subtle likeness, and heirloom cotton paper, our portraits celebrate loved ones, weddings, anniversaries, and family milestones with quiet gallery presence.',
    imageUrl: PORTRAIT_IMAGE,
    items: [
      'Realistic Portrait Drawing',
      'Pencil Sketch',
      'Charcoal Sketch',
      'Couple Portrait',
      'Family Portrait',
      'Custom Photo-to-Art',
      'Digital Portrait',
    ],
    ctaLabel: 'Commission a Portrait',
    inquiryType: 'custom-art',
    displayOrder: 2,
  },
  {
    id: 'service_wall_painting',
    categoryKey: 'wall-painting',
    categoryTitle: 'Wall Painting & Murals',
    indexLabel: '03',
    summary:
      'Transform homes, bedrooms, cafes, offices, and commercial interiors with bespoke hand-painted murals and 3D wall textures.',
    description:
      'We handle surface preparation, scale mockups, low-VOC architectural paints, gold-leaf accents, and durable matte sealing — turning everyday rooms into signature environments.',
    imageUrl: MURAL_IMAGE,
    items: [
      'Home Wall Painting',
      'Bedroom Wall Art',
      'Living Room Wall Design',
      'Kids Room Wall Painting',
      'Office Wall Painting',
      'Shop & Commercial Wall Art',
      'Restaurant & Cafe Wall Painting',
      '3D Wall Art',
      'Traditional & Modern Murals',
      'Custom Decorative Wall Designs',
    ],
    ctaLabel: 'Book Wall Consultation',
    inquiryType: 'wall-painting',
    displayOrder: 3,
  },
  {
    id: 'service_illustration_digital',
    categoryKey: 'illustration-digital',
    categoryTitle: 'Illustration & Digital Art',
    indexLabel: '04',
    summary:
      'Contemporary vector illustrations, brand artwork, posters, and editorial visuals crafted with an artist’s eye.',
    description:
      'Designed for print, packaging, digital campaigns, and personal collections, our digital studio blends traditional compositional craft with crisp modern precision.',
    imageUrl: DIGITAL_IMAGE,
    items: [
      'Digital Illustration',
      'Character Illustration',
      'Custom Logo Illustration',
      'Creative Poster Design',
      'Social Media Artwork',
      'Custom Graphic Art',
    ],
    ctaLabel: 'Start Digital Project',
    inquiryType: 'custom-art',
    displayOrder: 4,
  },
];

export const INITIAL_ARTWORKS: Artwork[] = [
  {
    id: 'art_aurum_horizon',
    title: 'Aurum Monolith Mural',
    category: 'Murals',
    description:
      'Monumental textured plaster mural finished with charcoal ink washes, warm limestone beige, and burnished 22k-tone gold leaf accents for a sunlit contemporary residence.',
    medium: 'Textured Plaster, Ink & Gold Leaf',
    dimensions: '18 ft × 11 ft',
    year: '2026',
    imageUrl: HERO_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'landscape',
    displayOrder: 1,
  },
  {
    id: 'art_gilded_movement',
    title: 'Stillness in Impasto No. 04',
    category: 'Canvas Painting',
    description:
      'Heavy-body acrylic and oil abstraction on raw linen canvas balancing obsidian shadows, warm sand planes, and luminous metallic leaf gestures.',
    medium: 'Acrylic, Oil & Gold Leaf on Linen',
    dimensions: '48 in × 60 in',
    year: '2026',
    imageUrl: CANVAS_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'square',
    displayOrder: 2,
  },
  {
    id: 'art_quiet_study',
    title: 'Quiet Study in Charcoal',
    category: 'Portraits',
    description:
      'Fine-art realistic portrait rendered in layered compressed charcoal and graphite pencils on deckle-edged archival cotton paper.',
    medium: 'Charcoal & Graphite on Cotton Paper',
    dimensions: '16 in × 20 in',
    year: '2026',
    imageUrl: PORTRAIT_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'portrait',
    displayOrder: 3,
  },
  {
    id: 'art_botanica_lounge',
    title: 'Botanica Lounge Panorama',
    category: 'Wall Painting',
    description:
      'Full-width hospitality wall mural combining organic botanical silhouettes with brushed gold ribbons for a serene boutique cafe and lounge.',
    medium: 'Architectural Acrylic & Metallic Glaze',
    dimensions: '26 ft × 12 ft',
    year: '2026',
    imageUrl: MURAL_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'landscape',
    displayOrder: 4,
  },
  {
    id: 'art_sculptural_flora',
    title: 'Sculptural Flora Series',
    category: 'Digital Art',
    description:
      'Minimalist editorial illustration uniting architectural line geometry and botanical forms in obsidian ink, alabaster beige, and antique gold.',
    medium: 'Archival Pigment Digital Print',
    dimensions: '24 in × 36 in',
    year: '2026',
    imageUrl: DIGITAL_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'square',
    displayOrder: 5,
  },
  {
    id: 'art_serene_relief',
    title: 'Whispering Contours Bedroom Relief',
    category: 'Wall Painting',
    description:
      'Hand-sculpted 3D plaster wave relief accented with whisper-thin black ink contours and delicate gold veins designed to soften morning light.',
    medium: 'Sculpted Lime Plaster & Gold Accent',
    dimensions: '14 ft × 10 ft',
    year: '2026',
    imageUrl: BEDROOM_MURAL_IMAGE,
    featured: true,
    showInInstagram: true,
    aspect: 'landscape',
    displayOrder: 6,
  },
  {
    id: 'art_graphite_essence',
    title: 'Heirloom Sketch Study',
    category: 'Sketches',
    description:
      'Intimate pencil study focusing on delicate tonal transitions, soft facial contours, and natural archival paper grain.',
    medium: 'Graphite Pencil on Fabriano Paper',
    dimensions: '12 in × 16 in',
    year: '2026',
    imageUrl: PORTRAIT_IMAGE,
    featured: false,
    showInInstagram: false,
    aspect: 'portrait',
    displayOrder: 7,
  },
  {
    id: 'art_mineral_fresco',
    title: 'Mineral Fresco Wall Study',
    category: 'Murals',
    description:
      'Layered neutral fresco study created for residential foyers and calm studio sanctuaries requiring tactile warmth.',
    medium: 'Venetian Plaster & Acrylic Wash',
    dimensions: '12 ft × 9 ft',
    year: '2026',
    imageUrl: BEDROOM_MURAL_IMAGE,
    featured: false,
    showInInstagram: false,
    aspect: 'landscape',
    displayOrder: 8,
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test_ananya_mehta',
    customerName: 'Ananya Mehta',
    roleOrLocation: 'Homeowner · Living Room Mural',
    review:
      'MUKIX_ART completely transformed our double-height living room wall. The subtle gold leaf and textured beige tones catch the afternoon light differently every hour — guests stop the moment they walk in.',
    rating: 5,
    projectType: 'Custom Wall Mural',
    approved: true,
  },
  {
    id: 'test_rohan_kulkarni',
    customerName: 'Rohan Kulkarni',
    roleOrLocation: 'Founder · Verve Roasters Cafe',
    review:
      'From initial concept sketches to spotless on-site execution, the professionalism was remarkable. Our cafe mural has become the signature backdrop customers photograph and share every day.',
    rating: 5,
    projectType: 'Commercial Cafe Wall Art',
    approved: true,
  },
  {
    id: 'test_priya_sahoo',
    customerName: 'Priya & Arjun Sahoo',
    roleOrLocation: 'Commissioned Couple Portrait',
    review:
      'We commissioned a charcoal portrait as a first-anniversary gift. The depth, likeness, and emotion captured on archival paper brought tears to both our families’ eyes.',
    rating: 5,
    projectType: 'Charcoal Portrait Sketch',
    approved: true,
  },
];

export const ALL_SERVICE_OPTIONS: string[] = [
  'Custom Canvas Painting',
  'Acrylic Painting',
  'Oil Painting',
  'Watercolour Painting',
  'Abstract Art',
  'Modern Art',
  'Landscape Painting',
  'Decorative Art',
  'Realistic Portrait Drawing',
  'Pencil Sketch',
  'Charcoal Sketch',
  'Couple Portrait',
  'Family Portrait',
  'Custom Photo-to-Art',
  'Digital Portrait',
  'Home Wall Painting',
  'Bedroom Wall Art',
  'Living Room Wall Design',
  'Kids Room Wall Painting',
  'Office Wall Painting',
  'Shop & Commercial Wall Art',
  'Restaurant & Cafe Wall Painting',
  '3D Wall Art',
  'Traditional & Modern Murals',
  'Custom Decorative Wall Designs',
  'Digital Illustration',
  'Character Illustration',
  'Custom Logo Illustration',
  'Creative Poster Design',
  'Social Media Artwork',
  'Custom Graphic Art',
];
