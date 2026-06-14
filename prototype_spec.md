# AidWise — Hackathon Prototype Spec
> **Event:** DIGITEX 2026 · Faculty of Computing, UTM
> **Goal:** A premium, clickable demo that tells a compelling 3-minute story to judges.
> **Rule:** Zero backend. Zero auth. Zero real payments. Mock data only.

---

## 1. What AidWise Is (Product Context)

**Tagline:** Transparent · Verified · Accountable

AidWise is an AI-powered NGO crowdfunding platform that digitises the entire donation lifecycle — from KYB-grade NGO verification, through AI-audited fund disbursement, to public impact reporting.

### The 4 Problems It Solves (use on the landing page)

| Problem | Current State | AidWise Solution |
|---|---|---|
| Unverified NGOs | No standard digital process | Dual-tier KYB: Govt API + AI bank statement cross-validation |
| Zero Accountability | Donors have no visibility into how funds are spent | Immutable AI-verified audit ledger published publicly on every campaign |
| Manual LHDN Compliance | Tax forms (Borang Dermaan) processed entirely by hand | Automated CP8 PDF receipt generation |
| Manual Fund Allocation | NGO admins manually categorise budget items | AI parses uploaded budget documents and auto-generates structured sub-goals |

### User Roles (show role switcher in demo)
- **Donor** — browse campaigns, donate online, set sub-goal allocation preference
- **NGO Admin** — get verified, create campaigns, log offline cash donations, request fund disbursements via AI spend audit
- **Super-Admin** — approve campaigns, review AI-flagged disbursements, record override decisions

---

## 2. Demo Strategy (Hackathon Best Practice)

### The Golden Rule
> Judges don't use your app. They **watch** you use it. Design every screen for the **presenter**, not the user.

### The 3-Minute Demo Flow
Build the prototype to follow this exact linear story. Every screen must have a clear "Next" action.

```
/ (Landing)
  ↓ "Explore the Demo"
/demo (Role Selector)
  ↓ "Start as NGO Admin"
/ngo (NGO Workspace Dashboard)
  ↓ "KYB Verification"
/ngo/verification (KYB Verification)
  ↓ "Verify" → loading → VERIFIED ✓
/ngo/campaign (Campaign Builder + AI Budget Parser)
  ↓ "Generate Allocation" → AI animation → Pie chart
/donor (Donor Discovery — Campaign Browse)
  ↓ "Donate Now"
/donor/donate/[id] (Online Donation Checkout + Allocation Sliders)
  ↓ "Confirm Donation" → Success
/ngo/disbursement (Fund Disbursement Request — NGO uploads quotation + receipt)
  ↓ "Submit for AI Audit" → MATCH VERIFIED ✓
/ngo/publish-report (Publish Report Form — NGO Admin action, mock field uploader)
  ↓ "Log to Immutable Impact Ledger" → Success → redirects to /impact
/impact (Public Impact Ledger — Read-only Public Ledger)
/donor/contributions (My Contributions — transaction history table + mock PDF receipts)

[Sidebar branch: Super-Admin]
/admin (Super-Admin Dashboard — platform metrics + tasks queue)
  ↓ "Review NGO" / "Review"
/admin/kyb (KYB Registration Reviews — list and detail drawers)
/admin/campaigns (Campaign Setup Approvals — list and verify triggers)
/admin/audit (Flagged Disbursement Override — override review workspace)
```


### Hackathon Prototype Principles
1. **Mock, don't fake** — pre-fill forms with realistic Malaysian data (NGO names, RM amounts, real categories)
2. **Every button does something** — no dead ends; every click advances the story
3. **AI moments must feel magical** — loading spinners with animated status steps, not a plain spinner
4. **Numbers tell the story** — show impact stats prominently: RM raised, audit confidence scores, campaign counts
5. **One happy path** — don't build edge cases; but do show the LOCKED/MISMATCH states as demo contrast toggles
6. **Role boundaries matter** — NGOs upload documents and request disbursements; Super-Admins only review and override flagged items

---

## 3. Design System

### Style References
- Stripe (clean, premium SaaS)
- Linear (dark mode, smooth animations)
- Vercel (minimal, confident typography)

