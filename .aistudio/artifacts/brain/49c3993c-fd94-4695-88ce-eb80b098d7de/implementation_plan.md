# Raj Khodiyar Security Services — Bilingual Corporate Website

A complete, bilingual (English & Gujarati) six-page corporate website for **Raj Khodiyar Security Services** (R.K.S.S.), headquartered in Bhavnagar and serving Bhavnagar and surrounding areas. Built with an authoritative deep-navy, burnished-gold, and crisp-white architectural design, zero-reload `EN | ગુજરાતી` language switching with local preference persistence, verified statutory credentials, and language-aware WhatsApp enquiry generation.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All Phase 1 clarifications, verified business facts, and your header/navbar branding revision are locked below. Review this specification and click **Proceed** to begin implementation.

- **Confirmed Header / Navbar Branding Revision**:
  - **Prominent Company Name**: `Raj Khodiyar Security Services` is the dominant visual identity in the navbar, set in bold, refined typography with stronger visual weight, clear readability, and kept on a single line on desktop wherever space allows — with zero tagline, subtitle, slogan, or location beside or below it.
  - **Clear Shield Emblem Visibility**: The original uploaded R.K.S.S. shield emblem sits directly on the left of the company name at a larger, clearly recognizable size (`object-contain`, original proportions preserved with zero stretching, cropping, or distortion, and clear contrast against the deep-navy header).
  - **Balanced Header Layout**: Single horizontal branding group on the deep-navy and gold header with balanced spacing across branding, navigation links, `EN | ગુજરાતી` switcher, and `Enquire Now` CTA, remaining clean and responsive on mobile.
