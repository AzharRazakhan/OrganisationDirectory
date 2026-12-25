# Organisation Directory

A small Angular directory screen for operations staff to search, filter, review, sort, and add organisations. The app is built with standalone Angular components, signals, typed reactive forms, and the built-in `@if` / `@for` template control flow.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200). The dev server watches source files and rebuilds as you edit.

To create a production build:

```bash
npm run build
```

The output is written to `dist/organisation-directory/`.

## What the app includes

- Organisation name, status, member count, owner email, and creation date.
- Sort by organisation name or creation date.
- Debounced name search and status filtering, reflected in the URL as `q` and `status` query parameters.
- Pagination with 10, 25, or 50 visible rows per page.
- A create form with required fields, name length and case-insensitive duplicate validation, email validation, and a non-negative member count.
- Loading, error, retry, and no-results states.
- Text labels alongside coloured status indicators.
- English UI strings in `public/en.json` and shared colour/spacing tokens in `src/styles.scss`.

## Local data behavior

`public/organisations.json` contains the deliberately inconsistent seed fixture. The service waits 400–900 ms before loading and simulates a 15% list-request failure rate. It normalizes malformed values for display and expands the 14 seed rows to 140 local demo rows.

This is a frontend mock, not a backend. In particular, it does not implement the brief's 137-record dataset, server-side requests capped at 25 records, or a five-requests-per-minute limit. Creating an organisation changes in-memory state only and is lost on reload. These tradeoffs and the fixture normalization rules are described in [DECISIONS.md](DECISIONS.md).

## Project map

```text
src/app/core/models/                  Organisation types
src/app/core/services/                Local fixture loading and state
src/app/core/utils/                   Fixture normalization
src/app/features/organisations/pages/ Directory page and orchestration
src/app/features/organisations/components/
                                      Filters, table, create form, pagination
public/organisations.json             Raw fixture seed
public/en.json                        UI copy
src/styles.scss                       Global design tokens
DECISIONS.md                          Tradeoffs and AI-use declaration
```

## Assessment notes

The two conflicting requirements are resolved in `DECISIONS.md`: the table is paginated to work with the API's request limit, and status includes text so meaning is not conveyed by colour alone. The README and decisions file describe the current local mock accurately; a public repository, deployed app, and walkthrough recording still need to be created for final submission.
