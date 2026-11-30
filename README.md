# A2000 | AI Enablement — Questionnaires

Next.js 16 + TypeScript application for A2000 AI Enablement discovery questionnaires across 48 industry verticals (see the table below).

Used by clients and consultants to assess business operations, current software systems, and departmental workflows to identify practical opportunities for AI adoption and process automation.

---

## Table of Contents
1. [Supported Industries & Live Routes](#1-supported-industries--live-routes)
2. [Key System Features](#2-key-system-features)
   - [Sign-in (server-side)](#sign-in-server-side)
   - [Real-Time Continuous Autosave](#real-time-continuous-autosave)
   - [Strict Form Validation Rules](#strict-form-validation-rules)
   - [Branded PDF & Excel Generation](#branded-pdf--excel-generation)
   - [Backend Storage & Submissions](#backend-storage--submissions)
3. [Architecture & Project Structure](#3-architecture--project-structure)
4. [Data Model & Schema Definition](#4-data-model--schema-definition)
5. [How to Add a New Industry (Agent & Developer Guide)](#5-how-to-add-a-new-industry-agent--developer-guide)
6. [API Route Reference](#6-api-route-reference)
7. [Local Development & Setup](#7-local-development--setup)
8. [Production Deployment (Vercel & AWS)](#8-production-deployment-vercel--aws)

---

## 1. Supported Industries & Live Routes

| Industry | Open-form route | Case code |
| :--- | :--- | :--- |
| Advertising & Marketing | `/advertising` | `A2000-AD` |
| Aerospace | `/aerospace` | `A2000-AS` |
| Agriculture & Agri-business | `/agriculture` | `A2000-AG` |
| Apparel & Accessories | `/apparel` | `A2000-AP` |
| Architecture & Design | `/architecture` | `A2000-AR` |
| Automotive | `/automotive` | `A2000-AU` |
| Banking | `/banking` | `A2000-BK` |
| Biotechnology | `/biotechnology` | `A2000-BT` |
| Building Materials & Equipment | `/building-materials` | `A2000-BM` |
| Chemical | `/chemical` | `A2000-CH` |
| Computer | `/computer` | `A2000-CM` |
| Consulting | `/consulting` | `A2000-CS` |
| Creative Industry | `/creative` | `A2000-CR` |
| Culture | `/culture` | `A2000-CU` |
| Defense | `/defense` | `A2000-DF` |
| Education | `/education` | `A2000-ED` |
| Electronics | `/electronics` | `A2000-EL` |
| Energy & Electric Power | `/energy` | `A2000-EG` |
| Entertainment & Leisure | `/entertainment` | `A2000-EN` |
| Finance & FinTech | `/finance` | `A2000-FN` |
| Food & Beverage | `/food-and-beverage` | `A2000-FB` |
| Hospital & Healthcare | `/hospital` | `A2000-HOSPITAL` |
| Hospitality | `/hospitality` | `A2000-HS` |
| Insurance | `/insurance` | `A2000-INS` |
| Jewellery & Retail | `/jewellery` | `A2000-JW` |
| Legal | `/legal` | `A2000-LG` |
| Manufacturing | `/manufacturing` | `A2000-MF` |
| Marketing | `/marketing` | `A2000-MK` |
| Mass Media | `/mass-media` | `A2000-MM` |
| Mining | `/mining` | `A2000-MN` |
| Music | `/music` | `A2000-MU` |
| Petroleum | `/petroleum` | `A2000-PE` |
| Publishing | `/publishing` | `A2000-PB` |
| Real Estate | `/real-estate` | `A2000-RE` |
| Retail, Wholesale & Grocery | `/retail` | `A2000-RT` |
| Service | `/service` | `A2000-SV` |
| Shipping | `/shipping` | `A2000-SH` |
| Software | `/software` | `A2000-SW` |
| Sports | `/sports` | `A2000-SP` |
| Support | `/support` | `A2000-SU` |
| Technology | `/technology` | `A2000-TC` |
| Telecommunications | `/telecommunications` | `A2000-TL` |
| Television | `/television` | `A2000-TV` |
| Testing, Inspection & Certification | `/testing-inspection-certification` | `A2000-TIC` |
| Transportation | `/transportation` | `A2000-TR` |
| Travel | `/travel` | `A2000-TRV` |
| Venture Capital | `/venture-capital` | `A2000-VC` |
| Water | `/water` | `A2000-WA` |

The list lives in `src/lib/data/industries.ts`. Questions are numbered by position (section.question, e.g. 2.3) the same way on the form, the printable PDF and the submitted PDF. Staff create a client from the dashboard (`/`) and pick one of these; the client completes it at `/portal/<id>`. The open-form routes are for sharing without a client record.

--- | :--- | :--- | :--- | :--- |
| **Portal Home** | `/` | — | Central industry directory & draft tracker | All 6 industry selection cards, live draft detection |
| **Hospital & Healthcare** | `/hospital` | `A2000-HOSPITAL` | Healthcare & tertiary hospital discovery | HIS/EMR, Front desk, Clinical charts, Pharmacy, Diagnostics, Insurance |
| **Food & Beverage** | `/food-and-beverage` | `A2000-FB` | FMCG, Food processing & Spices discovery | Procurement, Recipe consistency, Batch QA, Distributor sales, Swiggy/Zomato |
| **Jewellery & Gems** | `/jewellery` | `A2000-JW` | Jewellery manufacturing & retail discovery | CAD design, Casting, Purity testing, Bullion, Showroom POS, Stock security |
| **Finance & FinTech** | `/finance` | `A2000-FN` | Banking, NBFC, Lending & Wealth discovery | Onboarding & KYC, Credit underwriting, AML, Payments reconciliation, Fraud |
| **Manufacturing** | `/food-and-beverage` | `A2000-MFG` | Discrete & Process Manufacturing | Production scheduling, Machine downtime, Quality checks, Inventory |
| **Restaurants & HoReCa** | `/food-and-beverage` | `A2000-REST` | Food Services & Cloud Kitchens | Central kitchen yield, Dine-in POS, Delivery app reconciliation, Wastage |

---

## 2. Key System Features

### Sign-in (server-side)
- **Staff dashboard**: passkey from `STAFF_PASSKEY`, checked by `/api/auth/staff`.
- **Client portal**: the client's own passcode, checked by `/api/customers/[id]` (`verify_code`).
- **Open-form routes**: a code from `ACCESS_CODES`, checked by `/api/auth/access`. Links may carry `?code=...`; the page strips it from the address bar after use.
- A correct code sets a signed, httpOnly cookie (`src/lib/auth.ts`); API routes check the cookie. No codes are sent to the browser. Wrong codes are rate-limited.

### Real-Time Continuous Autosave
- **Client Persistence**: Every keystroke, radio toggle, or checkbox selection is debounced (600ms) and saved to `localStorage` under `a2000_draft_[industry]` (e.g. `a2000_draft_finance`).
- **Automatic Hydration**: Reloading the page or revisiting later seamlessly restores all completed answers.
- **Status Indicator**: The top floating navigation bar shows a real-time status:
  - `Saving...` with an animated spinner during active typing.
  - `✓ Saved at [Time]` once written to storage.
- **Home Page Draft Tracker**: The Home portal detects active local drafts and marks cards with a yellow `Draft in Progress` badge and a `Resume Form` button.
- **Clear Form**: Clicking "Clear" prompts for confirmation, then purges both component state and the `localStorage` draft.

### Strict Form Validation Rules
- **Required Fields**: Fields marked `required: true` must be filled before PDF download. On failure, the page smoothly scrolls to the first invalid field.
- **Dedicated Email & Phone Validation**:
  - Email fields validate against standard regex `^[^\s@]+@[^\s@]+\.[^\s@]+$`.
  - Phone fields strip non-digits and require at least **10 digits**.
- **Mandatory "Other" Specification**:
  - Whenever a user selects the "Other" option in a radio or checkbox list, a dedicated typed text input (`customOther`) appears.
  - Submitting without entering details for "Other" flags an error: `"Please specify details for 'Other'."`
- **Radio Deselection**: Clicking an already-selected radio button deselects it (toggle behavior), preventing accidental locks.

### Branded PDF & Excel Generation
- **Executive PDF (`src/lib/services/pdf.ts`)**:
  - Generated client-side using `jspdf` and `jspdf-autotable`.
  - Corporate A2000 Navy header (`#17324D`), Ochre accent line (`#C97835`), and top-right **CONFIDENTIAL** badge.
  - Dynamic table rows grouped by Section and Department.
  - Formats custom "Other" answers as `Other: [Details]`.
  - Automatically names output file: `[ClientName]_[CaseCode].pdf`.
- **Structured Excel (`src/lib/services/excel.ts`)**:
  - Multi-tab `.xlsx` workbook generated via `exceljs`.
  - Includes `Summary`, `Responses`, department breakdown, and audit timestamps.

### Backend Storage & Submissions
- When a user clicks **Submit & Download PDF**:
  1. **PostgreSQL Database Storage**: Master record saved in `questionnaire_submissions` (with contact person, email, phone, JSONB answers, and submission timestamp) and individual answers upserted to `questionnaire_answers`.
  2. **Email notification**: the A2000 team inbox (`NOTIFICATION_EMAIL`, default `a2000aiteam@gmail.com`) is emailed through SMTP (Zoho in production; see `src/lib/services/mailer.ts`).
  3. **Local Disk Backup**: JSON and generated `.pdf` file saved in `tmp/submissions/`.
  4. **Browser Download**: The client receives and saves their own copy of the PDF.

---

## 3. Architecture & Project Structure

```
Questionarre/
├── .dockerignore                       # Docker build exclusions
├── Dockerfile                          # Multi-stage production container build (Node 20 Alpine)
├── AWS_DEPLOYMENT.md                   # Step-by-step AWS hosting instructions (Amplify, App Runner, EC2)
├── README.md                           # Master system documentation (this file)
├── AGENTS.md                           # AI agent and Next.js version-specific guidelines
├── package.json                        # Dependencies (Next 16.4.3, React 19, jsPDF, ExcelJS, Drizzle)
├── tsconfig.json                       # TypeScript configuration
├── public/                             # Static assets
│   └── a2000-logo.png                  # Official A2000 corporate logo
└── src/
    ├── components/
    │   └── SecurityGate.tsx            # Access gate with code verification & URL auto-unlock
    ├── lib/
    │   ├── data/                       # Questionnaire seed data definitions
    │   │   ├── industries.ts           # Registry of all 48 industries (name, icon, case code, sections)
    │   │   ├── hospital-seed.ts        # Question types + Hospital & Healthcare sections
    │   │   └── <industry>-seed.ts      # One file of sections per industry
    │   ├── db/                         # Database layer
    │   │   ├── schema.ts               # Drizzle PostgreSQL schema (organizations, cases, answers)
    │   │   ├── neon.ts                 # Neon serverless client & bootstrap helper
    │   │   └── index.ts                # Drizzle ORM instance
    │   └── services/                   # Business logic services
    │       ├── pdf.ts                  # Formatted A2000 Confidential PDF generator
    │       ├── email.ts                # Email notifications (SMTP via mailer.ts; team inbox from NOTIFICATION_EMAIL)
    │       ├── excel.ts                # Multi-worksheet Excel (.xlsx) generator
    │       └── store.ts                # In-memory store fallback for answers
    └── app/
        ├── layout.tsx                  # Root layout with Tailwind CSS CDN & typography
        ├── globals.css                 # Global stylesheet
        ├── page.tsx                    # Staff dashboard (clients, create, PDF, printable forms)
        ├── hospital/
        │   └── page.tsx                # Hospital questionnaire page
        ├── food-and-beverage/
        │   └── page.tsx                # Food & Beverage questionnaire page
        ├── jewellery/
        │   └── page.tsx                # Jewellery industry questionnaire page
        ├── finance/
        │   └── page.tsx                # Finance & FinTech questionnaire page
        ├── <industry>/page.tsx         # One open-form page per industry (same component)
        ├── portal/[id]/page.tsx        # Client portal for a staff-created client
        └── api/
            ├── questionnaire/
            │   ├── submit/route.ts     # Save submission to disk/db & query responses
            │   └── autosave/route.ts   # Live server autosave receiver
            ├── cases/
            │   ├── route.ts            # Neon/Memory answer upsert & fetch
            │   └── handoff/route.ts    # Section status workflow handoffs
            └── export/
                └── excel/route.ts      # Stream Excel workbook download
```

---

## 4. Data Model & Schema Definition

Each questionnaire is represented as an array of `SectionDefinition` objects, defined in `src/lib/data/hospital-seed.ts`:

```typescript
export interface QuestionOption {
  value: string;
  label: string;
}

export interface QuestionDefinition {
  key: string;                                                         // Unique key (e.g. fn_q1_company_name)
  label: string;                                                       // Question label
  type: "text" | "textarea" | "select" | "radio" | "checkbox" | "rating_grid" | "rank" | "indicators" | "number";
  placeholder?: string;
  options?: QuestionOption[] | string[];                               // For radio and checkbox
  gridColumns?: string[];                                              // rating_grid columns (1-5, or Paper / Excel / Software / Mixed)
  gridRows?: string[];                                                 // rating_grid rows, or the areas to rank
  indicatorRows?: { label: string; options: string[] }[];              // indicators: each row has its own choices
  maxSelect?: number;                                                  // checkbox: "choose up to N"
  rankCount?: number;                                                  // rank: places to fill (default 3)
  helpText?: string;
  required?: boolean;                                                  // Required validation
  format?: "email" | "phone" | "url";
}

export interface SectionDefinition {
  number: number;
  key: string;
  title: string;
  defaultDepartment: string;
  description: string;
  questions: QuestionDefinition[];
}
```

### Answer Storage Structure
The form state (`answers`) maps each question key to an answer object:
```typescript
{
  "fn_q1_company_name": {
    "value": "Apex Financial Services",
    "department": "Executive / Management"
  },
  "fn_q1_org_type": {
    "value": ["Fintech / financial technology platform", "Other"],
    "customOther": "AI Lending API Aggregator",
    "department": "Executive / Management"
  },
  "fn_q12_priority_rating": {
    "value": {
      "Operational efficiency": 5,
      "Risk / fraud / compliance": 4,
      "Customer experience": 5
    },
    "department": "Executive / Sign-off"
  },
  "bk_q2_rank_top_three_areas": { "value": { "Customer service": 1, "Risk / Fraud": 2, "Lending / Credit": 3 } },
  "bk_q1_approximate_performance_indicators": { "value": { "Branches": "11–100", "Active customers": "Not sure" } }
}
```

---

## 5. How to Add a New Industry (Agent & Developer Guide)

If the industry comes as an A2000 discovery document (.pdf or .docx), use the importer in
[`scripts/industry-import/`](scripts/industry-import/README.md): it converts the document into a seed file.

Otherwise, or after importing:

1. **Seed file**: `src/lib/data/<id>-seed.ts` exporting `<NAME>_QUESTIONNAIRE_SECTIONS: SectionDefinition[]`.
   Prefix keys with a short code (e.g. `bk_q1_...`). Section 1 must have separate required fields
   `<p>_q1_company_name`, `<p>_q1_contact_person`, `<p>_q1_email` (`format: "email"`) and `<p>_q1_phone` (`format: "phone"`).
2. **Id**: add `<id>` to `INDUSTRY_IDS` in `src/lib/validation.ts`.
3. **Registry**: add an entry to `INDUSTRIES` in `src/lib/data/industries.ts` (name, short name, description,
   Lucide icon, unique case code, assessment title, and the Section 1 keys under `standalone`).
   It then appears in the dashboard picker, filter and printable-PDF dialog automatically.
4. **Page**: `src/app/<id>/page.tsx` containing `<StandaloneQuestionnaire industryId="<id>" />`.
5. Run `npx tsc --noEmit` and `npm run build`, then check the form, the submitted PDF and the printable PDF.

---

## 6. API Route Reference

### `POST /api/questionnaire/submit`
Saves a complete questionnaire submission.
- **Request Body**:
  ```json
  {
    "industry": "Finance & FinTech",
    "caseCode": "A2000-FN",
    "clientName": "Apex Capital Ltd",
    "email": "contact@apex.com",
    "phone": "+91 98765 43210",
    "answers": { ... }
  }
  ```
- **Response**: `{ "success": true, "caseCode": "A2000-FN", "submittedAt": "2026-11-04T..." }`

### `GET /api/questionnaire/submit?caseCode=...`
Retrieves all JSON submissions stored on disk and in memory.

### `POST /api/questionnaire/autosave`
Silent background endpoint that receives draft state periodically.

### `GET /api/export/excel?caseCode=...`
Streams a formatted `.xlsx` workbook containing the case summary and all submitted responses.

---

## 7. Local Development & Setup

### Prerequisites
- Node.js 18+ (tested on Node 20 & 24)
- npm 9+

### Commands
```bash
# Clone the repository
git clone <repo-url>
cd Questionarre

# Install dependencies
npm install

# Run development server (Turbopack)
npm run dev

# Run production build (TypeScript check + static page generation)
npm run build

# Start production server
npm start
```
Open [http://localhost:3000/?code=A2000](http://localhost:3000/?code=A2000) to view the portal.

---

## 8. Production Deployment (Vercel & AWS)

### Deploying to Vercel
1. Push to GitHub/GitLab.
2. Import project in Vercel.
3. (Optional) Set `DATABASE_URL` in Project Settings if using Neon PostgreSQL.
4. Deploy!

### Deploying to AWS
Refer to [`AWS_DEPLOYMENT.md`](./AWS_DEPLOYMENT.md) for full walkthroughs:
- **AWS Amplify**: Connect git repository; auto-builds Next.js SSR with SSL.
- **AWS App Runner / ECS**: Build using the included [`Dockerfile`](./Dockerfile):
  ```bash
  docker build -t a2000-questionnaire:latest .
  docker run -p 3000:3000 a2000-questionnaire:latest
  ```
- **AWS EC2**: Run on Amazon Linux 2023 with PM2 + Nginx reverse proxy.

---

## License & Confidentiality
All materials, questionnaire designs, and discovery frameworks are **Confidential & Proprietary** to **A2000 AI Enablement Service**.
