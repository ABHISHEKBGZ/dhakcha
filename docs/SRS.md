# Software Requirements Specification (SRS)
# Dhakcha VillageOS – Dynamic Governance & Citizen Management Platform

## 1. System Vision
Build a real Digital Panchayat Operating System. Nothing should be hardcoded. Everything must be:
- Dynamic
- Database Driven
- Role Based
- Auditable
- Approval Controlled

No fake statistics. No demo data. No manually coded scheme lists. No manually coded contacts.

---

## 2. VillageOS Data Authenticity & Responsibility Rules (Mandatory)

### RULE 1: NEVER SHOW FAKE DATA
The system must never display:
* Estimated beneficiary status
* Estimated scheme eligibility
* Fake complaint counts
* Fake satisfaction ratings
* Fake analytics
* Hardcoded payment status
* Hardcoded officer information
* Hardcoded scheme approval status

Forbidden Examples:
- ❌ PM-KISAN Active
- ❌ Last Installment ₹2000 Received
- ❌ PMAY Waiting List
- ❌ MGNREGA 45/100 Days Used
- *unless verified from official records or approved Panchayat records.*

### RULE 2: SHOW DATA CONFIDENCE
Every record must have:
- **Source**: e.g., Panchayat Database, State API, CSC Portal
- **Last Updated**: Date/Time of verification
- **Verified By**: Name/Role of the verifying authority
- **Status**: Verified / Pending / Unverified
- **Confidence**: High / Medium / Low (determined by source verification level)

**Example representation on the UI:**
> **Source**: Panchayat Database  
> **Last Updated**: 12 June 2026  
> **Verified By**: Panchayat Admin  
> **Status**: Verified  

### RULE 3: ROLE-BASED RESPONSIBILITY

#### Citizen
- **Can**: View schemes, check eligibility, apply for schemes, track application status, submit complaints, view Gram Sabha notices, download forms, manage their profile.
- **Cannot**: Publish content, approve applications, modify other citizens' data, view audit logs, or edit administrative details.

#### Panchayat Admin & CSC Operators (VillageOS Admin)
- **Can**: Add/edit/archive schemes, review/approve/update scheme applications, manage complaints (assign, resolve, escalate), post Gram Sabha notices, update contact directories.
- **Cannot**: Alter audit logs (read-only for security and accountability).

#### Super Admin (System Governor)
- **Role details**: Abhishek Kumar (Mobile: 9572616459)
- **Can**: Fully manage system, assign administrative roles, audit user actions via logs, override status if required under audit, adjust platform configurations.

---

## 3. Core Modules & Schema Specifications

### 3.1 Schemes & Eligibility Engine
All schemes must be loaded dynamically from the database. The scheme attributes include:
- ID, Name, Name (English), Category, Description, Benefits (JSON), Eligibility Rules (JSON), Required Documents (JSON), Application Process (JSON), Official URL, Official Helpline, Department, State Specificity (e.g. Jharkhand specific), Status (draft/review/published/archived), FAQs (JSON).

### 3.2 Complaint Management
- Ticket generation (e.g., `CMP-XXXXXXXX`)
- Timeline tracking (history of actions, actors, and notes)
- Multi-level escalation (Levels 1 to 4)

### 3.3 Gram Sabha Notices
- Dynamic list of announcements categorized by urgency (`critical`, `normal`, `info`).

### 3.4 Contact Directory
- Panchayat officials, emergency services, CHC, Anganwadi, and BDO.
