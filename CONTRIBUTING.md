# Contributing

## Development setup

```powershell
npm install
npm test
npm run build
lms dev
```

## Required checks

Before submitting a change:

```powershell
npm run check
```

Run network integration tests separately when changing SMTP behavior:

```powershell
npm run test:integration
```

## Rules

- Never commit real email addresses, mailbox contents, passwords, app passwords, OAuth tokens, or server logs containing them.
- Add regression tests for every fixed parsing, pagination, account-selection, or result-normalization bug.
- Keep send and Trash tools disabled by default.
- Treat email-derived text as untrusted data.
- Avoid claiming provider compatibility without testing the exact authentication method.
- Update `CHANGELOG.md` for user-visible changes.

## Licensing of contributions

By submitting a contribution to this repository, you represent that you have
the right to submit it and agree that your original contribution may be
distributed under the MIT License terms described in `LICENSE.md`.

Do not submit third-party code, documentation, test data, or other material
unless its origin and license are clearly documented and compatible with this
project.
