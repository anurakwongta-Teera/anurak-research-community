# Researcher-reviewed content workflow

1. ChatGPT prepares a Markdown draft. Never include confidential data in this repository.
2. The researcher verifies facts, citations, dates, permissions, and innovation stage.
3. Add approved content on a feature branch, set `reviewStatus: approved`, and open a pull request. Unreviewed entries remain `draft` and are excluded from site listings and detail routes.
4. The owner reviews and merges the pull request. GitHub Actions publishes the approved main branch. Pull requests only build and check; they do not deploy.

The review flag is editorial metadata, not access control. Enforce approval with repository rules and deployment environment review. Draft source is still visible in a public repository: never commit private data.

## Content locations

- `src/content/projects/*.md`: research projects
- `src/content/innovation/*.md`: laboratory innovation
- `src/content/publications/*.md`: verified citations
- `src/content/news/*.md`: news and activities
- `src/data/pages.ts`: static page text
- `src/data/profile.ts`: biography, qualifications, appointments, and professional service
- `src/lib/site.ts`: identity, navigation, and verified email

Use stable lowercase hyphenated filenames: they become URLs. Source content is independent of layouts.

## Markdown template

```yaml
---
title: A verified descriptive title
summary: One or two factual sentences.
category: Environmental health
locale: en
reviewStatus: draft
placeholder: false
featured: false
# date: 2026-10-08 # Only use a verified date.
---
```

Add headings and paragraphs below the frontmatter. News is sorted newest first, undated entries last. Up to three approved featured projects appear on the homepage.

Innovation also requires `stage: Concept`, `stage: Work in progress`, or `stage: Validated outcome`. Validated outcomes require an `evidence:` field with a verifiable reference, plus scope, limitations, and intended use in the body. The schema checks presence; the researcher must assess evidence quality.

Publications need checked authors, title, journal, year, volume/pages, and a DOI or publisher link in the body. Never invent a citation to fill the layout.

V1 samples use `placeholder: true` and are approved for display as examples only. They are not verified scientific claims. Replace or remove them before formal launch if desired.

## Thai expansion

Astro declares `en` (unprefixed) and `th`; collections have a validated locale field. Current routes display English only. Add translated UI dictionaries and `/th/` routes filtering Thai entries, update HTML language and alternate-language links, and publish translations only after review. A language switcher is intentionally deferred until translations exist.

## Reviewing publication drafts locally

Use `npm run build:preview` followed by `npm run preview` to include unapproved non-placeholder entries in a clearly labeled local preview. Production `npm run build` excludes these records. Never deploy preview output. After researcher approval, set only the reviewed records to `reviewStatus: approved` and build normally.

Publication frontmatter additionally uses `publicationYear`, `authors` (ordered list), `journal`, `doi` (bare DOI), `bibliographicDetails`, and optional `publicationNote`. Keep verified source links in the body. Use a year when an exact date is not verified; do not fabricate January 1 dates. Entries group by year, newest first.

### Thai localization workflow (draft)
Thai pages under `src/pages/th/` share the original English approved collection IDs and assets.
`src/data/th-content.ts` stores translated project/news titles, summaries and article text; `src/data/th-pages.ts` stores translated navigation and static text. Keep the approved English source record, DOI, exact source URL, roles, dates, photo permission and limitations intact. Publication titles, author names and citation records stay in the original language. Future untranslated items display their original English body with a clear Thai notice. StatLab remains a single Thai-first tool at its existing URL. Update both versions and run the normal build/tests when adding news or projects; review Thai translations before merging to main.