### Color Palette
```
Primary:      #2563EB  (Blue-600)    — CTAs, active nav links, primary buttons
Primary Hover: #1D4ED8  (Blue-700)    — button hover state
Accent:       #0D9488  (Teal-600)    — secondary highlights, allocation chart
Success:      #16A34A  (Green-600)   — VERIFIED, MATCH, approved states
Warning:      #D97706  (Amber-600)   — PENDING, awaiting review
Danger:       #DC2626  (Red-600)     — LOCKED, MISMATCH, error states

Background:   #F8FAFC  (Slate-50)    — page background (off-white, not pure white)
Surface:      #FFFFFF  (White)       — cards, modals, panels
Surface Alt:  #F1F5F9  (Slate-100)   — table rows, input backgrounds, subtle sections
Border:       #E2E8F0  (Slate-200)   — card borders, dividers
Border Focus: #2563EB  (Blue-600)    — input focus ring

Text Primary: #0F172A  (Slate-900)   — headings, body text
Text Secondary:#475569 (Slate-600)   — subtext, labels, descriptions
Text Muted:   #94A3B8  (Slate-400)   — placeholders, disabled states
```

### Typography
- Font: **Inter** (Google Fonts)
- Headings: font-weight 700, letter-spacing -0.025em (tight)
- Subheadings: font-weight 600
- Body: font-weight 400, line-height 1.6
- Labels / badges: font-weight 500, text-xs uppercase tracking-wide

### Component Style
- **Cards:** `bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow`
- **Page background:** `bg-slate-50` — subtle warm off-white, not glaring pure white
- **Buttons (primary):** `bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-medium transition-all`
- **Buttons (secondary):** `bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg`
- **Inputs:** `bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500`
- **Section headers:** Left-aligned, `text-slate-900 font-bold` with a blue left-border accent on key sections
- **Dividers:** `border-slate-100` — subtle, not harsh
- **Animations:** Framer Motion — fade-in-up on page load, staggered card reveals
- **AI result panels:** `bg-blue-50 border border-blue-100 rounded-xl` — light blue tint to feel intelligent/active

### Status Badge Colors (light-mode variants)
| Status | Background | Text | Border |
|---|---|---|---|
| VERIFIED | `bg-green-50` | `text-green-700` | `border-green-200` |
| LOCKED | `bg-red-50` | `text-red-700` | `border-red-200` |
| PENDING | `bg-amber-50` | `text-amber-700` | `border-amber-200` |
| MATCH VERIFIED | `bg-green-50` | `text-green-700` | `border-green-200` |
| MISMATCH | `bg-red-50` | `text-red-700` | `border-red-200` |
| LIVE | `bg-blue-50` | `text-blue-700` | `border-blue-200` |
| DRAFT | `bg-slate-100` | `text-slate-600` | `border-slate-200` |

---

## 4. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) | File-based routing = fast page creation |
| Language | TypeScript | Type safety, better DX |
| Styling | Tailwind CSS | Rapid utility-first styling |
| Components | shadcn/ui | Pre-built accessible components |
| Charts | Recharts | Pie charts for budget allocation |
| Animation | Framer Motion | Smooth page transitions and AI loading states |
| State | React useState / Context | No backend needed |
| Mock Data | Local TypeScript constants | In `/src/lib/mock-data.ts` |
| Deployment | Vercel | One-click deploy, free tier |

**Do NOT implement:**
- Authentication / JWT
- Payment gateway (FPX / DuitNow)
- OCR / Gemini API calls
- Government API (ROS / SSM)
- Database (MySQL / PostgreSQL)
- Laravel backend
- Laravel Queues
- AES-256 encryption
- CP8 PDF generation
- Push notifications (Firebase)

---

## 5. Page Specifications

### 5.1 `/` — Landing Page

**Purpose:** Hook judges in the first 10 seconds.

**Sections (top to bottom):**
1. **Hero** — headline: *"AI-Powered NGO Crowdfunding. Transparent. Verified. Accountable."* + sub-headline + CTA button: "See How It Works" → `/demo`
2. **Problem Statement** — 4-card grid using the table from §1 above (animated on scroll)
3. **How It Works** — 5-step horizontal flow diagram: `Dual-Tier Verification → Smart Campaign Creation → Omnichannel Collection → AI-Audited Disbursements → Immutable Ledger & Impact`
4. **Platform Stats** — 3 animated count-up numbers: `12 Verified NGOs`, `RM 847,200 Raised`, `98.6% Audit Accuracy`
5. **CTA Banner** — "Explore the Demo" button → `/demo`