- **Confirmed Head Office Address & PIN Code**: `Shop No. 107, Bhavna Society Naka, Vijay Complex, Rajkot Highway, Bhavnagar, Gujarat 364001` (PIN `364001` confirmed over the form's `364003`).
- **Confirmed Media & Visual Direction**: Navy-and-gold architectural layouts featuring **only** your authentic uploaded assets — the official **R.K.S.S. shield emblem** and **Yuvrajsinh Sarvaiya's executive portrait** — with zero stock photos or AI-generated imagery.
- **Confirmed Operating Hours Display**: Specific office hours are omitted; the Contact page and footer display verified phone, WhatsApp, email, and Bhavnagar head office details only.
- **Verified Business Identity & Statutory Credentials Only**:
  - Official Business Name: `Raj Khodiyar Security Services` (preserved in English across both languages)
  - Proprietor: `Yuvrajsinh Sarvaiya`
  - PSARA Licence Number: `PSA/L/15/GJ/2025/NOV/2/3850`
  - GSTIN: `24BSVPS6296N1ZF`
  - Official Business Email: `jaykhodiyar3252@gmail.com` (preserved in English across both languages)
  - Phone / WhatsApp: `+91 94263 43252`
  - Service Coverage: Bhavnagar and surrounding areas
  - No unverified registrations, awards, testimonials, or third-party certifications will be added.
- **Exact Approved Scope (Strict Guardrails)**:
  - **4 Service Categories / 10 Services Only**:
    1. *Security Personnel*: Armed Security Guards, Unarmed Security Guards, Security Supervisors, Personal Bodyguard Services
    2. *Premises Security*: Residential Security, Commercial Security, Industrial Security
    3. *Specialized Security*: Event Security, Night Patrolling
    4. *Facility Support*: Housekeeping Services
  - **4 "Why Choose Us" Pillars Only**: Professional Approach, Client-Focused Solutions, Commitment to Safety, Reliable Support.
  - **6 "Industries We Serve" Sectors Only**: Residential Societies, Corporate Offices, Industrial Facilities, Commercial Establishments, Educational Institutions, Events & Functions.
  - No unlisted offerings (such as CCTV, Access Control, or Bouncers) will appear anywhere on the site.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers an executive-grade, six-page bilingual corporate web presence where prospective clients can inspect Raj Khodiyar Security Services' verified PSARA licence and GSTIN, meet Proprietor Yuvrajsinh Sarvaiya, review the company's Vision & Mission, browse all 10 approved services across 4 divisions, explore the 6 approved industry sectors, read the full bilingual Privacy Policy, and submit validated security enquiries directly to WhatsApp in either English or ગુજરાતી.
- **Target Audience / Persona**: Residential society committees, corporate office managers, industrial facility owners, commercial establishment operators, educational institution administrators, and event organizers across Bhavnagar and surrounding areas who evaluate security partners in English or Gujarati.
- **Key Value**: Establishes immediate institutional credibility through verified statutory details (PSARA licence and GSTIN), authentic leadership visibility, crystal-clear service scopes, and natural, idiomatic Gujarati business copy paired with disciplined English prose — without browser auto-translation artifacts.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Zero-Reload Bilingual Switching & Preference Persistence**:
   - First-time visitors load the Home page in English (`en`); returning visitors automatically restore their saved preference (`en` or `gu`) from `localStorage`.
   - Clicking `EN | ગુજરાતી` in the navigation bar instantaneously translates every heading, nav link, service title, description, form label, validation error, footer entry, and Privacy Policy clause in place without reloading, changing the active page, or clearing form inputs.
   - Switching languages updates `<html lang="en|gu">`, page `<title>`, and typographic line-height/script rendering seamlessly.

2. **Six-Page Exploration & Service-to-Enquiry Conversion**:
   - **Home**: Structured as a clear visual argument — *Proposition* (deep-navy architectural hero presenting Raj Khodiyar Security Services for Bhavnagar and surrounding areas alongside the R.K.S.S. shield emblem and a single primary enquiry CTA) → *Verified Proof Strip* (full-width row displaying PSARA Licence `PSA/L/15/GJ/2025/NOV/2/3850`, GSTIN `24BSVPS6296N1ZF`, and Bhavnagar & Surrounding Areas coverage) → *Core Capabilities* (asymmetric numbered showcase `01.`–`04.` of the 4 approved service divisions) → *Why Choose Us* (strictly the 4 approved pillars) → *Industries We Serve* (the 6 approved sectors) → *Founder's Leadership Spotlight* (deep-navy architectural frame presenting Yuvrajsinh Sarvaiya's uploaded portrait and message) → *Conversion Band*.
   - **About Us**: Company profile grounded in Bhavnagar, Proprietor Yuvrajsinh Sarvaiya's uploaded portrait with Founder's Message, Vision & Mission statements, verified PSARA Licence and GSTIN registry block, and Head Office details.
   - **Services**: Interactive segmented category filter (`All Services` plus the 4 approved categories) displaying all 10 approved services with concrete operational descriptions. Each service includes a direct **"Request Security Quote / Enquire"** action that remembers the selected service and navigates directly to the Contact page with that service pre-selected.
   - **Industries**: Dedicated showcase covering strictly the 6 approved industry categories in Bhavnagar and surrounding areas, showing how the 10 approved services align with each sector's security needs, paired with a quick enquiry trigger.
   - **Contact Us**: Clean two-column split presenting verified Bhavnagar Head Office details (`364001`), direct call link (`+91 94263 43252`), direct email (`jaykhodiyar3252@gmail.com`), and the validated bilingual Enquiry Form. The service selector lists strictly the 10 approved services grouped under their 4 categories. Submitting validates required fields (full name, 10-digit mobile number, optional email format, service selection, and requirement details) with natural English or Gujarati errors, builds a structured WhatsApp enquiry message in the active language targeting `+91 94263 43252`, opens WhatsApp in a new tab/link, and reveals an inline confirmation panel with **Open WhatsApp** and **Copy Message** buttons (ensuring reliability inside embedded iframes or desktop browsers).
   - **Privacy Policy**: Dedicated 6th page fully translated into English and Gujarati explaining enquiry data handling, user-initiated WhatsApp messaging, browser `localStorage` usage strictly for language preference (`rkss_language`), and privacy contact via `jaykhodiyar3252@gmail.com`.

### Visual Identity & Theme

