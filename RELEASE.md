# Release Checklist

## 1. Establish fork identity

Prefer using the **Fork** action on the upstream LM Studio Hub page so the Hub can display provenance. Use a unique, descriptive kebab-case name such as:

```text
email-imap-smtp
```

Do not publish under `altra/email`, and do not leave the local development name as `email-fixed`.

Set `manifest.json`:

```json
{
  "type": "plugin",
  "runner": "node",
  "owner": "YOUR_LM_STUDIO_USERNAME_OR_ORG",
  "name": "email-imap-smtp",
  "tags": [
    "lmstudio",
    "lmstudio-plugin",
    "email",
    "imap",
    "smtp",
    "inbox",
    "privacy",
    "tool-use"
  ]
}
```

Omit `revision` before the first push. `lms push --write-revision` writes the server-assigned revision afterward.

## 2. Regenerate dependencies and verify

```powershell
npm install
npm run check
```

Expected baseline after applying this release kit:

- Existing account and pagination tests pass.
- New date, search-result, and account-regression tests pass.
- TypeScript emits no test files into root `__tests__`.
- A second `npm test` after build remains clean.

Run network integration tests separately:

```powershell
npm run test:integration
```

A failure caused solely by Ethereal/network availability is not equivalent to a unit-test failure, but SMTP code changes should still receive a successful integration run before release.

## 3. Manual LM Studio acceptance test

Run:

```powershell
lms dev
```

With a test mailbox or non-critical account:

1. Confirm passwords are obscured in settings.
2. Confirm only five read-only tools appear with both capability toggles off.
3. Run `email_accounts`.
4. Run `email_list(limit=5)`.
5. Run a search with no matches; verify an empty result, not `uids is not iterable`.
6. Test `since="2 weeks ago"`.
7. Test `since="2026-08-01", before="2026-08-02"`.
8. Test an impossible date and reversed range; verify useful tool errors.
9. Read an existing UID; verify HTML is absent by default and content is marked untrusted.
10. Read a nonexistent UID; verify a clear error.
11. Enable Trash, restart/reload the plugin, and move only a disposable message.
12. Disable Trash again.
13. Enable sending, approve a message to yourself, verify delivery, then disable sending again.

Test at least one smaller tool-calling model in addition to the strongest model. The safety gates must not depend on model quality.

## 4. Inspect publication contents

```powershell
git status --short
Get-ChildItem -Force
```

Confirm:

- No credentials or private email data are present.
- `node_modules` is not committed.
- Root JavaScript build output exists before `lms push`.
- `README.md`, `CHANGELOG.md`, `SECURITY.md`, and `NOTICE.md` are included.
- `manifest.json` has the correct owner and name.
- No stale root `__tests__` directory exists.

## 5. Commit the release

```powershell
git init
git add .
git commit -m "Release hardened email IMAP/SMTP plugin v1.1.0"
git tag v1.1.0
```

## 6. Publish

```powershell
lms login
npm run check
lms push --description "Hardened IMAP email search/read with relative dates, protected credentials, and opt-in send/Trash tools" --write-revision
```

Review the confirmation instead of adding `-y` on the first public push.

## 7. Post-publication verification

Install the public artifact into LM Studio as a normal user would. Confirm that the generated JavaScript files load, settings render, the README is accurate, and the Hub displays the intended owner/name/provenance.

Create a clean clone/install test before announcing the release.
