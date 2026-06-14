# AidWise — Prototype Route & Component Structure

> Companion file to `prototype_spec.md`.
> This file is the **structural map** — routes, components, context, and data flow.
> Use `prototype_spec.md` for _what_ each page does. Use this file for _where_ code lives.

---

## Route Map

```
/ ──────────────────────── Landing Page
/demo ──────────────────── Role Selector
/ngo ───────────────────── NGO Admin Dashboard
/ngo/verification ──────── KYB Verification (UC1.1)
/ngo/campaign ──────────── Campaign Builder + AI Budget Parser (UC2.1 + UC2.2)
/donor ─────────────────── Campaign Discovery / Browse
/donor/donate/[id] ─────── Donation Checkout + Allocation (UC2.3)
/admin ─────────────────── Super-Admin Dashboard
/admin/audit ───────────── AI Disbursement Audit (UC4.1)
/impact ────────────────── Impact Ledger + AI Report (UC5.1)
```

---

## Demo Flow (Linear Path)

```
/ → /demo → /ngo/verification → /ngo/campaign → /donor → /donor/donate/1 → /admin/audit → /impact → /
```

Each page has exactly one primary CTA that advances this path.

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx                   Root layout — renders <Sidebar> + <main>
│   ├── globals.css                  Global dark-mode base styles
│   ├── page.tsx                     /  — Landing Page
│   ├── demo/
│   │   └── page.tsx                 /demo — Role Selector (3 cards)
│   ├── ngo/
│   │   ├── page.tsx                 /ngo — NGO Admin Dashboard
│   │   ├── verification/
│   │   │   └── page.tsx             /ngo/verification — KYB form + AI result
│   │   └── campaign/
│   │       └── page.tsx             /ngo/campaign — Campaign form + AI budget parser
│   ├── donor/
│   │   ├── page.tsx                 /donor — Campaign card grid
│   │   └── donate/
│   │       └── [id]/
│   │           └── page.tsx         /donor/donate/[id] — Checkout + allocation sliders
│   ├── admin/
│   │   ├── page.tsx                 /admin — Super-Admin dashboard
│   │   └── audit/
│   │       └── page.tsx             /admin/audit — AI audit form + result panel
│   └── impact/
│       └── page.tsx                 /impact — Impact metrics + audit ledger + publish
│
├── components/
│   ├── Sidebar.tsx                  Left nav — links + role switcher pill
│   ├── ClientLayoutWrapper.tsx      Wraps layout in DemoContext provider
│   ├── AILoadingSteps.tsx           Reusable animated step-by-step AI loader
│   ├── StatusBadge.tsx              Color-coded status pill (VERIFIED, MATCH, etc.)
│   ├── ProgressRing.tsx             SVG circular progress indicator (for score %)
│   ├── CampaignCard.tsx             Card used in /donor grid
│   ├── AllocationSliders.tsx        Pie chart + draggable sliders (shared: campaign + donate)
│   └── AuditFieldRow.tsx            Single row in the audit field-comparison table
│
├── context/
│   └── DemoContext.tsx              Global demo state (role, verification status, audit scenario)
│
└── lib/
    └── mock-data.ts                 All mock data — single source of truth
```

---

## Context API

**File:** `/src/context/DemoContext.tsx`

```typescript
interface DemoContextValue {
  // Current active role shown in sidebar
  activeRole: "ngo" | "donor" | "admin"
  setActiveRole: (role: "ngo" | "donor" | "admin") => void

  // NGO verification state (toggled on /ngo/verification)
  verificationStatus: "PENDING" | "VERIFIED" | "LOCKED"
  setVerificationStatus: (s: "PENDING" | "VERIFIED" | "LOCKED") => void

  // Audit scenario toggle (MATCH vs MISMATCH demo)
  auditScenario: "match" | "mismatch"
  setAuditScenario: (s: "match" | "mismatch") => void

  // Resets all state — called by "Restart Demo" on /impact
  resetAllData: () => void
}
```

---

## Shared Components

### `<AILoadingSteps>`
Used on: `/ngo/verification`, `/ngo/campaign`, `/admin/audit`

```typescript
interface Step {
  label: string      // e.g. "Checking ROS/SSM Government Registry..."
  durationMs: number // How long this step takes before auto-advancing
}

interface AILoadingStepsProps {
  steps: Step[]
  onComplete: () => void  // Called after all steps finish; parent shows result
}
```

**Renders:** Vertical list of steps. Each step shows a spinner (active) or checkmark (done). Steps advance automatically using `setTimeout`. The component is self-contained and stateless from the parent's perspective — parent just waits for `onComplete`.

---

### `<AllocationSliders>`
Used on: `/ngo/campaign` (NGO sets defaults), `/donor/donate/[id]` (donor customises)

```typescript
interface SubGoal {
  name: string
  percentage: number
  amountMyr: number
}