**Mock data:** Pre-hardcoded stats. No fetch.

---

### 5.2 `/demo` — Role Selector

**Purpose:** Orient the judge. Let them choose a perspective.

**Layout:** 3 large clickable cards, centered.

| Card | Role | Description | Route |
|---|---|---|---|
| 🏢 | NGO Admin | Verify your NGO, build a campaign, request disbursements | `/ngo/verification` |
| 💙 | Donor | Browse campaigns, donate, set impact allocation | `/donor` |
| 🛡️ | Super-Admin | Review flagged disbursements, approve campaigns | `/admin/audit` |

**Note:** For the demo presentation, always start with NGO Admin → the full linear flow.

---

### 5.3 `/ngo/verification` — KYB Verification

**Purpose:** Show the AI-powered trust gatekeeping.

**Layout:** Two-panel — form on left, result panel on right.

**Form fields (pre-filled with mock data):**
- Organisation Name: `Helping Hands Foundation`
- Registration Number: `PPM-003-10-01012015` (ROS format)
- Bank Name: `Maybank`
- Bank Account Number: `1234-5678-9012`
- Upload Bank Statement: fake file upload button (no actual file processing)

**On click "Verify NGO" button:**
1. Show AI loading animation with 3 animated status steps:
   - `⟳ Checking ROS/SSM Government Registry...` → `✓ Entity Active`
   - `⟳ Extracting bank statement via AI...` → `✓ Account Holder Matched`
   - `⟳ Cross-validating account number...` → `✓ Account Number Matched`
2. Reveal result card:
   - **Verification Score:** `96 / 100` (animated progress ring)
   - **Status badge:** `VERIFIED` (green)
   - **Tier breakdown:** Govt API +40 · Name Match +35 · Account Match +21

**Toggle to show the LOCKED state** (for contrast):
- Add a small "Show Fraud Scenario" toggle
- When toggled: rerun animation, show MISMATCH on step 3, result shows `LOCKED` (red), `Score: 40/100`

**CTA:** "Create Campaign →" → `/ngo/campaign`

---

### 5.4 `/ngo/campaign` — Campaign Builder + AI Budget Parser

**Purpose:** Show AI reducing NGO admin friction.

**Step 1 — Campaign Details form:**
- Campaign Name: `Clean Water for Orang Asli, Pahang`
- Description: pre-filled textarea
- Target Amount: `RM 50,000`
- Start / End Date: pre-filled

**Step 2 — AI Budget Allocation (the "magic moment"):**
- Button: `Upload Budget Document`  → fake file input (accept .pdf, .xlsx, .docx — no actual parsing)
- Button: `Generate AI Allocation` → triggers loading animation:
  - `⟳ Parsing budget document...`
  - `⟳ Identifying spending categories...`
  - `⟳ Generating sub-goal allocation...`
- Reveal: **Pie chart** + **interactive sliders** (sliders adjust percentages, chart updates live)

**Mock allocation output:**
| Sub-Goal | % | RM Amount |
|---|---|---|
| Water Infrastructure | 40% | RM 20,000 |
| Medical Supplies | 25% | RM 12,500 |
| Community Education | 20% | RM 10,000 |
| Field Operations | 15% | RM 7,500 |

- Sliders must be interactive (draggable), chart must update in real-time
- System auto-rebalances to maintain 100% total (show this behaviour)

**CTA:** "Submit for Approval →" → show a toast: "Campaign submitted. Awaiting Super-Admin approval." → then navigate to `/donor`

---

### 5.5 `/donor` — Campaign Discovery

**Purpose:** Show the donor-facing marketplace.

**Layout:** Header with search/filter + campaign card grid (2–3 columns)

**Mock campaigns (show 3–4 cards):**

| # | Name | NGO | Raised | Target | % |
|---|---|---|---|---|---|
| 1 | Clean Water for Orang Asli, Pahang | Helping Hands Foundation | RM 32,400 | RM 50,000 | 64.8% |
| 2 | School Rebuilding — Kelantan Flood | Yayasan Harapan | RM 18,750 | RM 30,000 | 62.5% |
| 3 | Food Aid — Urban Poor, KL | MERCY Malaysia | RM 71,200 | RM 80,000 | 89.0% |

