# AidWise — AI-Powered NGO Crowdfunding Platform
> **Tagline:** Transparent · Verified · Accountable  
> **Interactive Prototype:** Clickable high-fidelity demo designed for rapid presentation and evaluation.

AidWise digitises the entire donation lifecycle — from KYB-grade NGO verification, through AI-audited fund disbursement, to public ledger milestone reporting. It guarantees that every single Ringgit pledged is secure, audited, and spent exactly where donors intend.

---

## 🛡️ The AidWise Trust Protocol

Every step is verified, automated, and publicly logged to guarantee absolute financial integrity:

1. **Dual-Tier NGO Verification:** Strict Know Your Business (KYB) onboarding cross-references government registries (ROS/SSM) with AI-powered bank statement validation to ensure legitimacy.
2. **Smart Campaign Creation:** A Multimodal AI budget parser automatically converts raw operational documents into transparent, donor-facing escrow sub-goal allocations.
3. **Omnichannel Collection & Tax Compliance:** Donors control their pledge allocations with automated LHDN CP8 tax receipt issuance. Physical cash donations are strictly governed via AI OCR batch validation.
4. **AI-Audited Disbursements:** Donations are secured in platform-managed escrow accounts. Gemini AI strictly reconciles uploaded vendor quotations against final receipt scans before a single ringgit is released to the NGO.
5. **Immutable Ledger & Impact:** Approved transactions are published to a public ledger, closing the transparency loop with AI-drafted, evidence-based impact reports.

---

## 🏃‍♂️ The 3-Minute Linear Demo Path

To present or test the happy-path demo flow, follow these steps sequentially:

1. **Landing Page (`/`):** Explore the product context and the 5-step Trust Protocol sections. Click **Explore the Interactive Demo** to enter the selector.
2. **Role Selector (`/demo`):** Click **Start as NGO Admin**.
3. **NGO Workspace (`/ngo`):** Observe the Escrow Wallet balance panel and guided action banner. Click **KYB Verification** in the stepper.
4. **NGO KYB Verification (`/ngo/verification`):** Click **Verify NGO** to see the 3-step AI OCR verification animation. Review the *96/100 Verified* status. Click **Create Campaign**.
5. **Campaign Builder (`/ngo/campaign`):** Enter target details. Click **Upload Budget Document** and click **Generate AI Allocation** to watch the AI parsing animation. Drag the sliders to adjust escrow sub-goals. Click **Submit for Approval**.
6. **Donor Discovery (`/donor`):** Browse live campaigns. Click **Donate Now** on the Sabah Clean Water campaign.
7. **Checkout (`/donor/donate/[id]`):** Check **I require a tax exemption receipt (CP8)** to reveal the conditional LHDN form. Adjust the allocation sliders to direct your funds. Click **Confirm Pledge** to see the success card and view the generated **CP8 PDF Receipt**. Click **View Impact Ledger**.
8. **Public Ledger (`/impact`):** Review platform-wide aggregate metrics (total raised, audit reconciliations, escrow status) and verified campaign delivery milestone logs.
9. **NGO Fund Disbursement (`/ngo/disbursement`):** Request payout. Click **Load Sample Documents** (loads Borneo quotation and receipt scans), then click **Submit for AI Audit**. See the AI matching check pass and confirm the ledger update.
10. **Super-Admin Desk (`/admin`):** Swap role to *Super-Admin* using the floating role switcher. Verify platform stats. Click **Review NGO** to route to `/admin/kyb`, click **Review NGO** on the active request and click **Approve KYB Profile** to verify the NGO. Go back and click **Review** on the Campaign Target card to route to `/admin/campaigns` and authorize pending setups.
11. **Override Override Desk (`/admin/audit`):** Under Super-Admin section, click **Override Flagged Audits**. View the audits log database. Click **Review Audit** on any flagged mismatch to open the comparative document drawer. Enter a justification and approve the manual override to release locked funds.

---

## 💻 Local Development Setup

To run this Next.js App Router project locally, follow these commands:

1. **Clone and Install Dependencies:**
   ```bash
   # Extract/clone to your workspace
   npm install
   ```

2. **Start the Development Server:**
   ```bash
   npm run dev
   ```

3. **Open the browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 🚀 Vercel Deployment Instructions

Since this is a client-side mock data prototype, it has zero backend dependencies and is ready for static/dynamic edge serving:

1. **Install Vercel CLI (optional):**
   ```bash
   npm install -g vercel
   ```

2. **Run Vercel Deploy:**
   ```bash
   vercel
   ```
   Or connect your GitHub repository directly to Vercel for automated **git-push deployments**:
   - Go to [Vercel Dashboard](https://vercel.com).
   - Click **Add New...** → **Project**.
   - Import the GitHub repository.
   - Click **Deploy**. (Vercel automatically detects Next.js build parameters).

---

## 🔍 UX Checks for Online Demo & Vercel Deployments

Before deploying to Vercel, we analyzed the user experience flow for potential deployment hurdles:
- **No API/Secrets Requirements:** Since the prototype runs entirely on mock context-state and `localStorage` caching, you do not need to configure any database connections or `.env` secrets on Vercel.
- **Dynamic Routing Resolution:** The donation checkout page utilizes dynamic path params (`/donor/donate/[id]`). This is configured as a dynamic route (`src/app/donor/donate/[id]/page.tsx`) that behaves correctly on Vercel CDN networks.
- **Client Hydration Shield:** The sidebar role switcher leverages browser `localStorage` to retain the selected role. The state updates are wrapped in a hydration-safe `useEffect` hook in `MockDataContext.tsx` to prevent server-side mismatch errors.
- **Framer Motion Optimizations:** All transitions use hardware-accelerated animations to ensure smooth, lag-free presentation on projectors and tablets.
