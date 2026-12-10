# Nulltype Project Review

**Reviewed:** 2026-12-10
**Scope:** `index.html`, `admin.html`, `levels.js`, `favicon.svg`, and the currently shared production page. This is a source review, not a full runtime or compiler audit.

## Executive summary

Nulltype has a clear purpose, a cohesive dark editor theme, and a useful set of 57 typing exercises. The main risks are that several bundled C solutions are incorrect or unsafe to copy and run, the typing interface is not usable from a touch-only device, and dialogs do not meet basic keyboard/screen-reader behavior. Admin edits are stored in the current browser only, which is easy to mistake for site-wide publishing.

The repository is a small static site with no test runner, build scripts, dependency manifest, or automated checks. That keeps deployment simple, but currently leaves exercise correctness and UI behavior largely unverified.

## Remediation status

The following changes have since been made in `index.html`, `admin.html`, and `levels.js`:

| Original finding | Status |
| --- | --- |
| Incorrect or unsafe C examples | Reworked the identified examples and checked the exercise data shape. C compilation and runtime edge cases remain unverified because no C compiler is available in the environment. |
| No touch-friendly typing input | Added a labeled textarea input path, including `beforeinput` and `input` fallbacks, and a touch-friendly Tab button. |
| Closed dialogs exposed to keyboard users | Added hidden-state handling, initial focus, focus trapping, Escape support, and focus restoration. |
| Admin changes appear site-wide | Added a visible local-only notice describing export/copy and deployment. Publishing is still not server-backed. |
| Custom titles rendered as HTML | Replaced the affected dynamic HTML interpolation with safe DOM/text insertion. |
| Malformed exercise imports | Added schema validation for imported and saved exercise data, with errors surfaced and invalid imports rejected. |
| Completion summary shown after skipped levels | Only show the all-levels summary when every exercise has been completed. |
| FizzBuzz prompt mismatch | Updated the description to match the supplied solution. |
| Caret movement work grows with exercise size | Track the active character span and use line-start positions for line lookup. |

Manual browser checks passed for typing input states, dialog focus behavior, skipped-level completion, hostile custom titles, and Admin validation. JavaScript parsing, all 57 exercise records, and `git diff --check` also passed. There is still no automated regression suite, and the C examples have not been compiled or run.

## Original findings and recommendations

### High — Bundled C solutions contain correctness and memory-safety defects

These are practice examples users may copy into a compiler. Several have concrete defects:

- [`max` in `levels.js`](./levels.js#L180) never compares `tab[0]` with later entries and always returns `tab[0]`; it therefore fails for ordinary arrays where the maximum is elsewhere.
- [`ft_range` and `ft_rrange`](./levels.js#L264) allocate `sizeof(int) * distance + 1` bytes but write `distance + 1` integers. The allocation is too small, including when both endpoints are equal.
- [`ft_split`, `rev_wstr`, and `rostring`](./levels.js#L369) allocate pointer tables using byte-sized `char` allocations rather than `sizeof(char *)`; they also use fixed capacities without bounds checks.
- [`sort_int_tab`](./levels.js#L390) reads `tab[i + 1]` while looping through `i < size`, so the final iteration reads past the array.
- [`sort_list`](./levels.js#L397) swaps and restarts when the comparator returns zero. Equal adjacent values can therefore cause an endless loop; a null list is also dereferenced.
- [`ft_list_remove_if`](./levels.js#L362) can dereference a null list while unwinding after removing the final node.
- [`last_word`](./levels.js#L173) can use `lw` without initializing it when the input has no preceding whitespace (including an empty string).
- [`ft_itoa`](./levels.js#L348) allocates memory, then returns a string literal for `INT_MIN`; callers cannot safely free that result, and the allocation is leaked.

**Recommendation:** Add a validation pass for all exercises: compile each eligible solution with warnings enabled and run representative boundary-case tests. Correct these examples before presenting them as reference solutions.

### High — Touch-only devices have no way to type

The practice area is a focusable `<section>` rather than an editable input, and input is handled through `keydown` on that section. On phones/tablets, focusing a non-editable element does not open the virtual keyboard, so the responsive layout does not make the core activity usable on touch-only devices. See the [typing-area markup](./index.html#L1012) and [keyboard handler](./index.html#L1808).

**Recommendation:** Add a mobile-compatible text input or hidden textarea that receives input events while preserving the editor display and caret.

### High — Dialogs remain exposed and keyboard-focusable while visually closed

The overlays are hidden with opacity and `pointer-events: none`, but the dialog elements and their buttons remain in the document’s tab order. Both dialogs always declare `aria-modal="true"`, including when closed. Opening a dialog also does not move focus into it or keep focus inside it. The live page’s accessibility snapshot exposed both dialogs while neither was open. See [overlay styles](./index.html#L772) and [dialog markup](./index.html#L1046).

**Recommendation:** Use the `hidden` attribute or `inert` for closed dialogs, set modal semantics only while open, move focus into the dialog, trap/restore focus, and support Escape consistently.

### High — Admin changes are browser-local, not published to the site

The Admin page saves custom exercises to `localStorage`; it offers JSON export/import and a “Copy levels.js” action, but it does not update the deployed `levels.js` or a shared database. The practice app reads the same browser’s local storage. Consequently, a saved edit is visible only in that browser and does not become available to another visitor or Vercel account. See [Admin persistence](./admin.html#L562) and [practice-app custom-level loading](./index.html#L1093).

**Recommendation:** Make this limitation explicit in the UI and explain the export-and-deploy workflow, or add a server-backed publishing flow if changes must be shared.

### Medium — Imported/custom titles are inserted as HTML in the practice app

The Admin editor stores user-editable titles and groups, and the practice app later interpolates them into `innerHTML` when rendering the Projects modal. The Admin list escapes these values, but the practice app does not. An imported/custom title containing markup can therefore execute in the same origin when the modal is opened. See [project rendering](./index.html#L1249) and [JSON import](./admin.html#L802).

**Recommendation:** Build these rows with DOM nodes and assign untrusted strings through `textContent`; validate imported field types as well.

### Medium — JSON import accepts malformed exercise objects

Import checks only that the file contains a non-empty array. It does not validate that each entry has string `title`, `subject`, and `code` fields or an allowed group. Invalid entries are persisted and can later break filtering/rendering (for example, `p.title.toLowerCase()` in the Admin list). See [import handling](./admin.html#L802) and [list filtering](./admin.html#L614).

**Recommendation:** Validate the full schema before replacing current data; show a useful error and leave existing data untouched on failure.

### Medium — The final summary can claim all levels are complete after skipping levels

Navigation and the `?level=` query parameter let a user start at any exercise. Completing the final exercise immediately opens an “All Levels Complete” summary, even if earlier exercises were skipped; the averages then describe only the entries present in the current session’s `levelResults`. See [completion logic](./index.html#L1747) and [summary calculation](./index.html#L1770).

**Recommendation:** Either track completion of every level before showing the all-levels summary, or label it as a session summary and report only completed exercises.

### Medium — One exercise description does not match its solution

The `fizzbuzz` exercise says to print numbers 1 through 100, but the bundled code substitutes “fizz”, “buzz”, and “fizzbuzz” for multiples. This makes the instruction ambiguous even though the code matches the exercise title. See [`fizzbuzz` in `levels.js`](./levels.js#L12).

**Recommendation:** Update the subject text to describe FizzBuzz, or change the code if the intended exercise is simply printing the numbers.

### Low — Long custom exercises may make caret movement unnecessarily expensive

Each character is rendered as its own span. On every caret move, `positionCaret()` removes the current class from every span and scans from the start to compute the line number. This is fine for the current exercise sizes, but can cause avoidable work for very long custom solutions. See [`renderCode()`](./index.html#L1400) and [`positionCaret()`](./index.html#L1519).

**Recommendation:** Track the active span directly and maintain line-start positions if custom exercise size grows.

## Deployment and privacy note

The repository is static and contains no server-side authentication or maintenance gate; access control is configured in Vercel. Based on the current session’s deployment setup, a share link was created with “anyone with the link” access. That link bypasses the Vercel login gate for its holder, so it should be revoked if the site must be visible only to you.

**Status:** No deployment settings or share links were changed during remediation. The existing link remains usable by anyone who has it; revoke it in Vercel if that access is no longer intended.

## Strengths

- The product purpose is immediately clear and the 57 exercises provide substantial practice content.
- The editor has coherent syntax coloring, line numbers, keyboard hints, and level navigation.
- The Admin supports local editing, JSON import/export, and recovery of built-in exercises.
- The site has no runtime package dependencies, keeping the static deployment lightweight.

## Recommended order of work

1. Fix and test the incorrect/unsafe C examples, starting with the out-of-bounds allocations and array accesses.
2. Make the practice input work on mobile and correct dialog focus/visibility semantics.
3. Make local-only Admin persistence explicit and validate imported data.
4. Remove HTML injection paths and correct exercise instructions/summary semantics.
5. Add a small regression suite for typing state, level navigation, storage import, and exercise boundary cases.
