# CONTENT.md — Skylight — Conversational AI Voice & Microcopy Guide (v2.2.0)

Skylight copywriting sounds like a calm, transparent research assistant—concise, grounded, respectful of attention, and free of exaggerated AI hype or borrowed third-party proof points.

---

## 1. Editorial Voice & Conversational Principles

- **Quiet Confidence Over Hype**: State concrete capabilities (`"Reason step by step with cited sources"`, `"Compare two rollout plans"`) instead of inflated clichés (`"supercharge your magic AI workflow"`, `"unlimited next-gen intelligence"`).
- **Verb-Led Action Labels**: Use specific conversational actions (`"New Conversation"`, `"Start Chat"`, `"Stop Response"`, `"Reset Persona Filters"`, `"Copy Prompt"`, `"Insert Citation"`). Avoid vague `"Submit"` or `"Click Here"` buttons.
- **Transparent System Status**: Clearly communicate when `Deep Reason` or `Web Search` is active (`"Reasoning with Skylight-4.2..."`, `"Grounded · 2 sources"`, `"Stopped by user at 312 tokens"`).
- **Short Starter Prompts**: Keep frosted glass suggestion pills under `68` characters so they stay crisp on one or two lines across desktop and mobile (`"Summarize key risks in our Q4 migration checklist"`).

---

## 2. Tabular Numeric Formatting Rules

Every metric, budget, and timing readout MUST render in `font-mono tabular-nums`:
- **Token Counts & Context Windows**: Compact k-notation (`~42 tok`, `4.2k`, `64k ctx`, `128k ctx`, `200k ctx`).
- **Streaming Speed & Latency**: Explicit unit suffix without space jitter (`94 tok/s`, `210ms`, `1.4s`).
- **Citations**: Bracketed sequential integers (`[1]`, `[2]`, `[3]`) paired with concise host/path labels (`docs.example.com/brief`).
- **Pricing & Seat Counts**: Whole currency units (`$0/mo`, `$24/mo`, `$68/seat`) and integer utilization ratios (`18 / 25 seats`).
- **Temperatures & Confidence**: Fixed decimal precision (`0.20`, `0.70`, `98.4%`).

---

## 3. UI State Copy Templates

| UI State | Skylight Copy Pattern |
| :--- | :--- |
| **Composer Placeholder** | `Ask anything, reason step by step...` |
| **Streaming Status** | `Reasoning with Skylight-4.2...` (paired with accessible `Stop response stream` control) |
| **Empty Persona Search** | Heading: `No personas match those filters.` · CTA: `Reset Persona Filters` |
| **Empty Conversation Rail** | `No saved sessions yet. Send a prompt below to begin.` |
| **Gateway Timeout Error** | `Model gateway timed out (504). Your draft prompt has been preserved.` · CTA: `Retry Request` |
| **Rate-Limit Warning** | `Deep Reason quota at 90% (45 / 50 runs today). Switch to Skylight-Fast for instant replies.` |
| **Clipboard Fallback** | `Clipboard access is unavailable in this browser context.` |
| **Purge History Confirm** | `Purging session history permanently removes 48 conversations and 12 custom drafts. Type PURGE HISTORY to confirm.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Neutral Brand & Assistant Names**: `Skylight`, `Skylight Labs`, `Northstar Analyst`, `Kestrel Editor`, `Vesper Architect`, `Arbor Strategist`, `Helios Tutor`, `Cinder Ops`, `Loomis Reviewer`.
- **Approved Model Identifiers**: `Skylight-4.2`, `Skylight-Reason`, `Skylight-Fast`.
- **Approved Sample Domains & Contacts**: `docs.example.com`, `research.example.com`, `hello@example.com`, `alex@example.com` (RFC 2606 domains strictly).
- **Strict Brand Safety**: Never reference third-party AI labs, competing chat apps, or proprietary model names anywhere in sample conversations, seed JSON, or docs.
- **Truncation Safety**: Apply `truncate` and `min-w-0` on sidebar session titles, persona headers, and header persona pills so long user prompts never push horizontal overflow on `390px` mobile viewports.
