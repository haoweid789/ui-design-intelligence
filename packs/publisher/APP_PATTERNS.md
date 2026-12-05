# APP_PATTERNS.md — Publisher — Independent Press

Complete 11-screen architectural blueprint unified around one coherent independent-publishing workflow: **drafting a member issue, projecting 0%-fee subscriber revenue, filtering reader cohorts, and configuring studio defaults**.

---

## 1. Landing Page (`Home`)
- **Top Bar**: Sticky monochrome header with wordmark, 6 primary destinations, `⌘K` palette button, theme toggle, and compact `6px` black primary CTA (`New issue`).
- **Hero + Flagship Revenue & Audience Telemetry Card**:
  - Left column: Release pill, bold tight-tracked Inter display headline (`Turn independent writing into durable reader revenue.`), clear editorial value statement, primary `6px` black CTA + outline secondary CTA.
  - Right column: Dark obsidian (`#15171a`) specular-framed telemetry card featuring live Paid Member (`250`–`25,000`) and Monthly Price (`$5`–`$25`) sliders, Monthly/Annual mix toggle, instant Net Annual Revenue (`0% fee`) & Fee Savings readout (`tabular-nums`), and collision-free 12-month SVG revenue trajectory chart with opaque `rx="4"` milestone pills.
- **Alternating Bands**:
  - Cool slate (`#f3f5f8`): 3-step studio workflow backed by live state metrics.
  - Deep obsidian (`#15171a`): Independent publication showcase grid (`Northstar Review`, `Kestrel Dispatch`, `Vesper Quarterly`, `Arbor Press`).
  - Pure white (`#ffffff`): Georgia editorial pull quote + clickable token swatches + closing obsidian CTA band with `#30cf43` action button (`#15171a` ink).

## 2. Studio Workspace (`Issues`)
- **Primary Task**: Draft, gate, preview, and publish newsletter issues using `NewsletterIssueEditor.tsx`.
- **Interactive Controls**: Editable subject line and email excerpt, publication dropdown selector, `Free Public` vs `Paid Members` paywall toggle, delivery channel selector (`Web + Email`, `Email`, `Web`), and preview cutoff percentage slider.
- **Observable Feedback**: Instant reader inbox/web preview, live projected open rate %, conversion count, and MRR lift (with optional `Sparkline` toggled by Settings). Clicking **Publish issue** or **Save draft** validates required fields and prepends the new issue to the studio issue ledger immediately.

## 3. Activity & Directory (`Members`)
- **Primary Task**: Search and segment active readers by subscription tier and engagement health.
- **Controls**: Live text filter (name, email `@example.com`, member ID `MEM-*`, publication), custom keyboard tier selector (`All Tiers`, `Paid Annual`, `Paid Monthly`, `Comp`, `Free`), live matched count and visible MRR sum.
- **Empty State**: Crisp slate panel explaining zero matches with a one-click **Reset filters** button restoring defaults.

## 4. Slide-Over Detail Drawer (`Member Activity`)
- **Trigger**: Clicking any subscriber row opens a right-aligned slide-over panel (`role="dialog" aria-modal="true"`, `.pb-drawer-slide`).
- **Content**: Member ID, tier `StatusBadge`, publication, 30-day open rate %, MRR, Lifetime Value (LTV), tenure, recent issue click timeline, and live tier actions (`Upgrade to Annual`, `Grant Comp Access`, `Open Issue Studio`).
- **Dismissal**: Pressing `Escape` closes the drawer cleanly and restores keyboard focus to the triggering row without closing outer panels.

## 5. Audience-Tier Pricing (`Creator Plans`)
- **Billing Toggle**: Crisp `6px` segmented toggle switching between `Annual (Save 20%)` and `Monthly` rates.
- **Audience Slider**: Interactive subscriber-count scale (`1,000` to `50,000` active members) updating all 4 tier cards (`Starter`, `Creator`, `Team`, `Publisher Pro`) dynamically with `tabular-nums`, `0% fee` growth badges, compact `6px` black CTAs, and a structured capability comparison matrix.

## 6. Studio Settings (`Settings`)
- **Live Draft Lifecycle**: Changes stage in draft state until the user clicks **Save settings** (or restores via **Reset defaults**). Displays explicit session-persistence scope (zero external calls).
- **Target Screen Propagation**:
  1. `Show MRR sparklines` -> toggles inline sparklines inside `Issues` telemetry and `Members` table.
  2. `Default issue access` (`Free` / `Paid`) -> sets default paywall gate in `Issues`.
  3. `Default member tier filter` -> updates active tier selection in `Members`.
  4. `Dark studio theme` -> switches all surfaces between Light (`#ffffff`/`#f3f5f8`) and Dark (`#111316`/`#1a1d22`).

## 7. Documentation & Install Hub (`Docs`)
- CLI (`npx uikits-md add publisher --platform all --out .`) and registry (`npx shadcn@latest add https://uikits.tech/r/publisher.json`) quickstart snippets with clipboard copy confirmation and visible fallback error state if clipboard API access is blocked.
- Complete 7-template inventory, core token matrix, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 8. Authentication (`Studio Sign-In`)
- Clean single-column centered card (`max-width: 420px`) on `#f3f5f8` slate ground: email field with explicit `<label>`, validation errors in `var(--destructive)`, magic-link confirmation state clearly marked as simulated in preview environments, and focus-visible `2px` growth-green outlines.

## 9. Create & Edit Forms
- Always pair `<label htmlFor>` with inputs, inline character/field validation on submit (`role="alert"`), deterministic **Save draft** vs **Publish** action separation, and accessible `aria-live="polite"` confirmation banners.

## 10. Loading, Empty & Error States
- **Loading**: Subtle pulse skeletons (`.pb-signal-dot` paused offscreen and frozen under reduced motion) matching final row height to maintain `CLS === 0`.
- **Empty**: Neutral slate callout with primary recovery action (`Reset filters` or `Compose first issue`).
- **Error**: Crisp crimson border (`--pb-crimson-border`) + wash (`--pb-crimson-wash`) with retry or manual fallback instructions.

## 11. Shared Footer
- Anchored on deep obsidian (`#15171a` light / `#0a0c0e` dark) with publication mark, version badge, all 6 demo screen buttons, pack resource links, `99.98% delivery` uptime chip, and a keyboard-accessible **Back to top** control.