**Each card shows:**
- Campaign cover image (generate a placeholder gradient)
- Campaign name, NGO name
- Progress bar (animated fill on page load)
- RM raised / RM target
- `VERIFIED` badge on the NGO name
- "Donate Now" button

**CTA:** Click "Donate Now" on campaign #1 → `/donor/donate/1`

---

### 5.6 `/donor/donate/[id]` — Online Donation Checkout

**Purpose:** Show donor-controlled allocation preference and LHDN compliance (key differentiators).

> **Design Note:** Cash donations are NOT collected here. Cash is a physical transaction handled by the NGO Admin via the Batch Cash Entry workflow. This page is for **online digital payments only**.

**Layout:** Single-column, 3-step stepped form with progress bar.

**Step 1 — Choose Amount:**
- Pre-set amounts: `RM 50 / RM 100 / RM 250 / RM 500`
- Custom amount input field
- Pre-select: `RM 100`
- Payment method display: FPX / DuitNow icons (non-functional, visual only)
- “I require a tax exemption receipt (CP8)” checkbox **(interactive)**

**Step 1.5 — LHDN Tax Form (Conditional):**
- *Reveals only if CP8 checkbox is checked.*
- Fields: Full Name (as per IC), IC / Passport Number, Full Address.
- Pre-fill with mock data: `Ahmad bin Yusuf`, `850101-14-5567`, `123 Jalan Ampang, 50450 KL`.

**Step 2 — Sub-Goal Allocation Preference:**
- Title: "Allocate your donation"
- Show the campaign’s sub-goals as adjustable sliders
- Default: campaign’s default split
- Donor can drag to customise (RM amounts update in real-time, auto-rebalancing)

**Step 3 — Compliance & Consent:**
- Donation summary card (pledge amount · sub-goal split · CP8 info if applicable)
- Mandatory consent checkbox: *“I acknowledge that any unused campaign funds after the 30-day expiry period will be securely rolled over into the NGO’s AI-audited Restricted General Fund for operational use.”*

**CTA:** “Confirm Pledge RM 100” → success screen:
- ✅ “Donation Successful”
- “Your RM 100 has been locked in escrow.”
- Allocation summary table (sub-goal · RM breakdown)
- Button: “📄 Download CP8 Tax Receipt (PDF)” – opens a mock CP8 receipt modal (shown only if CP8 was requested)
- Button: “View Impact Ledger” → `/impact`
- Link: “Back to Campaigns” → `/donor`

---

### 5.7 `/ngo/disbursement` — Fund Disbursement Request *(NGO Admin Action)*

**Purpose:** The flagship AI verification feature. Show how Gemini protects escrow funds before any payment is released.

> **Role Alignment:** It is the **NGO Admin** who initiates a disbursement request by uploading the vendor quotation and purchase receipt. The Super-Admin is NOT involved unless the AI returns a MISMATCH.

**Layout:** Single-column form, then animated result.

**Form fields:**
- Campaign selector: pre-selected `Clean Water Infrastructure — Rural Sabah`
- Purpose / Description: pre-filled `Purchase of HDPE pipes and water distribution pumps`
- Upload Vendor Quotation: file input (show filename: `vendor_quotation_borneo_pipes.pdf`)
- Upload Purchase Receipt: file input (show filename: `vendor_receipt_borneo_pipes.pdf`)
- "Load Sample Documents (Demo)" helper button

**On click "Submit for AI Audit" button:**
1. AI loading animation with status steps:
   - `⏳ Reading uploaded quotation document via Gemini Multimodal...`
   - `⏳ Extracting vendor details, line items & total amounts...`
   - `⏳ Cross-referencing with submitted receipt scans...`
   - `⏳ Reconciling against approved campaign sub-goal budget...`
2. Reveal result card with scenario toggle:

**MATCH result (default demo state):**
- Status: `MATCH VERIFIED` (green)
- AI Confidence: `98.5%`
- 3 indicator cards: Vendor Match ✓ | Amount Match ✓ | Line Items ✓
- Button: "Approve & Release Funds" (NGO Admin confirms release)
- Button: "View Public Impact Ledger"

**Demo toggle: "MISMATCH" scenario:**
- Status: `MISMATCH DETECTED — LOCKED` (red)
- Discrepancy table with 3 flagged fields
- Notice: "Escalated to Super-Admin for manual override review"
- Alert box: "A Super-Admin must log in to the Admin Dashboard to review and override this locked disbursement."

