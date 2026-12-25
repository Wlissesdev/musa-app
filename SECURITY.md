# MUSA — Privacy and security notes

## Data model and limits
- The application stores journals, daily logs, routines, sketches, profile name and PIN metadata in browser localStorage.
- The PIN hash uses PBKDF2-SHA-256 with a per-PIN random salt and 150,000 iterations; the PIN is not stored in plaintext.
- The PIN lock is a user-interface privacy layer, not device encryption or an authentication boundary. The PIN is only four digits, and data in localStorage is accessible to someone with access to the browser profile/devtools or its local files.
- Do not use MUSA on a shared or unmanaged device for private material. Use the operating system's device encryption, account lock and browser profile protections.
- The app does not send the journal to a backend by default. Do not add analytics, remote sync or AI processing without an explicit privacy review and clear consent.
- Export/backup data files should be treated as private. Clear the app data only after creating any export you need to keep.

## Service worker
The service worker caches a fixed static asset shell only. It does not cache API paths, URLs with query strings, credentialed requests, responses containing Set-Cookie, or responses marked private/no-store.

## Attribution
MUSA was created as a software contribution to the ArteCeb research project. The repository's authorship and research attribution should remain intact.

## Operational checks
- Test PIN create/unlock/remove, visibility lock, export, restore and clear-data flows after changes.
- Verify offline startup and that private/dynamic responses are never cached.
- Do not describe the PIN as encryption, authentication, or protection from a device owner.
