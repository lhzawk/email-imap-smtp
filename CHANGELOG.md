# Changelog

## 1.1.0 — 2026-08-05

### Fixed

- Handle ImapFlow search results of `false`, ordinary UID arrays, and ESEARCH-like results.
- Build searches with documented ImapFlow object criteria.
- Return an empty page without calling `fetch()` with an empty UID set.
- Preserve requested newest-first order after IMAP fetch iteration.
- Parse exact and relative date expressions and reject impossible dates or invalid ranges.
- Stop TypeScript from compiling tests into duplicate root-level CommonJS suites.
- Resolve explicit account slots exactly; reject numeric-prefix references and ambiguous labels.
- Fail clearly when a requested UID or Trash folder does not exist.
- Close SMTP transports after verify/send operations.

### Security

- Mark password fields as protected.
- Disable send and Trash tools by default through hard capability gates.
- Add explicit prompt-injection handling for email content.
- Open read operations in read-only mode.
- Omit HTML by default and cap returned body size.
- Validate header fields against CR/LF injection.
- Validate and de-duplicate Trash UIDs.

### Added

- Date parser, search criteria, and account resolver regression tests.
- Separate optional SMTP integration test configuration.
- GitHub Actions CI.
- Release, security, contribution, and attribution documentation.
