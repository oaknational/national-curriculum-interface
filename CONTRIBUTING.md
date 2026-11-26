# Contributing to the digital national curriculum (alpha)

Thanks for your interest in the digital national curriculum alpha. Your feedback helps shape how the national curriculum works as data, for teachers, schools and the tools they use.

## Who looks after this repository

Oak National Academy builds and maintains this repository on behalf of the Department for Education (DfE).

The national curriculum belongs to DfE. That means:

- **The statutory wording stays as published.** We can fix mistakes in how we've transcribed or structured it, but we can't change what the national curriculum says.
- **DfE decides the long-term direction.** We'll pass relevant feedback on to DfE.

## Current status: alpha

This is an **alpha release**. It's here so you can explore it, test it and tell us what works and what doesn't.

During the alpha:

- the data model, identifiers (URIs) and file structure may change without notice
- we'll fix critical data errors, but we won't be adding new features
- some known issues, including accessibility issues, won't be fixed in the alpha. We're recording proposed fixes and passing them to DfE

Don't build anything you rely on in production against this release yet.

## How you can contribute

### Share feedback by opening an issue

We'd love to hear about:

- **Data errors**: wording that doesn't match the published national curriculum, or content that's missing, duplicated or in the wrong place
- **Structure problems**: relationships, identifiers or properties that are unclear, inconsistent or missing
- **Questions**: about the data model, the files or how to use them

To share feedback:

1. [Open an issue](https://github.com/oaknational/national-curriculum-interface/issues). Check existing issues first in case someone's already raised it.
2. Give it a clear, specific title.
3. Tell us:
   - what you were trying to do
   - what you expected to happen
   - what happened instead
   - the file path, identifier or national curriculum reference involved
4. For data errors, link to the matching page of the published national curriculum on GOV.UK if you can. It helps us check quickly.

### External pull requests aren't open yet

**We're not accepting external pull requests during the alpha.**

If you've spotted a fix, [open an issue](https://github.com/oaknational/national-curriculum-interface/issues) describing it instead. Code snippets in the issue are welcome.

## What feedback helps most

### Data errors

For example:

- "The KS2 science programme of study for Year 4 is missing the statutory requirement on electrical conductors."
- "Non-statutory guidance is tagged as statutory in this file."

### Structure

For example:

- "It's not clear how subject content links to its programme of study."
- "These two identifiers point to the same requirement."
- "There's no property to tell statutory and non-statutory content apart."

### Documentation

For example:

- "The local setup instructions stop at an error that isn't explained."
- "The example page linked from the README returns a 404 with the included mock data."

## What this repository can't help with

- **Changes to the national curriculum itself.** Share your feedback through the [DfE public consultation on the national curriculum](https://consult.education.gov.uk/curriculum-strategy/education-for-all-a-national-curriculum/).
- **General technical support.** For help with React, Next.js, TypeScript or other tools, use their own documentation or community forums.
- **Bespoke development.** We can't build custom integrations or data for individual organisations.

## Reporting a security issue

**Don't report security vulnerabilities in a public issue.**

Follow the instructions in [SECURITY.md](SECURITY.md) to report them privately.

For support routes and response expectations, see [Getting help](SUPPORT.md).

## Personal information

Please don't include personal information in issues, comments or examples. That includes names, email addresses and any data about pupils, staff or schools.

## Code of conduct

We expect everyone who takes part to:

- be respectful and constructive
- focus on the substance of the feedback
- assume good faith
- keep discussion relevant to this repository

We may edit, lock or remove comments that don't meet these standards.

Read the full [code of conduct](CODE_OF_CONDUCT.md).

## Not sure if something's worth raising?

Raise it anyway. Open an issue and we'll take a look.

---

**Thanks for helping make the national curriculum easier to use as data.**

Built and maintained by [Oak National Academy](https://www.thenational.academy/) on behalf of the [Department for Education](https://www.gov.uk/government/organisations/department-for-education).
