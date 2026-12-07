# Review journal

## [R1] request | 2026-12-07T17:28Z | A small feature to try the Code Review Helper flow on

> okay now how do I test this? Can you write a new PR in maybe the kualia-oss repo to add some feature and then tell me how to test the whole flow

## [D1] decision | 2026-12-07T17:28Z | The feature: press "/" on the Transactions page to focus the search box

- Chosen: a page-level shortcut. "/" with no modifier focuses the transaction search, and the collapsed search box shows a "/" key hint.
- Alternatives: a backend feature (a new Convex query or export column); a larger UI feature.
- Why: the request leaves the feature open ("some feature") and its purpose is to exercise the review flow, so the change should be small, real and safe to merge or to close. The page already has page-level shortcuts next to the search (Cmd/Ctrl+F, 1 to 4), so "/" fits an existing pattern and needs no schema or backend change, which would require a running local Convex to verify (AGENTS.md).
- Files: web/src/app/pages/transactions/transactions.ts, web/src/app/pages/transactions/transactions.html

## [D2] decision | 2026-12-07T17:29Z | A shared `isTypingTarget` helper, used only by the Transactions page for now

- Chosen: move the "is the user typing?" check into `web/src/app/shared/utils/keyboard-target.ts` and use it for both the new "/" shortcut and the existing 1 to 4 filter keys on this page. It also counts `<select>` as a typing target and returns false for targets that are not elements.
- Alternatives: copy the inline check a fourth time; replace the same inline check in `pages/planned/planned.ts`, `pages/budget/budget.ts` and the private `isEditableTarget` in `components/ai-chat/ai-chat-panel.ts` in this change as well.
- Why: the check now guards two shortcuts here and deserves its own tests. The other three copies are left alone to keep this change small (AGENTS.md: "Keep changes small and explicit"); switching them is a follow-up.
- Files: web/src/app/shared/utils/keyboard-target.ts, web/src/app/shared/utils/keyboard-target.spec.ts, web/src/app/pages/transactions/transactions.ts (onKeyDown)

## [D3] decision | 2026-12-07T17:29Z | "/" is ignored with Cmd, Ctrl or Alt held, and inside an open dialog

- Chosen: only a bare "/" focuses the search. A press whose target is inside an element with `role="dialog"` is left alone.
- Alternatives: handle it in the global `KeyboardShortcutService` through the command registry; ignore dialogs.
- Why: Cmd+/ and Ctrl+/ already open the command menu (`command-registry.service.ts`). The page already owns its search shortcuts (Cmd/Ctrl+F) in a host listener, and the registry is for app-wide commands shown in the shortcuts sheet. Without the dialog check, "/" pressed on a button inside the create-transaction dialog would move focus to an input behind the modal.
- Files: web/src/app/pages/transactions/transactions.ts (onKeyDown)

## [D4] decision | 2026-12-07T17:29Z | The hint is a "/" key cap inside the idle search box, from the `sm` breakpoint up

- Chosen: a `<kbd class="kbd">` after the input while the box is neither focused nor filled, hidden below `sm`. The idle box grows from `w-24` to `w-32` at `sm` and up so the "Search..." placeholder is not clipped by the hint. The input also gets `aria-keyshortcuts="/"`.
- Alternatives: change the placeholder text; a tooltip only; no visible hint.
- Why: a shortcut nobody can discover is not much of a feature, and the create-transaction dialog already shows key caps with the same `.kbd` class. Phones have no "/" key to press and the header is tight there, so the hint and the wider box start at `sm`.
- Files: web/src/app/pages/transactions/transactions.html, web/src/app/pages/transactions/transactions.ts (showSearchShortcutHint)

## [K1] risk | 2026-12-07T17:31Z | The header layout with the hint was not looked at in a browser

- Kind: risk
- Detail: the change was verified with unit tests and `pnpm check` (format, lint, typecheck, build, 3074 tests, secret scan), and the built stylesheet contains the new `sm:w-32` class. The app itself was not started, so nobody has seen the idle search box at its new width (96px to 128px from `sm` up) or the key cap next to the placeholder, in light or dark theme or at the `sm` and `lg` breakpoints where the filter row moves. Check it with `pnpm dev` and `pnpm seed` before merging.
- Files: web/src/app/pages/transactions/transactions.html

## [K2] risk | 2026-12-07T17:31Z | Holding "/" types slashes into the search box

- Kind: shortcut
- Detail: the first key-down is cancelled and focuses the input. Auto-repeat key-downs then arrive with the input as their target, count as typing, and insert "/" characters. `event.repeat` is not checked. The search strips non-alphanumeric characters before querying (`sanitizeSearch`), so the effect is cosmetic.
- Files: web/src/app/pages/transactions/transactions.ts (onKeyDown)

## [M1] map | 2026-12-07T17:31Z | "/" focuses the transaction search

- Files: web/src/app/pages/transactions/transactions.ts (onKeyDown), web/src/app/shared/utils/keyboard-target.ts, web/src/app/shared/utils/keyboard-target.spec.ts, web/src/app/pages/transactions/transactions.spec.ts

## [M2] map | 2026-12-07T17:31Z | A visible hint for the shortcut

- Files: web/src/app/pages/transactions/transactions.html, web/src/app/pages/transactions/transactions.ts (showSearchShortcutHint), web/src/app/pages/transactions/transactions.spec.ts
