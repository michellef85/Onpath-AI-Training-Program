# Security Specification — OnPath Applied AI Catalogue

## 1. Data Invariants
1. Any visitor may submit (`create`) an enquiry at `/enquiries/{enquiryId}`, provided `enquiryId` passes `isValidId()`, all required fields (`fullName`, `email`, `track`, `status`, `createdAt`) are present, no shadow keys exist, `status` is strictly `'new'`, and `createdAt == request.time`.
2. Public visitors and non-admin signed-in users CANNOT `get`, `list`, `update`, or `delete` any document in `/enquiries` (strict PII isolation).
3. Only a verified administrator (`request.auth.token.email == 'michellef85@gmail.com' && request.auth.token.email_verified == true` or existence in `/admins/{uid}`) may `get`, `list`, `update`, or `delete` enquiries.
4. On `update`, only `status` (enum `'new' | 'contacted' | 'enrolled' | 'archived'`) and `updatedAt == request.time` may be modified; `fullName`, `email`, `phone`, `organization`, `track`, `notes`, and `createdAt` remain immutable.
5. Nobody can self-assign admin privileges via client writes to `/admins/{adminId}`.

## 2. Adversarial Payload Matrix ("Dirty Dozen")
1. **Shadow field on create**: `{ ..., isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Pre-enrolled status spoof on create**: `{ ..., status: "enrolled" }` -> Rejected because `create` requires `status == "new"`.
3. **Spoofed timestamp on create**: `{ ..., createdAt: "2020-01-01" }` -> Rejected by `createdAt == request.time`.
4. **Oversized notes DoS**: `{ ..., notes: "<2000 chars>" }` -> Rejected by `notes.size() <= 1500`.
5. **Malformed email**: `{ ..., email: "not-an-email" }` -> Rejected by regex match.
6. **Oversized document ID**: `/enquiries/<200-char-id>` -> Rejected by `isValidId(enquiryId)`.
7. **Unauthenticated list query**: `getDocs(collection(db, "enquiries"))` -> Rejected (`isAdmin()` false).
8. **Non-admin authenticated read**: Signed in as `other@example.com` -> Rejected (`isAdmin()` false).
9. **Unverified admin email spoof**: `email == 'michellef85@gmail.com'` with `email_verified == false` -> Rejected.
10. **Immutable field tampering on update**: Admin tries to change `email` or `createdAt` -> Rejected by `affectedKeys().hasOnly(['status', 'updatedAt'])`.
11. **Invalid status enum on update**: Admin sets `status: "hacked"` -> Rejected by `status in ['new', 'contacted', 'enrolled', 'archived']`.
12. **Privilege escalation**: Visitor attempts `setDoc(doc(db, "admins", uid), { role: "admin" })` -> Rejected (`allow write: if false`).
