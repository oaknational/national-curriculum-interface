# national-curriculum-interface

[![Version: 0.1.0](https://img.shields.io/badge/version-0.1.0-blue)](https://github.com/oaknational/national-curriculum-interface/releases/tag/v0.1.0)
[![Status: alpha](https://img.shields.io/badge/status-alpha-yellow)](#project-status)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-green)](LICENSE.md)
[![Language: TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6)](tsconfig.json)
[![Node.js: >=24.22.3 <25](https://img.shields.io/badge/Node.js-%3E%3D24.22.3%20%3C25-339933)](#setup)
[![pnpm: 11.29.0](https://img.shields.io/badge/pnpm-11.29.0-F69220)](package.json)
[![Last commit](https://img.shields.io/github/last-commit/oaknational/national-curriculum-interface)](https://github.com/oaknational/national-curriculum-interface/commits/main)
[![CI: code checks and tests](https://github.com/oaknational/national-curriculum-interface/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/oaknational/national-curriculum-interface/actions/workflows/ci.yml)

An alpha web interface for exploring the draft 2028 national curriculum for England. This
repository contains the source code and documents how structured curriculum
content is displayed.

[Oak National Academy](https://www.thenational.academy/) builds and maintains 
this repository and the digital national curriculum alpha on behalf of the
[Department for Education (DfE)](https://www.gov.uk/government/organisations/department-for-education), 
using Next.js and React.

## Contents

- [Project status](#project-status)
- [What you can explore](#what-you-can-explore)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Development](#development)
- [Build and run](#build-and-run)
- [Understanding the code](#understanding-the-code)
- [Testing](#testing)
- [Accessibility](#accessibility)
- [Optional analytics](#optional-analytics)
- [Support and contact](#support-and-contact)
- [Contributing](#contributing)
- [Licence](#licence)
- [Versioning and roadmap](#versioning-and-roadmap)
- [Documentation](#documentation)

## Project status

This is an alpha release for exploration and feedback. It is not supported for
production use. We will fix security vulnerabilities in supported versions and
critical data errors, but will not add new features during the alpha. Some known
issues, including accessibility issues, will not be fixed during the alpha.
See the [security policy](SECURITY.md) and [contributing guide](CONTRIBUTING.md)
for the scope of these commitments.

The included mock data uses synthetic text and invented examples to demonstrate
the interface. Familiar subject names and navigation labels exercise the page
layouts; the sample statements, glossary entries and language tables are not
curriculum content or teaching guidance.

Curriculum snapshots are supplied separately and are not included in this
repository. Developers who receive one can follow
[Using a local snapshot](docs/snapshots.md).

## What you can explore

- Browse subjects and switch between key-stage, year-group and strand views.
- Read curriculum statements with their non-statutory guidance and examples.
- Explore subject glossary terms presented with screen-reader text.
- Read Markdown versions of the same content through the
  [curriculum Markdown endpoints](docs/markdown.md).

You can inspect the display logic directly in the source, run the interface with
sample data, or use Storybook to examine individual components. The
[architecture guide](docs/architecture.md) explains how the data model supports
these views.

## Prerequisites

You need Node.js `>=24.22.3 <25` and pnpm `11.29.0`, as specified in
[package.json](package.json). Clone or download this repository first. With nvm
and Corepack installed, select the toolchain from the repository root:

```bash
nvm install
nvm use
corepack enable
corepack install
```

You can use another Node installer that provides the required version. A
[dev container](.devcontainer/devcontainer.json) is also available with Node and
pnpm already installed. Using the container requires Docker and an editor with
dev-container support.

## Setup

Install dependencies, copy the example configuration and start the app from the
repository root:

```bash
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Open <http://localhost:3000>. The example configuration uses the committed mock
data and needs no credentials. It also supplies the public asset settings used
by the interface.

### Try the example data

With the local server running:

1. Compare Mathematics [by key stage](http://localhost:3000/subjects/mathematics/by-keystage/ks3)
   and [by strand](http://localhost:3000/subjects/mathematics/by-strand/number)
   to see how the interface groups statements from the same dataset.
2. Open the [English glossary](http://localhost:3000/subjects/english/glossary)
   to see how terms and their definitions are presented.
3. Read the [Mathematics Markdown](http://localhost:3000/markdown/subjects/mathematics)
   to compare the text representation with the web pages.

## Development

Run `pnpm dev` to start the local application, or `pnpm storybook` to explore
components with sample data at <http://localhost:6006>.

See [Development and checks](docs/development.md) for code checks, browser tests,
fixture guidance and troubleshooting. To use a separately supplied snapshot,
follow [Using a local snapshot](docs/snapshots.md).

## Build and run

```bash
pnpm build
pnpm start
```

The build prepares maths for display, then builds the Next.js application using
the selected mock data or local snapshot. It does not download curriculum data.
For your own hosted copy, set `NEXT_PUBLIC_BASE_URL` to its public origin so that
sitemap and robots links use the correct address.

## Understanding the code

[How the interface works](docs/architecture.md) explains the data model and the
path from a curriculum snapshot to the rendered pages, including navigation,
static generation and accessible maths rendering.

| Location                                                 | Contents                                                                 |
| -------------------------------------------------------- | ------------------------------------------------------------------------ |
| [src/app](src/app)                                       | Next.js routes and page composition.                                     |
| [src/components](src/components)                         | UI components, grouped as atoms, molecules, organisms and templates.     |
| [src/backend](src/backend)                               | Mock and local-file data adapters.                                       |
| [src/schemas](src/schemas)                               | Curriculum data shapes and validation.                                   |
| [src/utils/store-helpers.ts](src/utils/store-helpers.ts) | Curriculum selection and grouping for the views.                         |
| [src/fixtures](src/fixtures)                             | Sample data used by the mock backend and tests.                          |
| [src/markdown](src/markdown)                             | Markdown representations of the curriculum content.                      |
| [scripts](scripts/README.md)                             | Data preparation and maths rendering.                                    |
| [tests](tests)                                           | Browser checks for the interface. Unit tests sit alongside source files. |

### Maths (MathJax)

Maths expressions are prepared before the app runs, with spoken text for screen
readers. See [Maths and accessibility](docs/architecture.md#maths-and-accessibility)
for the rendering flow, component guidance and build-time restrictions.

## Testing

Run the unit tests:

```bash
pnpm test:ci
```

Install Chromium and run the browser regression tests:

```bash
pnpm exec playwright install chromium
pnpm test:e2e
```

With `BASE_URL` and `VERCEL_URL` unset, Playwright builds and starts the mock app
on port 3000. Stop any existing server on that port first.

See [Development and checks](docs/development.md) for Storybook, code checks,
accessibility and performance tests.

## Accessibility

The interface includes a skip-to-content link for keyboard navigation and text
alternatives for rendered maths. See [Maths and accessibility](docs/architecture.md#maths-and-accessibility)
for how the text alternatives are generated.

The [accessibility checks](docs/development.md#accessibility-checks) use axe to
check selected pages. These automated checks are one part of an accessibility
review, alongside manual keyboard and screen-reader testing.

The repository documentation is Markdown, with descriptive links and table
headers. The architecture diagram also has a text description.

## Optional analytics

The application includes optional PostHog analytics and error reporting. These
are disabled in the supplied local configuration. To enable them in your own
copy, configure your own PostHog project using the optional settings in
[.env.example](.env.example). This repository does not provide access to Oak's
analytics data or dashboards.

## Support and contact

Oak National Academy maintains this alpha on behalf of DfE. Use the repository's
Issues tab for questions and feedback, following [Getting help](SUPPORT.md).
For security vulnerabilities, use the private reporting instructions in
[SECURITY.md](SECURITY.md).

## Contributing

We welcome feedback, reports of errors and questions about this repository.
External pull requests are not accepted during the alpha. If you have a proposed fix,
describe it in an issue.

Read the [contributing guide](CONTRIBUTING.md) for useful examples and the
information to include. Everyone taking part must follow the
[code of conduct](CODE_OF_CONDUCT.md).

## Licence

The code, configuration, sample data and repository documentation are licensed
under the [MIT License](LICENSE.md). Keep the copyright and permission notices
when reusing the software.

Third-party dependencies retain their own licences. The licence does not grant
rights to national curriculum content or to Oak National Academy and DfE names,
logos or branding. See [LICENSE.md](LICENSE.md) for the full terms and exclusions.

## Versioning and roadmap

The current source version is `0.1.0`, recorded in [package.json](package.json).
Versions use `major.minor.patch` numbering; patch versions identify fixes to the
alpha. Supported versions are defined in [SECURITY.md](SECURITY.md).

No new features are planned for the alpha. Oak will pass relevant feedback and
proposed fixes to DfE.

## Documentation

| Guide                                           | Read it to                                                             |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| [How the interface works](docs/architecture.md) | Understand the data model, page generation and rendering.              |
| [Development and checks](docs/development.md)   | Run Storybook, tests and code checks; troubleshoot local setup.        |
| [Workflows](.github/workflows/README.md)        | Understand when CI runs, what it checks and where to find results.     |
| [Using a local snapshot](docs/snapshots.md)     | Run separately supplied curriculum data or convert a raw store export. |
| [Curriculum Markdown](docs/markdown.md)         | Find the text endpoints and understand their formatting.               |
| [Scripts](scripts/README.md)                    | See what each utility does and which files it writes.                  |
| [Getting help](SUPPORT.md)                      | Find support routes, scope and response expectations.                  |
| [Contributing](CONTRIBUTING.md)                 | Share feedback and understand the alpha contribution policy.           |
| [Licence](LICENSE.md)                           | Read the MIT terms, copyright notice and exclusions.                   |
| [Security policy](SECURITY.md)                  | Report a vulnerability privately.                                      |
| [Code of conduct](CODE_OF_CONDUCT.md)           | Read the expectations for discussions about the project.               |