**CTA:** "View Public Impact Ledger" → `/impact`

---

### 5.7b `/ngo/batch-entry` — Offline Batch Cash Entry *(NGO Admin Action)*

**Purpose:** Demo the unique dual-input trust gate for offline cash donations collected at physical events.

> **Why this exists:** True cash donations are collected physically at events. Donors cannot submit cash on the web checkout. The NGO Admin logs them post-event in a batch table, uploading physical receipt duplicates for Gemini OCR validation.

**Layout:** Two-column — batch table left, sync monitor right.

**Form:**
- Campaign selector (LIVE campaigns only)
- Multi-row table with columns: Donor Name | Amount (RM) | Receipt Date | Receipt Scan
- "Add Receipt Row" button
- "Load Mock Event Data" button (pre-fills 3 rows with realistic Malaysian donor names)
- "Sync Cash Pledges" submit button (triggers row-by-row AI OCR animation)

**On submit:**
- Sync Monitor shows: `Row 1 of 3 OCR Audit Checking...`
- On success: green confirmation — "All cash entries matched. Campaign progress updated."
- On error (date mismatch): red alert listing the specific mismatch rows

---

### 5.8 `/admin` — Super-Admin Dashboard *(Hub + Tasks Queue)*

**Purpose:** Platform governance control panel. Super-Admin views platform metrics and executes validation actions from a tasks queue.

**Show:**
- **Platform Stats Row:**
  - NGOs Registered (dynamic: e.g. 13)
  - NGOs Verified (dynamic: e.g. 12)
  - Total Campaigns (dynamic count of campaigns)
- **Administrative Tasks Queue:** 3 distinct dynamic task cards:
  1. **KYB Registration Review**
     - Subtitle: "Pending NGO Profiles"
     - Text: `"Helping Hands Foundation is awaiting SSM/ROS match validation."` (if pending) or `"All organization profiles fully resolved."` (otherwise).
     - Action: "Review NGO" button opening the SSM comparison drawer.
  2. **Campaign Target Review**
     - Subtitle: "Pending Campaign Setup"
     - Text: `"Campaign \"{title}\" requires budget allocation approvals."` (if pending approval) or `"0 campaigns awaiting admin verification."` (otherwise).
     - Action: "Review" button (if pending) or a green "Completed" badge.
  3. **Spend Audits Review**
     - Subtitle: "Flagged AI Mismatches"
     - Text: `"{count} disbursements flagged by Gemini due to receipt mismatches."` (if mismatches exist) or `"Spend logs and invoices match automatically."` (otherwise).
     - Action: "Review Audit" button routing to `/admin/audit`.

---

### 5.9 `/admin/audit` — Flagged Disbursement Reviews *(Super-Admin Workspace)*

**Purpose:** Control console showing audit checks flagged by Gemini to override invoice document discrepancy locks.

**Show:**
- **Audit Logs Table:** Displays a logs table of all flagged audits including columns for Campaign/NGO name, Vendor name, Amount claimed, AI Confidence Score/Verdict, Audit Status, and Review button.
- **Manual Review Modal:** An `<AnimatePresence>` modal overlay that pops up when "Review Audit" is clicked, containing:
  - Locked disbursement summary card (campaign, vendor, amount)
  - Gemini MISMATCH alert badge & AI confidence scores
  - Discrepancy comparison table detailing line-item inconsistencies
  - Mandatory written justification textarea
  - "Override & Approve" (purple) and "Reject Disbursement" button actions
  - Inside-modal success states (Approved log + "View Ledger" CTA) or rejection screens.

---

### 5.10 `/impact` — Public Impact Ledger

**Purpose:** Close the transparency loop. Serves as a read-only public verification portal.

**Layout:** Full-width dashboard.

**Aggregate Stats (4 cards):**
- Total Donations Raised: `RM X,XXX`
- Verified Campaigns: count of LIVE and COMPLETED campaigns
- Escrow Disbursed: total AI-approved payouts
- AI Audit Reconciliations: total ledger records

**AI Assurance Banner:** "All disbursements triggered exclusively by matching invoice hashes to verified bank receipt uploads."