- **Aesthetic Direction**: Authoritative institutional security architecture — calm geometric precision, generous negative space, crisp hairline dividers, asymmetric hierarchy, and dignified deep-navy and burnished-gold restraint.
- **Color Palette & Mood (60-30-10 Discipline)**:
  - `--background` / `--surface-canvas`: `#FFFFFF` & `--surface-subtle`: `#F6F8FB` (60% crisp white and cool architectural slate-white canvas for effortless long-form reading).
  - `--primary` / `--navy-primary`: `#0B1B34` & `--navy-deep`: `#071224` (30% authoritative hero, header, leadership spotlight, and footer framing with subtle optical text weight compensation on dark surfaces).
  - `--accent` / `--gold-accent`: `#C59B3B` & `--gold-bright`: `#DFBA62` (10% focused accent strictly on primary CTAs, active language toggle state, active filter highlights, and crisp 1px architectural divider rules).
  - `--ink-primary`: `#0F172A`, `--ink-muted`: `#475569`, `--border-hairline`: `#E2E8F0` (WCAG AA compliant contrast across both light and navy surfaces).
- **Typography & Hierarchy**:
  - **English Display & Headings**: `Plus Jakarta Sans` (SemiBold 600 / Bold 700, tight tracking, `text-wrap: balance`, hero headline sized `clamp(2.25rem, 4vw, 3.75rem)`).
  - **English Body**: `Manrope` (Regular 400 / Medium 500, 15px–16px, `1.65` line-height, comfortable 65–75ch reading measure).
  - **Gujarati Script**: `Noto Sans Gujarati` loaded from Google Fonts and applied cleanly whenever `lang="gu"` is active, paired with relaxed `1.75` line-height so Gujarati vowel marks and conjuncts never clip.
  - **Credentials & Phone Figures**: `tabular-nums` alignment for PSARA licence, GSTIN, PIN code, and phone numbers.
- **Component Styling & Layout**:
  - **Top Navigation Bar**: Clean single-row layout on the deep-navy and gold header with balanced horizontal spacing across three structured zones — **Left (Primary Branding Group)**: the original uploaded R.K.S.S. shield emblem displayed cleanly on the left at a generously recognizable size (`object-contain`, exact original proportions preserved with zero stretching or cropping, crisp contrast against the deep-navy bar) neatly aligned beside `Raj Khodiyar Security Services` as the prominent visual identity in bold, refined typography with stronger visual weight, staying on one single line on desktop wherever space allows, with strictly no tagline, subtitle, slogan, or location beside or below the name; **Center**: 5 single-line text nav links (`Home`, `About`, `Services`, `Industries`, `Contact`) with subtle gold hover underlines; **Right**: balanced `EN | ગુજરાતી` switcher and primary gold `Enquire Now` CTA. On mobile, the header stays clean, responsive, and compact (strictly $\le 15\%$ of viewport height) with a smooth full-height navigation drawer.
  - **Anti-Slop & Zero-Pill Discipline**: Zero static pill badges or metadata chips (unboxed typographic separators `·` only), zero decorative/pulsing status dots, zero `//` code prefixes, zero thick left accent borders (`border-l-4`), zero nested cards-within-cards, and zero buzzword copy. Clean editorial numbering (`01.`–`04.`) and subtle 1px hairline borders define structure.
  - **Authentic Media Framing**: The uploaded R.K.S.S. shield emblem and Yuvrajsinh Sarvaiya's executive portrait are framed cleanly with `object-cover` / `object-contain`, `referrerPolicy="no-referrer"`, descriptive bilingual `alt` text, and resilient CSS/SVG fallbacks so no broken frame can ever render.

### Interactive Feedback & Motion

