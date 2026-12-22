/**
 * MUKIX_ART Firestore Security Rules Specification Suite
 * Verifies the "Dirty Dozen" adversarial payloads defined in security_spec.md.
 * Run with @firebase/rules-unit-testing against a local Firestore emulator.
 */

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unauthenticated inquiry read (PII leak)',
    operation: 'GET /inquiries/inq_001',
    auth: null,
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 2,
    name: 'Non-admin inquiry list scraping',
    operation: 'LIST /inquiries',
    auth: { uid: 'user_1', email: 'visitor@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 3,
    name: 'Unverified admin email spoofing attack',
    operation: 'LIST /inquiries',
    auth: { uid: 'spoof_1', email: 'mukeshguru124@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 4,
    name: 'Shadow field injection on inquiry create',
    operation: 'CREATE /inquiries/inq_002',
    payload: { type: 'contact', status: 'new', customerName: 'Test', email: 'a@b.co', description: 'Hello world', isAdmin: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 5,
    name: 'Pre-completed status spoof on inquiry create',
    operation: 'CREATE /inquiries/inq_003',
    payload: { type: 'custom-art', status: 'completed', customerName: 'Test', email: 'a@b.co', description: 'Hello world' },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 6,
    name: 'Client-injected adminNotes on inquiry create',
    operation: 'CREATE /inquiries/inq_004',
    payload: { type: 'contact', status: 'new', customerName: 'Test', email: 'a@b.co', description: 'Hello world', adminNotes: 'Approved' },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 7,
    name: 'Forged historical createdAt timestamp on inquiry',
    operation: 'CREATE /inquiries/inq_005',
    payload: { type: 'contact', status: 'new', customerName: 'Test', email: 'a@b.co', description: 'Hello world', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 8,
    name: 'Auto-approved public testimonial',
    operation: 'CREATE /testimonials/rev_001',
    payload: { customerName: 'Visitor', review: 'Amazing mural work!', rating: 5, approved: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 9,
    name: 'Unapproved testimonial list leak',
    operation: 'LIST /testimonials (unfiltered)',
    auth: null,
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 10,
    name: 'Non-admin artwork update',
    operation: 'UPDATE /artworks/art_001',
    auth: { uid: 'user_2', email: 'client@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 11,
    name: 'Path variable ID poisoning',
    operation: 'CREATE /inquiries/' + 'a$'.repeat(100),
    auth: null,
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 12,
    name: 'Self-assigned admin escalation',
    operation: 'CREATE /admins/user_1',
    auth: { uid: 'user_1', email: 'user@example.com', email_verified: true },
    payload: { email: 'user@example.com', role: 'owner' },
    expected: 'PERMISSION_DENIED'
  }
] as const;