**Verified Campaign Delivery Milestones (feed):**
- Card per campaign with published impact report
- Each card: campaign title, donation count, AI summary text, 2 field photos
- Badge: `Gemini AI Verified Delivery`

---

### 5.10b `/ngo/publish-report` — Publish Impact Report *(NGO Admin Action)*

**Purpose:** Form workspace allowing verified NGOs to post milestone delivery updates to the ledger.

**Form Fields:**
- Campaign Select: dropdown listing all campaigns in context
- Mock Photo Uploader: drag & drop visual zone with a "Load Sample Field Photos" trigger that loads preselected field image previews in-place
- SSM & AI-Audited Spend Summary: justification textarea

**Submission Action:**
- Initiates sequential AI validation loading animation (Auditing balance sheet → Recording entry → Success)
- Invokes `publishImpactReport` callback (passing a mock beneficiary reach number under the hood)
- Redirects to `/impact` ledger view upon completion

---

### 5.10c `/donor/contributions` — My Contributions *(Donor Workspace)*

**Purpose:** Workspace for donors to review pledge histories and save CP8 tax exemption documentations.

**Show:**
- Summary cards: Total Contributed, Tax-Exempt Contributions (RM), Supported Campaigns Count.
- Transactions list: Table showing campaign title, date, amount (RM), channel, reference ID, and a mock PDF download button that prompts a toast notification upon clicking.

---

### 5.8b `/admin/kyb` — NGO KYB Registration reviews *(Super-Admin Workspace)*

**Purpose:** Control board showing registered NGOs on the platform to verify registry active status.

**Show:**
- List of NGOs: Helping Hands Foundation (context NGO) plus mock active registries.
- KYB verification status indicator and confidence scores.
- Review Action: Opens a details drawer with active SSM matching records, bank statement logs, and Approve/Lock decisions.

---

### 5.8c `/admin/campaigns` — Campaign Setup Approvals *(Super-Admin Workspace)*

**Purpose:** Dashboard listing platform campaigns to approve pending target budget splits.

**Show:**
- Campaign cards: Cover image, title, target amounts, raised amounts, and status badges.
- Action: "Approve & Activate" button for PENDING_APPROVAL campaigns that updates campaign status to LIVE.

---

### 5.11 `/ngo` — NGO Admin Workspace Hub

**Purpose:** Navigation hub and demo flow guide for the NGO Admin role.

**Show:**
- Header with NGO name + verification badge (VERIFIED / PENDING)
- "Next Step" guided banner — auto-detects current progress and shows the next demo action
- 4 stat cards: Verification status, Total Campaigns, Total Raised, Pending Audits
- **Wallet/Ledger Panel:**
  - Active Campaign Escrow: `RM 32,400` (blue card, pulsing dot, "Locked · Released post-AI receipt match only")
  - Restricted General Fund (Surplus Rollover): `RM 4,500` (slate card)
  - *Lock badge on General Fund:* "🔒 Surplus Rollover · Requires AI Disbursement Audit for operational access"
- Progress stepper (01 Verify → 02 Campaign → 03 Disburse → 04 Impact)
- Quick action cards: KYB Verification, Campaign Builder, Fund Disbursement, Batch Cash Entry, Impact Ledger

---

## 6. Navigation

### Sidebar (Desktop, always visible on role pages)
```
AidWise logo + "AidWise" text (top)
─────────────────
🏠  Home             /
⭐  Demo Flow        /demo
📊  Impact Ledger    /impact
─────────────────
[NGO Admin]
📊  Dashboard        /ngo
✅  KYB Verification /ngo/verification
📁  Campaign Builder /ngo/campaign
🧯  Fund Disbursement /ngo/disbursement   ← NGO uploads docs for AI audit
💵  Batch Cash Entry /ngo/batch-entry    ← Post-event offline cash intake
📝  Publish Report   /ngo/publish-report   ← Log milestone to public ledger
─────────────────
[Donor]
💙  Browse Campaigns /donor
📄  My Contributions /donor/contributions  ← Pledge histories & CP8 downloads
─────────────────
[Super-Admin]
🛡️  Admin Dashboard  /admin
✅  NGO KYB Reviews   /admin/kyb          ← SSM database validation list
📁  Campaign Approvals/admin/campaigns      ← Activate pending budget splits
⚠️  Override Flagged /admin/audit       ← Only for MISMATCH override review
```

