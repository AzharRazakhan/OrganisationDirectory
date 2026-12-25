# Decisions

Short record of the choices that shape this implementation, including the alternatives I considered and the tradeoffs I accepted.

## Conflicting requirements

- **One page versus the API request limit:** I chose pagination. The table shows 10 rows by default and offers 10, 25, or 50 rows per page. A real API adapter must still request at most 25 records at a time and respect the five-requests-per-minute limit; changing the client page size does not authorize larger API requests. I gave up the ops team's preference to see every organisation on one page because a full unbounded request conflicts with the stated API contract and makes slow, rate-limited loading worse. The current fixture adapter is local and expands its 14 seed rows into 140 display rows; it is a UI demonstration, not an implementation of server pagination or the specified 137-record total.
- **Dot-only status versus accessible status:** I show a coloured dot and a visible text label for each status. I gave up the designer's cleaner dot-only presentation because users must be able to identify status without relying on colour. Unknown or malformed values are labelled “Unknown.”

## Data and loading

- **Preserve source messiness:** I load the fixture as supplied and normalize it at the boundary into a display model. I do not edit the fixture to hide invalid records. This keeps rendering and sorting predictable while retaining a clear place to handle malformed API data.
- **Fallbacks:** Empty or null names receive an “Unnamed organisation” label with a row number. Known statuses are case-normalized; unrecognized values (including `actve`) become `unknown`. Numeric strings for member counts and millisecond timestamps are accepted. Negative or invalid counts, invalid dates, and malformed owner emails become unavailable values in the table. Duplicate fixture IDs are replaced with unique display IDs during demo expansion so Angular can track rows reliably.
- **Mock request behavior:** The local JSON request waits a random 400–900 ms and has a simulated 15% list failure, with a retry affordance. The 14 fixture records are repeated ten times to create 140 local demo rows. This makes sorting, filtering, and pagination easy to inspect; it intentionally does not claim to reproduce the brief's 137-record API.
- **Create behavior:** The form validates required fields, name length (3–80), case-insensitive uniqueness against the currently loaded list, email format, and non-negative member count. Errors appear after a field is touched. Creating a record updates local state only; persistence is outside the no-backend scope.

## Interaction and implementation

- **Shareable filters:** Search and status are stored in the URL as `q` and `status` query parameters. Search changes are debounced by 250 ms. This makes a filtered view bookmarkable and shareable; sort and pagination remain local because the brief only requires the filters in the URL.
- **Component boundaries:** The page coordinates state and routing. Separate standalone filters, list, form, and pagination components own their markup and styles, and communicate through inputs and outputs. I chose this over putting the whole screen in one page template so each UI responsibility is visible and independently maintainable.
- **State model:** Angular signals hold view state; typed reactive non-nullable forms handle create validation. Dependency injection uses `inject()`, and the templates use Angular's `@if` / `@for` control flow.
- **Translations:** User-facing application copy is read from `public/en.json`. The file provides the single English translation source requested; the assessment does not require additional translated locales.
- **Design tokens:** Brand, surface, status, and spacing values are CSS custom properties in `src/styles.scss`. Component styles reference these tokens so the brand palette can be adjusted centrally.
- **Accessibility:** Status text accompanies colour; form controls have labels and invalid state attributes; table sort controls and modal controls are buttons. A production-ready dialog would also need focus trapping, focus restoration, and Escape-key handling.

## AI use

- **Declaration:** I used ChatGPT/Codex while building this submission. It helped inspect the scaffold, draft and revise Angular component code and styles, and review the fixture handling and documentation. I am responsible for the final implementation and will review and explain the code I submit, including changes suggested by the tool.

## With two more days

- I would replace the local fixture adapter with an API-shaped service that fetches pages of at most 25 records and applies the five-requests-per-minute constraint, then make the dataset contain exactly 137 records. I would also add focused tests for normalization, URL state, duplicate-name validation, and loading failures, and finish dialog keyboard focus management.