- Compositor-only transitions (`opacity`, `transform`, settling in 150–200ms) for page transitions, category filter switches, mobile drawer open/close, and form confirmation states, honoring `prefers-reduced-motion`.
- Inline form validation pairs crisp semantic color with explicit icons and localized error text (never color alone).
- Copy-to-clipboard feedback confirms with a clear `"Copied"` / `"કૉપિ થઈ ગયું"` state toggle.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Strictly Typed Dual-Language Dictionary (`en` & `gu`)**
  - *Chosen Approach*: Separate English and Gujarati dictionaries implementing one shared TypeScript schema, provided via React Context.
  - *Why*: Guarantees 100% translation parity at compile time, ensures natural Gujarati corporate copy instead of robotic literal translation, and enforces that `Raj Khodiyar Security Services`, `jaykhodiyar3252@gmail.com`, and statutory numbers remain exact in both languages.
  - *Alternatives Considered*: External i18n runtime libraries or browser auto-translate widgets (unnecessary bundle overhead or poor Gujarati rendering quality).
- **Decision 2: Strict Factual Scope Lock**
  - *Chosen Approach*: Hard-scope all catalog, industry, credential, and contact constants to the exact approved 4 categories / 10 services, 4 Why Choose Us pillars, 6 Industries, Bhavnagar & surrounding areas coverage, PIN `364001`, PSARA licence, and GSTIN — omitting unverified office hours or third-party claims.
  - *Why*: Protects institutional trustworthiness and keeps the Services page, Industries cross-links, and Contact form dropdown 100% consistent.
- **Decision 3: Client-Side Hash Routing + Resilient WhatsApp Flow**
  - *Chosen Approach*: Sync the 6 pages (`home`, `about`, `services`, `industries`, `contact`, `privacy`) with URL hash navigation while persisting `rkss_language` in `localStorage`. On form submission, generate the encoded `wa.me/919426343252` link and display both an **Open WhatsApp** button and a **Copy Message** button in an inline confirmation panel.
  - *Why*: Instant zero-reload navigation with browser Back/Forward support and reliable enquiry delivery even if a popup blocker or iframe restricts automatic external window opening.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                       Application Root & Shell                          │
│  ┌──────────────────────────────┐   ┌────────────────────────────────┐  │
│  │       LanguageContext        │   │     Six-Page Hash Router       │  │
│  │ • language: 'en' | 'gu'      │   │ • page: home | about |         │  │
│  │ • localStorage persistence   │   │   services | industries |      │  │
│  │ • syncs <html lang> & title  │   │   contact | privacy            │  │
│  │ • supplies active dictionary │   │ • preselectedServiceId state   │  │
│  └──────────────┬───────────────┘   └───────────────┬────────────────┘  │
└─────────────────┼───────────────────────────────────┼───────────────────┘
                  │ typed localized copy              │ active route & CTA nav
                  ▼                                   ▼
┌─────────────────────────────────┐   ┌───────────────────────────────────┐
│   Centralized Bilingual Store   │   │        Persistent Site Chrome     │
│  ┌─────────────┐ ┌───────────┐  │   │ • Header (R.K.S.S. Logo + 5 Nav   │
│  │  Verified   │ │ EN & GU   │  │   │   Links + EN|ગુજરાતી + CTA)        │
│  │  Company    │ │ Typed     │  │   │ • Mobile Navigation Drawer        │
│  │  Constants  │ │ Copy Maps │  │   │ • Footer (Head Office 364001,     │
│  └─────────────┘ └───────────┘  │   │   PSARA, GSTIN, Email & Links)    │
└─────────────────┬───────────────┘   └───────────────────────────────────┘
                  │ supplies localized copy & WhatsApp message builder
                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        Six Bilingual Page Views                         │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────────────┐  │
