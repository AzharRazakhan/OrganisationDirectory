# Decisions

## Conflicting requirements

- **Show all records or respect the API limit:** I chose pagination. The UI displays 10 rows by default and offers 10, 25, or 50 rows per page. The local fixture adapter builds the 137-record display dataset in chunks capped at 25 and refuses a sixth request within a rolling minute. I gave up the ops team's preference to show all organisations on one page because it conflicts with the stated API maximum and rate limit.
- **Status dot only or accessible status:** I show the coloured dot with a visible text label. I gave up the designer's cleaner dot-only table because status must remain understandable without colour perception. Invalid statuses display as “Unknown.”

## Data and behavior

- **Fixture fidelity:** The raw fixture remains in `public/organisations.json`, including empty/null values, duplicate IDs, inconsistent status casing, invalid fields, and the intentionally garbled organisation name. Normalization happens after loading, at the boundary to the display model.
- **Normalization:** Blank names receive a row-specific fallback. Known statuses are lowercased; unrecognized statuses become `unknown`. Numeric member-count strings and millisecond timestamps are accepted. Negative or invalid counts, invalid dates, and malformed owner emails display as unavailable. Repeated demo records receive unique IDs so Angular can track them.
- **Dataset size:** The fixture contains 14 seed rows. The local adapter expands them deterministically to exactly 137 display records by cycling the seed rows and adding a suffix on repeated names. This keeps all original quirks represented and matches the requested total.
- **Mock requests:** Each simulated request waits 400–900 ms. A request has a 15% simulated failure chance; loading and retry states are provided. Chunks contain at most 25 records, with a five-request rolling-minute guard. There is no backend; the mock models those API constraints locally.
- **Create form:** Name is required, 3–80 characters, and case-insensitively unique against the loaded records. Status and valid owner email are required; member count may be empty or zero and above. Field messages appear after blur/touch. New records live in memory and do not persist after reload.
- **Shareable filters:** Search and status use URL query parameters `q` and `status`; search is debounced by 250 ms. Sort and current page remain local because only filters are required to be reflected in the URL.

## Implementation choices

- **Components and state:** The page coordinates routing and state. Standalone filters, list, form, and pagination components own their markup and styles and communicate through inputs and outputs. Signals hold view state; typed non-nullable reactive forms handle validation; `inject()` provides dependencies; templates use `@if` and `@for`.
- **Translations:** Visible application copy is loaded from `public/en.json`. One English file is used as requested; shipping translated locales is outside this assessment.
- **Design tokens:** Global colour and spacing custom properties live in `src/styles.scss`, and component styles reference them so brand changes can be made centrally.
- **Accessibility:** Text accompanies status colour, labels identify form inputs, and interactive controls are buttons. A production dialog should also trap focus, restore focus on close, and support Escape.

## AI use

- I used ChatGPT/Codex to inspect the scaffold, draft and revise Angular code and styles, and review fixture handling and documentation. I am responsible for the submitted code and will review and explain every line, including AI-assisted changes.

## With two more days

- I would connect the chunked adapter to a real API, add automated coverage for normalization, URL state, duplicate-name validation, and request failures, and complete dialog keyboard focus handling.
