# Project Handoff — Personal Web Portfolio

## The goal
- Build Craig Nigel De Leon's personal web portfolio from his Figma design ([Figma File](https://www.figma.com/design/KRrU2tflivwun0kfEJw8Av/Untitled?node-id=23-49&t=sUEqivuIXLJPJTsk-1)) into a VS Code project using plain HTML, CSS, and JavaScript.
- Follow **only** the **`Main Page Dark mode`** frame (`node-id: 23:177`, `1440×4217px`) on the `High-Fidelity` page (disregarding the Light Mode frame `23:50`).
- Keep the layout, fonts (`Atkinson Hyperlegible Mono` + `Impact`), colors (`#0e110d`, `#e5dd7d`, `#374151`, `#0d1110`), and compact homepage spacing **100% faithful to the Figma Dark Mode design**, while keeping a **uniform hover animation across all sidebar navigation items**.
- Host the site via GitHub Pages from `https://github.com/NigelDeLeon20/portfolio`.

---

## Where things stand (current)
- **Git & GitHub:** Local repo is connected to `origin` (`https://github.com/NigelDeLeon20/portfolio`) on branch `main`. Latest pushed commit is `05f35da` (`Align dark mode portfolio with exact Figma layout and unify sidebar hover`). `HANDOFF.md` exists locally in the project root (not yet committed).
- **Frontend Status:** The static Dark Mode single-page layout is built and matches the Figma design structure, complete with exported SVG assets and unified sidebar hover/scroll-spy behavior.
- **Content Status:** Most sections currently use the Figma Dark Mode placeholder text (`Insert Picture`, `Title`/`-position`/`Date`/`Description`, 13 empty stack badges, 4 empty certification cards, incomplete `tel:+63` and `linkedin.com/in/` links, and `href="#"` `"View all"` links).
- **Hosting Status:** GitHub Pages has **not** been confirmed as enabled yet; it must be toggled on in the repository's GitHub Settings while logged into `NigelDeLeon20`.
- **Responsiveness / Backend:** Currently fixed desktop dimensions matching Figma; no mobile/tablet breakpoints or backend integration exist yet.

---

## Files involved
- `index.html` (200 lines) — Fixed `232px` sidebar (`Resume`, `Projects`, `Stack`, `Experience`, `Certifications`, `Contacts`) and 6 sections (`#home`, `#projects`, `#stacks`, `#experience`, `#certifications`, `#contacts`).
- `css/style.css` (469 lines) — Dark Mode Figma layout, Google Font (`Atkinson Hyperlegible Mono` 400/700), `Impact` hero title (`#0d1110` with `0px 4px 4px #0e110d` shadow), no inter-section divider borders, and uniform `.nav-item` hover transition (`rgba(229, 221, 125, 0.18)` bg, `#ffffff` text, `translateX(4px)`).
- `js/main.js` (26 lines) — Scroll-spy script toggling `.active` on `.nav-item` links as sections scroll into view (`offsetTop - 120`).
- `assets/icons/hero-bg.svg` — Wavy yellow-green aurora vector exported from Figma (`44:32`).
- `assets/icons/divider.svg` — Horizontal project divider line SVG exported from Figma (`23:224`).
- `assets/images/profile.png` — Profile photo downloaded from Figma (stored locally, not currently rendered in `index.html`).
- `assets/images/icons/` — Empty directory.
- `README.md`, `.gitignore`, `HANDOFF.md`.

---

## What changed
- **Git Setup:** Connected the local workspace to `https://github.com/NigelDeLeon20/portfolio` and merged remote history (`3f3fb1f`).
- **Asset Export:** Downloaded `hero-bg.svg`, `divider.svg`, and `profile.png` locally so there are no expiring Figma temporary URLs in code.
- **Initial Build → Dark Mode Pivot (`123fca8`):** Initially scaffolded Light Mode (`23:50`), then replaced it completely with Dark Mode (`23:177`) per user request.
- **Figma Precision & Hover Fix (`05f35da`):**
  - Switched hero framing to compact Figma coordinates (`1114px × 779px`), restored `#0d1110` emboss styling on `CRAIG NIGEL / DE LEON` (removed `-webkit-text-stroke`), and removed extra section divider borders.
  - Standardized all sidebar `.nav-item` links to `14px` (fixing `Resume` previously being `18px`) so hover transitions behave identically across every nav option, including active items.
  - Restored Figma Dark Mode placeholder layout (`Insert Picture`, `Projects`, `Stacks`, `Experience`, `Certifications`).

---

## What failed and why
1. **`git push` rejected (`fetch first`):** The remote GitHub repo already had an initial commit (`7f9ec57`) unrelated to local history. Fixed by running `git pull origin main --allow-unrelated-histories` before pushing.
2. **Automating GitHub Pages setup failed:** `gh` CLI is not installed on this machine, and the agent has no access to the user's authenticated GitHub session. Visiting `/settings/pages` while signed out returned `Page not found` because GitHub hides repo settings from unauthenticated browsers.
3. **Initial Figma `get_design_context` call failed:** Passing page node `23:49` directly threw `"You currently have nothing selected"`. Fixed by calling `get_metadata` first to locate the exact child frame IDs (`23:50` and `23:177`).
4. **Initial Figma asset download commands failed:** PowerShell aliases `curl` to `Invoke-WebRequest` (which rejected `-f`), and `assets/icons/` had not been created yet (`DirectoryNotFoundException`). Fixed by creating the directories first and using `Invoke-WebRequest -Uri ... -OutFile ...`.
5. **Early UI fidelity mismatches (resolved in `05f35da`):** Early builds used Light Mode first, then a Dark Mode version with oversized fonts/padding, unwanted section borders, `-webkit-text-stroke` on the hero name, and inconsistent `Resume` link sizing/hover.

---

## Next step
1. **Enable GitHub Pages:** Log into `NigelDeLeon20` on GitHub → open Repo **Settings** → **Pages** → set Branch to `main` / `/(root)` → **Save** (live URL will be `https://nigeldeleon20.github.io/portfolio/`).
2. **Replace Placeholders with Real Content (`index.html`):**
   - Replace `<span class="insert-picture-text">Insert Picture</span>` with `assets/images/profile.png` (or updated photo) if desired.
   - Fix `.hero-bio` typos (`"under graduate"`, `"creating website, mobile apps."`).
   - Populate real Projects (e.g., `eDocU - UI/UX`), Stack badges, Experience cards, and Certification cards.
   - Complete `Phone Number` (`tel:+63...`) and `LinkedIn` (`https://linkedin.com/in/...`) hrefs.
3. **Add Interactivity & Responsiveness:**
   - Implement `"View all"` behavior (modals, expandable sections, or dedicated views) in `js/main.js`.
   - Add responsive CSS media queries for tablet/mobile screens without breaking the desktop Figma layout.
   - Clarify whether a backend or form handler (e.g., Formspree/EmailJS, since GitHub Pages is static-only) is still needed.
4. **Commit & Push Updates:** Run `git add .`, `git commit -m "..."`, and `git push origin main` after edits (and commit `HANDOFF.md` if desired).
