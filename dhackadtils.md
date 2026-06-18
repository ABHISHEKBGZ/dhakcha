# Citizen Account Center Analysis & Reliability Plan

This document details all information displayed within the **Citizen Account Center** (Authenticated View) in `index.html` and other sub-pages, identifying hardcoded/unreliable elements, and proposing concrete fixes to make the page highly user-centric and reliable (following VillageOS Data Authenticity Rules).

---

## 1. Information Currently Shown in Citizen Account Center

### 1.1 Citizen Profile Section
- **Citizen Name**: Loaded dynamically from local session (`user-profile-name`).
- **Ward & Location**: Loaded dynamically from local session (`user-profile-meta`).
- **Aadhaar Number**: Loaded dynamically from local session (`user-profile-aadhaar`) but masked.
- **Mobile Number**: Loaded dynamically from local session (`user-profile-phone`).
- **PM Kisan status**: Hardcoded as:
  > **पीएम किसान लाभ स्थिति**: सक्रिय (₹2000 अंतिम किस्त प्राप्त)
- **Ration Eligibility**: Hardcoded as:
  > **राशन पात्रता**: संबद्ध (भुवनेश्वर महतो दुकान)

### 1.2 Your Filed Complaints Section
- Lists complaints filed by the user (`user-complaints-list`). Displays status stages (Submitted, In Review, Approved, Assigned, Escalated, Closed).

### 1.3 Administrative Analytics Dashboard (Admin View only)
- **Top Service**: Hardcoded as:
  > Aadhaar Updates (45%)
- **Total Grievances**: Dynamically populated (`analytics-total-complaints`).
- **Resolution Rate**: Dynamically populated (`analytics-resolution-rate`).
- **Citizen Satisfaction**: Hardcoded as:
  > ⭐ 4.2 / 5.0

---

## 2. Page Fixes for Reliability and User-Centricity

To ensure compliance with the **VillageOS Data Authenticity & Responsibility Rules** (e.g., *Rule 1: Never Show Fake Data*, *Rule 2: Show Data Confidence*), we must update the Citizen Account Center layout and backing JS logic.

### 2.1 Replacing Hardcoded Scheme Benefit/Ration Data
Instead of showing generic hardcoded lines for PM-Kisan or Ration shop, the UI should show a list of **Verified Scheme Linkages** associated with the logged-in user.

Each verified linkage will display:
- **Scheme Name** (e.g., PM-KISAN, Ration Card/PDS)
- **Current Status** (e.g., Active / Under Verification / Suspended)
- **Benefit Details** (e.g., Last installment amount, Ration quota details)
- **Data Confidence Metadata**:
  - *Source*: e.g., Palamu District PDS Database
  - *Last Updated*: Verification timestamp
  - *Verified By*: Panchayat Administrator (CSC / BDO)

### 2.2 Implementing Dynamic Analytics
- Instead of showing a static "Aadhaar Updates (45%)", the system should calculate the actual top-used service dynamically based on submitted `scheme_applications` and `complaints` counts.
- Instead of "⭐ 4.2 / 5.0" satisfaction, this should load the average of actual `citizen_feedback` values submitted by citizens on resolved complaints (1 to 5 stars).

---

## 3. Implementation Plan

### Step 1: Database Schema Expansion
Add a table `user_benefits` or use `beneficiary_records` (seeded with real/verified records linked to user's Aadhaar or Mobile).

```sql
CREATE TABLE IF NOT EXISTS beneficiary_records (
  id TEXT PRIMARY KEY,
  aadhaar_last4 TEXT NOT NULL,
  mobile TEXT NOT NULL,
  scheme_name TEXT NOT NULL,
  status TEXT NOT NULL, -- 'active', 'inactive', 'pending'
  benefit_detail TEXT,  -- e.g. "₹2000 (Installment #14)"
  ration_shop_detail TEXT,
  source TEXT NOT NULL,
  last_updated TEXT NOT NULL,
  verified_by TEXT NOT NULL,
  confidence_level TEXT NOT NULL
);
```

### Step 2: Express Server API Endpoints
Create a secure endpoint `GET /api/auth/me/benefits` that returns the verified benefits/ration details for the currently logged-in user.

### Step 3: Frontend Update in `app.js` and `index.html`
Modify the Citizen Account UI container to dynamically render a list of benefit cards instead of the static bullet points.
