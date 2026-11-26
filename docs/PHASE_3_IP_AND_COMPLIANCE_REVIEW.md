# Phase 3: Intellectual Property & Legal Compliance Review

**Company:** SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED  
**CIN:** U86900BR2026PTC089367  
**Date:** 26 November 2026  

> **Disclaimer:** This technical and IP compliance audit identifies intellectual property risks, asset provenance, and regulatory items requiring review by qualified legal counsel. It does **not** constitute legal advice and does **not** guarantee immunity from legal claims.

---

## 1. Material Removed / Excluded from Reference Snapshot (`immidit.com`)

The original offline HTML snapshot (`_reference_snapshot/`, excluded from Git and deployment via `.gitignore`) contained third-party material that has been **completely excluded** from the Sarwajan VaidyaCare codebase:

1. **Company & Brand Identity:** Removed all occurrences of `immidit`, `Antarlaapika Private Limited`, `immidit.com`, `@immidit`, Gurugram office address, and Gurgaon/Delhi-NCR operational claims.
2. **Contact Details:** Removed `+91 89290 89293`, `+91 89290 89262`, and `contact@immidit.com`.
3. **Testimonials & Reviews:** Removed all 6 patient reviews (`Priya Sharma`, `Rahul Mehta`, `Ananya Kapoor`, `Vikram Singh`, `Deepa Nair`, `Sanjay Gupta`) and `4.9★ (6+)` rating claims.
4. **Images & Visual Media:** Excluded all 15 embedded `data:image/webp` photographs and references to `/hero-nurse.webp`, `/hero-scooter.webp`, `/hero-consult.webp`, `/hero-arrival.webp` because their copyright license could not be verified.
5. **Source Code & Layout:** Built an original responsive desktop + mobile UI architecture from scratch using independent React/Next.js components, Healthcare Green / White / Teal palette, and original SVG illustrations/icons.
6. **Legal Policy Text:** Independently authored Privacy Policy, Terms & Conditions, and Cancellation & Refund Policy tailored to **SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED** and Bihar jurisdiction.

---

## 2. Asset & Open-Source Software License Register

| Asset / Dependency | Source / Author | License | Compliance Notes |
| :--- | :--- | :--- | :--- |
| **Next.js / React / React-DOM** | Vercel / Meta | MIT License | Retain attribution in `package.json` / `node_modules` |
| **Tailwind CSS** | Tailwind Labs | MIT License | Permissive commercial use |
| **Prisma ORM** | Prisma Data, Inc. | Apache License 2.0 | Permissive commercial use |
| **Lucide React Icons** | Lucide Contributors | ISC License | Permissive commercial use; replaces proprietary/scraped icons |
| **Plus Jakarta Sans / Inter Fonts** | Google Fonts (`next/font/google`) | SIL Open Font License 1.1 | Loaded cleanly via `next/font/google`, zero hotlinking |
| **Sarwajan VaidyaCare Logo & Custom SVGs** | Created for this project | Proprietary to Sarwajan VaidyaCare Health Pvt. Ltd. | Original SVG vector assets |
| **वैद्य 24 Logos** (`vaidya24-logo-horizontal.png`, `vaidya24-logo-vertical.png`) | User-provided uploads | User-supplied | **Verify:** Confirm original creator assigned full copyright/trademark rights to SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED |

---

## 3. Factual Pricing Reuse Assessment

- **What was preserved:** Only factual service categories and 8 numeric baseline price points visible on the public homepage (`₹199`–`₹999`).
- **Safeguards implemented:**
  - Every carried-over price is flagged `DRAFT_PENDING_VERIFICATION` in the database and UI.
  - No reference marketing descriptions were copied.
  - All prices must be independently verified and approved by **SARWAJAN VAIDYACARE** management for Patna/Bihar operations before marking `VERIFIED`.

---

## 4. Pre-Launch Legal & Regulatory Checklist (Outstanding Before Going Live)

1. **Company & Clinical Registrations:**
   - Verify Clinical Establishments Act registration (Bihar) / nursing home & home-care compliance where applicable.
   - Verify Telemedicine Practice Guidelines, 2020 (NMC) compliance for online Doctor Consultations and Digital Prescriptions.
   - Verify AYUSH / Bihar State Council registration for any BAMS Ayurvedic practitioners and Ayurvedic wellness offerings.
   - Verify whether Emergency Assistance operates strictly as ambulance/hospital coordination (`108`/`112` escalation) or licensed EMS dispatch.
2. **DPDP Act, 2023 Compliance (Health Data):**
   - Appoint and publish a named **Grievance Officer** with verified official email and phone in `/privacy-policy`.
   - Implement explicit consent recording before collecting patient health data, prescriptions, and addresses.
   - Confirm encrypted storage at rest (Neon/Supabase PostgreSQL TLS + encryption) and access logs for clinical records.
3. **Razorpay & GST Compliance:**
   - Complete Razorpay merchant KYC under **SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED** (`CIN: U86900BR2026PTC089367`) before enabling online payments.
   - Verify GST applicability/exemption (healthcare services SAC codes under GST Notification 12/2017-CT(R)) with a Chartered Accountant before generating GST invoices.
4. **Trademark & Domain Check:**
   - Conduct trademark availability search (IP India Class 44 & Class 42) for **Sarwajan VaidyaCare** and **वैद्य 24 / Vaidya 24**.
5. **Professional Indemnity & Staff Contracts:**
   - Execute formal agreements with empanelled GNM/BSc nurses, doctors, BAMS vaidyas, physiotherapists, and partner pharmacies, including Aadhaar/Police Verification SOPs.

