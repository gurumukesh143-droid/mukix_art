# MUKIX_ART Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Global Default Deny**: Any unmatched path denies all reads and writes.
2. **Admin Role Integrity**: Only authenticated users with verified email matching the bootstrapped studio owner (`mukeshguru124@gmail.com`) or an existing record in `/admins/{uid}` may execute admin operations.
3. **Public Inquiry Privacy (PII Isolation)**: Any visitor may create an inquiry in `/inquiries/{inquiryId}` ONLY with `status == 'new'`, empty `adminNotes`, and strict server timestamps (`request.time`). Non-admin users may NEVER `get`, `list`, `update`, or `delete` any document in `/inquiries`.
4. **Public Testimonial Moderation**: Visitors may read/list ONLY testimonials where `approved == true`. Publicly created testimonials MUST force `approved == false` and valid rating `1..5`.
5. **Catalog Protection**: `/artworks`, `/services`, and `/studioSettings` are publicly readable (for the studio storefront) but writable strictly by verified admins.
6. **Validation Blueprints & Path Hardening**: Every single-document target operation enforces `isValidId(id)` (`<= 128` chars, `^[a-zA-Z0-9_\-]+$`), every string enforces `.size()`, arrays enforce bounded size (`<= 20`) and first-element typing, and all timestamps enforce `== request.time`.
7. **Immortal Fields**: `createdAt` and inquiry `type` are immutable after creation.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Unauthenticated Inquiry Read (PII Leak)**: `GET /inquiries/inq_001` as anonymous -> `PERMISSION_DENIED`.
2. **Non-Admin Inquiry List Scraping**: `LIST /inquiries` as signed-in non-admin -> `PERMISSION_DENIED`.
3. **Email Spoofing Attack**: `GET /inquiries` with `email: "mukeshguru124@gmail.com"` and `email_verified: false` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Inquiry Create**: `CREATE /inquiries/inq_002` with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Pre-Completed Status Spoof**: `CREATE /inquiries/inq_003` with `status: "completed"` -> `PERMISSION_DENIED`.
6. **Client-Injected Admin Notes**: `CREATE /inquiries/inq_004` with `adminNotes: "Approved free"` -> `PERMISSION_DENIED`.
7. **Forged Timestamp on Inquiry**: `CREATE /inquiries/inq_005` with `createdAt: "2020-01-01T00:00:00Z"` -> `PERMISSION_DENIED`.
8. **Auto-Approved Public Review**: `CREATE /testimonials/rev_001` with `approved: true` as visitor -> `PERMISSION_DENIED`.
9. **Unapproved Testimonial Read Leak**: `LIST /testimonials` without `where('approved', '==', true)` as visitor -> `PERMISSION_DENIED`.
10. **Non-Admin Artwork Defacement**: `UPDATE /artworks/art_001` as signed-in non-admin -> `PERMISSION_DENIED`.
11. **ID Poisoning Attack**: `CREATE /inquiries/<200-char-junk-$#>` -> `PERMISSION_DENIED`.
12. **Self-Assigned Admin Escalation**: `CREATE /admins/<uid>` as regular signed-in user -> `PERMISSION_DENIED`.