> **Role Alignment Rule:** The document upload action (quotation + receipt) lives under NGO Admin. The Super-Admin `/admin/audit` page is strictly a review-and-override desk, shown only after a MISMATCH lock.

### Mobile (Bottom Navigation)
- Home | Demo | Campaign | Audit | Impact
- 5 tabs, icon + label

### Role Switcher (Sidebar, top of role sections)
- Pill switcher: `NGO Admin | Donor | Super-Admin`
- Switching changes sidebar highlight and shows a contextual banner

---

## 7. Mock Data File

All mock data lives in `/src/lib/mock-data.ts`. Never hardcode directly in components.

```typescript
// Key exports the file must provide:

export const MOCK_NGO = {
  name: "Helping Hands Foundation",
  registrationNumber: "PPM-003-10-01012015",
  registrationType: "ROS",
  bankName: "Maybank",
  bankAccountNumber: "1234-5678-9012",
  verificationScore: 96,
  verificationStatus: "VERIFIED", // or "LOCKED"
}

export const MOCK_CAMPAIGN = {
  id: "1",
  title: "Clean Water for Orang Asli, Pahang",
  description: "...",
  targetAmount: 50000,
  raisedAmount: 32400,
  donorCount: 247,
  status: "LIVE",
  subGoals: [
    { name: "Water Infrastructure", percentage: 40, amountMyr: 20000 },
    { name: "Medical Supplies",     percentage: 25, amountMyr: 12500 },
    { name: "Community Education",  percentage: 20, amountMyr: 10000 },
    { name: "Field Operations",     percentage: 15, amountMyr: 7500  },
  ],
}

export const MOCK_AUDIT_RESULT = {
  status: "MATCH", // or "MISMATCH"
  confidenceScore: 98.6,
  vendor: "Syarikat Paip Sdn Bhd",
  amount: 8500,
  fields: [
    { field: "Vendor Name",   quotation: "Syarikat Paip Sdn Bhd", receipt: "Syarikat Paip Sdn Bhd", match: true },
    { field: "Line Item 1",   quotation: "Water Pipe 200m @ RM 35/m", receipt: "Water Pipe 200m @ RM 35/m", match: true },
    { field: "Line Item 2",   quotation: "Pipe Fittings Set × 20 @ RM 75", receipt: "Pipe Fittings Set × 20 @ RM 75", match: true },
    { field: "Total Amount",  quotation: "RM 8,500.00", receipt: "RM 8,500.00", match: true },
  ],
}

export const MOCK_IMPACT = {
  familiesHelped: 127,
  litresPerDay: 15000,
  villagesCovered: 3,
  auditAccuracy: 100,
  auditLedger: [
    { date: "2026-06-10", amount: 8500, vendor: "Syarikat Paip Sdn Bhd", subGoal: "Water Infrastructure", verdict: "MATCH", confidence: 98.6 },
    { date: "2026-06-05", amount: 3200, vendor: "Klinik Komuniti Sdn Bhd", subGoal: "Medical Supplies",    verdict: "MATCH", confidence: 97.1 },
  ],
}

export const MOCK_ALL_CAMPAIGNS = [
  { id: "1", title: "Clean Water for Orang Asli, Pahang", ngo: "Helping Hands Foundation", raised: 32400, target: 50000 },
  { id: "2", title: "School Rebuilding — Kelantan Flood", ngo: "Yayasan Harapan",          raised: 18750, target: 30000 },
  { id: "3", title: "Food Aid — Urban Poor, KL",          ngo: "MERCY Malaysia",            raised: 71200, target: 80000 },
]
```

---

## 8. Global State (Context)

Use a single `DemoContext` (in `/src/context/DemoContext.tsx`) to manage:
- Current role: `"ngo" | "donor" | "admin"`
- NGO verification status: `"VERIFIED" | "LOCKED" | "PENDING"`
- Audit scenario: `"match" | "mismatch"`
- `resetAllData()` function — called by Restart Demo button

---

## 9. AI Loading Animation — Shared Component

Build a reusable `<AILoadingSteps>` component used on the verification, campaign builder, and audit pages.

```typescript
// Props
interface AILoadingStepsProps {
  steps: Array<{ label: string; duration: number }>
  onComplete: () => void
}
```

**Behaviour:**
- Each step fades in sequentially
- Spinner icon rotates while active
- Checkmark replaces spinner on completion
- Whole sequence plays in ~2.5 seconds total
- On `onComplete`, parent reveals the result panel

