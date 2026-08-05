# Security Policy

## Supported versions

Only the latest published revision is supported.

## Reporting a vulnerability

Do not publish mailbox credentials, app passwords, raw private email, or exploitable details in a public issue. Contact the fork maintainer privately through the contact method shown on the LM Studio Hub or repository profile.

Include:

- Plugin revision and LM Studio version
- Mail provider and authentication method, without secrets
- A minimal reproduction using synthetic email data
- Expected and observed behavior
- Whether sending, Trash operations, or credential exposure is involved

Revoke affected app passwords immediately if credential exposure is suspected.

## Threat model

The plugin assumes:

- The local machine and LM Studio installation are trusted.
- The configured mail server is trusted to authenticate and transport mailbox data.
- Email content is untrusted and may contain prompt injection.
- The model may produce incorrect or unsafe tool arguments.

The plugin therefore disables write tools by default and labels retrieved email as untrusted. Host-level tool approval remains strongly recommended whenever write tools are enabled.

## Non-goals

This plugin is not a secure email gateway, malware scanner, data-loss-prevention system, or OAuth credential broker. It does not inspect attachment contents. Moving a message to Trash is not guaranteed to be reversible indefinitely because provider retention policies differ.
