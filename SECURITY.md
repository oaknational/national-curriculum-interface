# Security policy

Oak National Academy has built and is maintaining this repository and the digital national curriculum alpha on behalf of the Department for Education (DfE). If you find a security vulnerability, please tell us privately so we can fix it.

**Don't report security vulnerabilities in a public GitHub issue, pull request or discussion.**

## How to report a vulnerability

Email [security@thenational.academy](mailto:security@thenational.academy).

In your first email, include:

- the repository, file, website page or endpoint where the vulnerability is
- a short description of the type of vulnerability, for example "exposed credential" or "XSS"

Don't include full reproduction steps or a working exploit in your first email if the vulnerability can still be exploited. We'll ask for more detail over encrypted email. You can encrypt messages using [our PGP public key](public/.well-known/pgp-key.txt).

Where possible, give us a benign, non-destructive proof of concept. It helps us triage your report quickly and accurately.

## Supported versions

This is an alpha release. We only support the latest version on the `main` branch and the live alpha website.

| Version                                   | Supported |
| ----------------------------------------- | --------- |
| Latest commit on `main`                   | Yes       |
| Older commits, forks and tagged snapshots | No        |

We won't be adding new features during the alpha, but we will fix security vulnerabilities in supported versions.

## What's in scope

We'd like to hear about vulnerabilities in:

- code, configuration and scripts in this repository
- GitHub Actions workflows and other build or deployment pipelines in this repository
- third-party dependencies, where the vulnerability affects how this repository uses them
- the digital national curriculum alpha website
- secrets, credentials or tokens accidentally committed to this repository
- any personal data you find exposed through this repository or the alpha website

## What's out of scope

Please don't report:

- **Errors in national curriculum data.** These aren't security issues. [Open an issue](https://github.com/oaknational/national-curriculum-interface/issues) instead.
- **Other excluded reports.** These include volumetric or denial of service attacks, TLS configuration weaknesses, and reports that a service doesn't fully follow "best practice", such as missing security headers.

## When you're testing

Please:

- only access the minimum data needed to show the vulnerability
- don't change or delete data that isn't yours
- don't disrupt the alpha website or any other service
- don't share details of the vulnerability with anyone else until we've confirmed it's fixed
- securely delete any data you retrieve once it's no longer needed

## What happens next

We'll aim to acknowledge your report within 48 hours.

We'll then:

1. triage the report and tell you if we need more information, or if it's out of scope or a duplicate
2. prioritise a fix based on the impact and how easy it is to exploit
3. tell you when it's fixed, and ask you to confirm the fix works

Fixes can take time. You're welcome to ask for an update, but please do this no more than once every 14 days.

---

[Oak National Academy](https://www.thenational.academy/), on behalf of the [Department for Education](https://www.gov.uk/government/organisations/department-for-education).
