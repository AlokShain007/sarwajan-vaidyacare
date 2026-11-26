# Phase 2: Service Catalogue & Pricing Specification

**Company:** SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED  
**CIN:** U86900BR2026PTC089367  
**Incorporation Date:** 6 November 2026  
**Registered Office:** Road No. 5B, S K Vihar Colony, Beur, Patna, Phulwari, Bihar – 800002, India  
**Reference Snapshot Source:** Offline archive (`README.txt`, captured `2026-11-25T11:57:46.425Z` from `https://www.immidit.com/`)  
**Audit Date:** 26 November 2026  

---

## 1. Governance Rules Applied to Pricing

1. **No Invented Prices:** Every price carried over from the reference snapshot is explicitly labeled `DRAFT_PENDING_VERIFICATION`. Services not priced in the reference snapshot have `priceInr = null` ("Quote / Pending Rate Verification") rather than fabricated numbers.
2. **Source & Verification Provenance:** Every catalogue record in PostgreSQL stores `pricingSource`, `sourceCapturedAt`, `verificationStatus`, `verifiedAt`, and `complianceNotes`.
3. **Independent Naming & Copy:** All descriptions, workflows, and package names are independently authored for **Sarwajan VaidyaCare**. Reference marketing copy and Gurgaon operational claims have been excluded.
4. **No Unverified Service Misrepresentation:** Modules marked `DRAFT_PENDING_VERIFICATION` or `REQUIRES_LICENSING_CHECK` display clear pre-launch verification notices and are not advertised as live/operational in Patna until approved in the Admin Dashboard.

---

## 2. Extracted Reference Services & Prices (`DRAFT_PENDING_VERIFICATION`)

| Original Reference Name | Sarwajan VaidyaCare Service Name (Independent) | Category | Reference Price (INR) | Pricing Model | Source & Capture Date | Legal / Verification Flags |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Entry Home Nursing Base | **Home Nursing Visit (Base Assessment)** | Home Healthcare | `₹299` | Starting / Base | `immidit.com` (`2026-11-25`) | Verify Patna/Bihar base visit rate & travel radius |
| ECG at Home (12-Lead) | **12-Lead Home ECG Monitoring** | Diagnostics | `₹399+` (`399`) | Starting price | `immidit.com` (`2026-11-25`) | Verify portable ECG device availability & cardiologist reporting fee |
| Home Nebulisation | **Assisted Home Nebulisation** | Respiratory Care | `₹199+` (`199`) | Starting price | `immidit.com` (`2026-11-25`) | Verify whether medication ampoules require patient prescription |
| Tetanus Shot | **Tetanus Toxoid (TT) Injection at Home** | Injections & Immunisation | `₹249+` (`249`) | Starting price | `immidit.com` (`2026-11-25`) | Requires valid prescription / standing order; confirm cold-chain SOP |
| Vitamin B12 Injection | **Vitamin B12 Intramuscular Injection** | Injections & Immunisation | `₹249+` (`249`) | Starting price | `immidit.com` (`2026-11-25`) | Requires valid RMP prescription & sterile consumable kit |
| Antibiotic Injection | **Prescribed Antibiotic Injection Administration** | Injections & Immunisation | `₹298+` (`298`) | Starting price | `immidit.com` (`2026-11-25`) | Strict prescription + allergy/AST check required before administration |
| Wound Dressing | **Sterile Post-Op & Wound Dressing** | Wound Care | `₹498+` (`498`) | Starting price | `immidit.com` (`2026-11-25`) | Confirm simple vs. complex/surgical wound tiers |
| At Home Consultation | **Nurse-Assisted Home & Tele-Doctor Consultation** | Doctor Consultation | `₹499` (`499`) | Fixed base | `immidit.com` (`2026-11-25`) | Must comply with Telemedicine Practice Guidelines, 2020 (NMC) |
| Physiotherapy at Home | **Home Physiotherapy Session** | Physiotherapy & Mobility | `₹999+` (`999`) | Starting price | `immidit.com` (`2026-11-25`) | Verify qualified physiotherapist credentials & session duration |

---

## 3. Additional Reference Categories (Unpriced in Snapshot)

The reference homepage listed category tiles without itemised prices in the captured HTML (`book/index.html` was an empty client-rendered shell):

- **Vaccinations** (Immunisation at Home) — `priceInr: null` (Pending verification; cold-chain & vaccine MRP + administration fee to be configured by Admin)
- **Catheter & Tube Care** (Foley catheter / Ryles tube / cannula care) — `priceInr: null` (Pending clinical protocol & fee verification)
- **IV Drips & Infusion Support** — `priceInr: null` (Pending physician order protocol & senior nurse rate verification)

---

## 4. New Sarwajan VaidyaCare & Vaidya 24 Modules (Prepared as Drafts)

Prepared per company scope for Patna & Bihar (all prices `null` / **Pending Rate Card Configuration** in Admin Dashboard):

1. **Doctor Consultation**
   - Tele-Consultation (General Physician / Family Medicine)
   - Home Doctor Visit (Patna Municipal Area)
2. **Ayurvedic & Wellness**
   - Registered BAMS Ayurvedic Consultation
   - Preventive Lifestyle & Prakriti Wellness Assessment
   - Guided Home Abhyanga / Post-Recovery Wellness Support *(subject to clinical eligibility)*
3. **Elderly Care (`वैद्य 24` Identity)**
   - Senior Vitals & Medication Adherence Visit
   - Post-Hospitalisation Elder Recovery Support Plan
   - Dedicated Attendant / Companion Care Coordination
4. **Home Healthcare**
   - All verified nursing, wound care, nebulisation, injection, IV, catheter, and diagnostic collection modules
5. **Emergency Assistance (`वैद्य 24` Identity)**
   - **Important Regulatory Note:** Prepared as **24×7 Emergency Triage, Ambulance Coordination & 108/112 Escalation Support** until dedicated ambulance/ALS licensing is verified. Clearly displays 108/112 national emergency numbers.

---

## 5. Packages, Subscriptions & Discounts Model

- Dynamic `Package` and `DiscountCode` tables are built into PostgreSQL/Prisma so Admin can create:
  - Multi-session packages (e.g., 5-day wound care or physio packs)
  - Monthly Elder Care plans (`वैद्य 24`)
  - Seasonal/introductory promo codes
- No package prices are invented upfront; sample structures are seeded in `DRAFT` state for admin verification before publishing.