interface AllocationSlidersProps {
  subGoals: SubGoal[]
  totalAmount: number
  onChange?: (updated: SubGoal[]) => void  // Optional — read-only if omitted
  readOnly?: boolean
}
```

**Behaviour:**
- Dragging one slider auto-rebalances the remaining sliders proportionally to sum to 100%
- Recharts `<PieChart>` updates live as sliders change
- RM amounts recalculate from `(percentage / 100) * totalAmount`

---

### `<StatusBadge>`
```typescript
type BadgeStatus =
  | "VERIFIED" | "LOCKED" | "PENDING"
  | "MATCH" | "MISMATCH"
  | "LIVE" | "DRAFT" | "PENDING_APPROVAL"
  | "AUTO_APPROVED" | "FLAGGED"

interface StatusBadgeProps {
  status: BadgeStatus
  size?: "sm" | "md"
}
```

Color map (Tailwind — light mode):
- VERIFIED, MATCH, LIVE, AUTO_APPROVED → `bg-green-50 text-green-700 border border-green-200`
- LOCKED, MISMATCH, FLAGGED → `bg-red-50 text-red-700 border border-red-200`
- PENDING, PENDING_APPROVAL → `bg-amber-50 text-amber-700 border border-amber-200`
- DRAFT → `bg-slate-100 text-slate-600 border border-slate-200`

---

## Mock Data Structure

**File:** `/src/lib/mock-data.ts`

| Export | Used on |
|---|---|
| `MOCK_NGO` | `/ngo/verification`, `/ngo`, sidebar |
| `MOCK_CAMPAIGN` | `/ngo/campaign`, `/donor/donate/[id]`, `/impact` |
| `MOCK_ALL_CAMPAIGNS` | `/donor` (campaign grid) |
| `MOCK_AUDIT_MATCH` | `/admin/audit` (default/happy path) |
| `MOCK_AUDIT_MISMATCH` | `/admin/audit` (toggle scenario) |
| `MOCK_IMPACT` | `/impact` |
| `MOCK_AUDIT_LEDGER` | `/impact` (ledger table) |
| `MOCK_PLATFORM_STATS` | `/` (landing), `/admin` |

---

## Page → Component Dependency Map

```
/ (Landing)
  └── CountUpNumber (inline or util)
  └── ProblemCard (inline)
  └── StepFlow (inline 5-step diagram)

/demo
  └── RoleCard (inline — 3 cards)

/ngo/verification
  └── AILoadingSteps
  └── StatusBadge
  └── ProgressRing

/ngo/campaign
  └── AILoadingSteps
  └── AllocationSliders  ← Recharts PieChart inside

/donor
  └── CampaignCard (× 3)
  └── StatusBadge (VERIFIED on NGO name)

/donor/donate/[id]
  └── AllocationSliders (donor preference)
  └── SuccessModal (inline)

/admin/audit
  └── AILoadingSteps
  └── StatusBadge
  └── AuditFieldRow (× 4)

/impact
  └── StatusBadge
  └── CountUpNumber (× 4 metrics)
  └── AuditLedgerTable (inline)

Sidebar (global)
  └── StatusBadge (verification status)
  └── RoleSwitcher (pill)
```

---

## Navigation Rules

1. **Sidebar is always rendered** — included in `layout.tsx`, visible on all routes
2. **Active link** highlighted based on `usePathname()`
3. **Role switcher** in sidebar changes `activeRole` in DemoContext and updates sidebar link grouping
4. **Mobile breakpoint** (`< md`): sidebar hidden, bottom nav shown instead
5. **Back navigation**: each demo-flow page has a back arrow (← ) that goes to the previous step in the linear flow

---

## Key Invariants (never break these)

| Invariant | Implementation |
|---|---|
| Mock data is the single source of truth | Never hardcode values in page components — always import from `mock-data.ts` |
| No real API calls | No `fetch()`, no `axios`, no server actions that hit external URLs |
| AI loading is always animated | Never show results without first playing `<AILoadingSteps>` |
| AllocationSliders always sum to 100% | Enforce in `onChange` handler — redistribute remainder proportionally |
| Restart Demo resets all state | `resetAllData()` in context sets everything back to initial values |
| Status badges are always color-coded | Always use `<StatusBadge>` — never render status text with ad-hoc Tailwind classes |