---

## 10. Recommended File Structure

```
src/
├── app/
│   ├── page.tsx                     # Landing page
│   ├── layout.tsx                   # Root layout + sidebar wrapper
│   ├── globals.css
│   ├── demo/
│   │   └── page.tsx                 # Role selector
│   ├── ngo/
│   │   ├── page.tsx                 # NGO Admin workspace hub
│   │   ├── verification/
│   │   │   └── page.tsx
│   │   ├── campaign/
│   │   │   └── page.tsx
│   │   ├── disbursement/
│   │   │   └── page.tsx             # NGO uploads quotation + receipt for AI audit
│   │   └── batch-entry/
│   │       └── page.tsx             # Offline cash batch intake
│   ├── donor/
│   │   ├── page.tsx                 # Campaign browse
│   │   └── donate/
│   │       └── [id]/
│   │           └── page.tsx         # Online donation checkout (NO Cash)
│   ├── admin/
│   │   ├── page.tsx                 # Super-Admin dashboard (approvals + flagged list)
│   │   └── audit/
│   │       └── page.tsx             # MISMATCH override review (Super-Admin only)
│   └── impact/
│       └── page.tsx                 # Public impact ledger
├── components/
│   ├── Sidebar.tsx
│   ├── ClientLayoutWrapper.tsx
│   ├── RoleSwitcher.tsx
│   ├── AILoadingSteps.tsx           # Reusable AI animation steps
│   ├── StatusBadge.tsx
│   └── AllocationSliders.tsx        # Pie chart + sliders (shared)
├── context/
│   └── MockDataContext.tsx          # Single source of truth for all mock state
└── lib/
    └── mock-data.ts
```

---

## 11. Deliverables Checklist

- [ ] All routes render without errors
- [ ] Linear demo flow works end-to-end: `/` → `/demo` → `/ngo` → `/ngo/verification` → `/ngo/campaign` → `/donor` → `/donor/donate/[id]` → `/ngo/disbursement` → `/ngo/publish-report` → `/impact`
- [ ] Role-based sidebar navigation with correct sections per role
- [ ] Sidebar highlights only the exact active route (dashboard parent does not stay highlighted)
- [ ] AI loading animations on: verification, campaign builder, disbursement request
- [ ] Toggle VERIFIED / LOCKED on verification page
- [ ] Toggle MATCH / MISMATCH on NGO disbursement page
- [ ] Super-Admin override desk at `/admin/audit` (justification required)
- [ ] Batch Cash Entry at `/ngo/batch-entry` (row-by-row OCR animation)
- [ ] **Cash removed from `/donor/donate/[id]`** — online digital payments only
- [ ] Pie chart + sliders update in real-time on campaign builder
- [ ] Allocation sliders work on donation checkout
- [ ] Redesigned Super-Admin Dashboard with dynamic task list cards routing to dedicated KYB and Campaign sub-pages
- [ ] NGO Publish Report uploader module replacing preset selectors and reach inputs
- [ ] Donor Contributions workspace with receipt logs and PDF mock downloads
- [ ] Restart Demo resets state and redirects to `/`
- [ ] AidWise logo displayed in sidebar and landing page
- [ ] No "Families" metrics anywhere — this is an organisation/campaign management platform
- [ ] Premium light mode design globally (`bg-slate-50` page, `bg-white` cards)
- [ ] No real API calls, no backend, no database

---

## 12. Advice: What Makes a Hackathon Prototype Win

1. **Speed of comprehension** — judges must understand your value prop in 10 seconds. Put it on the landing hero, large and bold.
2. **The "magic moment"** — identify your single best feature (here: the AI audit) and make it visually spectacular. Animated steps > instant result.
3. **Real-looking data** — `Helping Hands Foundation`, `PPM-003-10-01012015`, `RM 8,500` is infinitely more credible than `NGO Name`, `12345`, `$100`.
4. **Story > features** — "A donor gives RM 100. Every ringgit is AI-audited. The NGO publishes proof." That's your story. Every screen must reinforce it.
5. **No broken paths** — nothing kills demo confidence like a dead button. Every interactive element must do something, even if it's just a toast.
6. **Deploy before the event** — have a live Vercel URL as a backup. Never demo from localhost in front of judges.
