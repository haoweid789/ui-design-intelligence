# APP_PATTERNS.md — Microfeed — Social Stream Screen Blueprints (v2.2.0)

Every route built with `uikit-microfeed` shares one unified dataset of sample authors (`@nora.lin`, `@tomas.reed`, `@sana.khoury`, `@david.okafor`, `@keiko.mori`, `@arbor.labs`), one `640px` hairline conversation rail, and consistent interaction state across all 11 screens.

---

## 1. Landing & Instant Conversation Rail (Hero Card Blueprint)
- **Top Chrome**: Sticky header (`min-height: 60px`, `border-bottom: 1px solid var(--border)`), monochrome `Microfeed` mark, scrollable screen navigation (`Home`, `Stream`, `Mentions`, `Verified Pro`, `Settings`, `Docs`), `⌘K` search button, dark-mode toggle, and single primary pill CTA (`New post`). At `@container (max-width: 1160px)`, wrap cleanly to a two-row layout (`[Brand ... Utilities]` on Row 1, full-width scrollable nav on Row 2) with zero overlap.
- **Flagship Hero**: Two-zone composition pairing (a) an interactive **Instant Composer** inside the `640px` rail (`#fafafa` field, topic selector, live character counter, `#0a0a0a` `Publish` pill) that prepends new entries immediately with `.mf-row-insert`, and (b) a **Stream Velocity Telemetry Card** featuring layered hairline framing, interactive `24h` / `7d` window switcher, labeled time grid, `tabular-nums` KPI strip, and opaque rounded SVG badges with zero label collisions.
- **How It Works & Live Preview Rail**: Three concise monochrome steps (`Draft in 280 chars` → `Publish to hairline rail` → `Branch verified replies`) followed by live feed rows and a token swatch strip.

## 2. Stream Workspace (`Following` / `For You` / `Media`)
- **Rail Header Tabs**: Equal-width `Following`, `For You`, and `Media` tabs separated by a `1px` bottom hairline; the active tab renders a `2px` jet underline animated via `.mf-tab-indicator`.
- **Post Row Anatomy**: `36px` circular avatar (`1px` hairline border), author display name (`600`), optional `#2563eb` `<SealCheck weight="fill" />` verified badge, `@handle`, optional cobalt `· Topic` tag, right-aligned `tabular-nums` timestamp (`relative` or `exact` driven by Settings), `15px`/`21px` prose, optional `8px`-rounded media or dispatch attachment, and 4 interactive actions (`Heart` pop, `ChatCircle` reply drawer toggle, `Repeat` spin snap, `Copy` link).
- **Inline Reply Drawer**: Clicking `Reply` expands a clean `#fafafa` reply spine right beneath the parent post where users can submit a live reply that appends immediately and increments the reply counter.

## 3. Activity & Mentions Inbox (`Mentions`)
- **Filter Controls**: Full-width `#fafafa` search field filtering by `@handle`, post text, or topic paired with a custom keyboard-accessible `<MicrofeedSelect />` type filter (`All activity`, `Mentions`, `Replies`, `Reposts`, `Verified`) whose `Escape` key closes the listbox in capture phase before parent modals.
- **Result Count & Reset**: Displays `tabular-nums` match totals (`"Showing 6 of 8 events"`) and an explicit `"Reset filters"` button inside empty states.
- **Conversation Inspection Drawer**: Clicking any mention row opens a crisp detail panel showing the parent post, full reply chain, author verification status, and an inline quick-reply form without losing the current filter state.

## 4. Conversation Detail View
- **Vertical Spine**: Connects parent post to sequential replies using a `2px` hairline vertical connector aligned under the `36px` circular avatar center (`left: 17px`).
- **Context Actions**: Preserves back navigation to the exact `Stream` tab or `Mentions` filter, displays full exact timestamps (`2026-12-04 · 14:22 UTC`), engagement breakdown (`Likes`, `Replies`, `Reposts`), and quick reply box.

## 5. Settings Console (Propagates Live to Stream & Mentions)
- **Grouped by Target Screen**:
  - **Reading Rail (`Stream`)**: Toggle `Compact hairline density` (`10px` vs `14px` vertical post padding), switch `Timestamp format` (`Relative "14m"` vs `Exact "14:22 UTC"`), and choose `Default Stream tab`.
  - **Appearance & Theme**: Toggle `Dark monochrome mode` (`#101010` / `#181818` / `#f5f5f5` inverted pill).
  - **Mentions Inbox (`Mentions`)**: Choose `Default activity filter` (`All`, `Mentions`, `Replies`, `Reposts`).
- **Draft & Persistence Lifecycle**: Edit settings in draft state, click `Save preferences` to apply across target screens with a polite `role="status"` confirmation banner, or click `Restore defaults`. Clearly label session-local persistence.

## 6. Documentation & Pack Quickstart (`Docs`)
- **CLI & Registry Copy**: One-click copy blocks for `npx uikits-md add microfeed --platform all --out .` and `npx shadcn@latest add https://uikits.tech/r/microfeed.json`, displaying `"Copied"` confirmation or graceful clipboard error messaging.
- **Spec & Template Index**: Lists all 27 pack files, core semantic CSS variables, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing & Membership Tiers (`Verified Pro`)
- **Tier Structure**: Three clean monochrome columns separated by `1px` hairlines (`Reader Free`, `Verified Pro` highlighted with a `#2563eb` cobalt badge and `#0a0a0a` primary pill CTA, and `Editorial Team`).
- **Billing Toggle**: Monthly / Annual switch updating `tabular-nums` pricing immediately with zero layout jitter, plus clear feature comparison rows (custom domain verification, extended 1,000-char dispatches, scheduled reply queues, exportable analytics).

## 8. Authentication & Sign-In Panel
- **Companion Sign-In Card**: Soft `#f5f5f5` (`#1d1d1d` dark) `24px`-rounded card in the right companion column with `1px` hairline outline, single-click passkey/handle sign-in tile (`#ffffff` / `#181818`), email/handle input validation, explicit demo notice, and clear inline `role="alert"` error states.

## 9. Create & Edit Entry Form (`ReplyComposerModal`)
- **Fields**: Topic tag input, auto-focused multi-line message textarea (`280` char budget), audience selector (`Everyone`, `Followers`, `Mentions`), live `tabular-nums` remaining counter turning `var(--destructive)` when exceeded, `Cancel` / `Escape`, and `Publish` pill CTA.
- **Observable Result**: Published posts prepend straight into `Home` and `Stream` feeds with `.mf-row-insert` motion and trigger a confirmation toast.

## 10. Empty, Loading & Error States
- **Loading Skeleton**: Hairline-divided rows containing `36px` circular avatar discs and two quiet monochrome bars matching exact post height (`CLS === 0`).
- **Empty State**: Centered `15px` message inside the `640px` rail with muted explanation and a single pill `"Reset filters"` button.
- **Error Banner**: `1px solid var(--destructive-border)` frame over `var(--destructive-wash)` with crisp error cause and a working `"Retry sync"` button.

## 11. Shared Footer
- **Consistent Across All Screens**: Displays the `Microfeed` mark, version pill (`v2.2.0`), direct links to all 6 preview screens, standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation, and a `"Back to top"` smooth-scroll action.