│  │ 1. Home      │  │ 2. About Us  │  │ 3. Services (4 Categories)    │  │
│  │ • Navy Hero  │  │ • Profile    │  │ • Security Personnel (4)      │  │
│  │ • PSARA/GSTIN│  │ • Yuvrajsinh │  │ • Premises Security (3)       │  │
│  │ • 4 Divisions│  │   Portrait   │  │ • Specialized Security (2)    │  │
│  │ • Why Us (4) │  │ • Vision &   │  │ • Facility Support (1)        │  │
│  │ • Sectors (6)│  │   Mission    │  │ • Filter + Pre-fill Contact   │  │
│  │ • Leadership │  │ • PSARA/GSTIN│  └───────────────────────────────┘  │
│  └──────────────┘  └──────────────┘                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────────────┐  │
│  │ 4. Industries│  │ 5. Contact   │  │ 6. Privacy Policy             │  │
│  │ • 6 Approved │  │ • Office     │  │ • Complete EN & GU Policy     │  │
│  │   Sectors    │  │   (364001),  │  │ • Enquiry & WhatsApp Notice   │  │
│  │ • Mapped to  │  │   Call/Email │  │ • Local Storage Transparency  │  │
│  │   Approved   │  │ • Validated  │  └───────────────────────────────┘  │
│  │   Services   │  │   Form (10)  │                                     │
│  └──────────────┘  │ • WhatsApp & │                                     │
│                    │   Copy Panel │                                     │
│                    └──────────────┘                                     │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Language-Invariant Verified Constants**:
  - Official Name: `Raj Khodiyar Security Services` (`R.K.S.S.`)
  - Proprietor: `Yuvrajsinh Sarvaiya`
  - PSARA Licence: `PSA/L/15/GJ/2025/NOV/2/3850`
  - GSTIN: `24BSVPS6296N1ZF`
  - Email: `jaykhodiyar3252@gmail.com`
  - Phone / WhatsApp: `+91 94263 43252` (`919426343252`)
  - Head Office PIN: `364001`
  - Uploaded Media Paths: Direct local public asset paths for the R.K.S.S. shield emblem and Yuvrajsinh Sarvaiya's executive portrait.
- **Approved Service Taxonomy (`ServiceCategoryId` & `ServiceId`)**:
  - `personnel`: Armed Security Guards, Unarmed Security Guards, Security Supervisors, Personal Bodyguard Services
  - `premises`: Residential Security, Commercial Security, Industrial Security
  - `specialized`: Event Security, Night Patrolling
  - `facility`: Housekeeping Services
- **Approved Pillars & Sectors**:
  - 4 Why Choose Us pillars (`professional`, `clientFocused`, `safety`, `reliable`)
  - 6 Industries (`residential`, `corporate`, `industrial`, `commercial`, `educational`, `events`)
- **Application State**:
  - `language`: `'en' | 'gu'` persisted under `localStorage['rkss_language']`
  - `activePage`: `'home' | 'about' | 'services' | 'industries' | 'contact' | 'privacy'` synced with `window.location.hash`
  - `activeServiceCategory`: `'all' | ServiceCategoryId`
  - `preselectedServiceId`: `ServiceId | ''` handed from Services/Industries to the Contact enquiry form
  - `enquiryForm`: `{ fullName, phone, email, organization, serviceId, location, details }` + localized field validation errors + generated confirmation payload (`whatsappUrl`, `messageText`, `copied`).

### Interactive Component & State Mapping

- **Language Switcher (`EN | ગુજરાતી`)**: Mutates `language` in context, persists to `localStorage`, updates `<html lang>` and `document.title`, and re-renders active views without resetting the active page or user-entered form fields.
- **Header & Mobile Drawer Navigation**: Updates `activePage` and URL hash, closes the mobile drawer, and smoothly scrolls to the top of the viewport.
- **Services Filter & Quick Enquire**: Toggles between `All Services` and each of the 4 categories; clicking `"Request Security Quote"` / `"સુરક્ષા ક્વોટ મેળવો"` on any service stores `preselectedServiceId`, switches to the Contact page, and pre-selects that exact service in the form dropdown.
- **Bilingual Enquiry Form & WhatsApp Confirmation**: Validates name, 10-digit Indian phone number (stripping spaces/country prefix cleanly), optional email format, selected service, and requirement details; renders localized error messages inline; upon success builds a formatted English or Gujarati enquiry message targeting `https://wa.me/919426343252?text=...`, opens WhatsApp via an anchor link, and reveals an inline confirmation panel featuring **Open WhatsApp**, **Copy Message** (with clipboard confirmation state), and **Send Another Enquiry** controls.
