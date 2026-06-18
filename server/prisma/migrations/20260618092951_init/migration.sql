-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "email" TEXT,
    "pin_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'citizen',
    "ward" TEXT,
    "village" TEXT NOT NULL DEFAULT 'ढाकचा',
    "district" TEXT NOT NULL DEFAULT 'पलामू',
    "state" TEXT NOT NULL DEFAULT 'झारखंड',
    "aadhaar_last4" TEXT,
    "dob" TEXT,
    "gender" TEXT,
    "occupation" TEXT,
    "annual_income" INTEGER NOT NULL DEFAULT 0,
    "education" TEXT,
    "caste_category" TEXT,
    "is_bpl" BOOLEAN NOT NULL DEFAULT false,
    "ration_card_type" TEXT,
    "land_owned_acres" REAL NOT NULL DEFAULT 0.0,
    "is_farmer" BOOLEAN NOT NULL DEFAULT false,
    "is_disabled" BOOLEAN NOT NULL DEFAULT false,
    "is_widow" BOOLEAN NOT NULL DEFAULT false,
    "is_senior" BOOLEAN NOT NULL DEFAULT false,
    "family_size" INTEGER NOT NULL DEFAULT 4,
    "housing_type" TEXT NOT NULL DEFAULT 'kuccha',
    "is_shg_member" BOOLEAN NOT NULL DEFAULT false,
    "is_pregnant" BOOLEAN NOT NULL DEFAULT false,
    "student_status" TEXT,
    "profile_complete" BOOLEAN NOT NULL DEFAULT false,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_login" DATETIME
);

-- CreateTable
CREATE TABLE "Scheme" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "name_en" TEXT,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "benefits" TEXT NOT NULL,
    "eligibility_rules" TEXT NOT NULL,
    "documents" TEXT NOT NULL,
    "application_process" TEXT NOT NULL,
    "official_url" TEXT,
    "official_helpline" TEXT,
    "department" TEXT,
    "state_applicability" TEXT NOT NULL DEFAULT 'all',
    "is_jharkhand_specific" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "faqs" TEXT NOT NULL DEFAULT '[]',
    "created_by" TEXT,
    "published_at" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "SchemeApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT,
    "scheme_id" TEXT NOT NULL,
    "application_number" TEXT NOT NULL,
    "citizen_name" TEXT,
    "citizen_mobile" TEXT,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "submitted_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "notes" TEXT,
    "assigned_officer" TEXT,
    "documents_submitted" TEXT NOT NULL DEFAULT '[]',
    "rejection_reason" TEXT,
    "benefit_released_at" DATETIME,
    "benefit_amount" TEXT
);

-- CreateTable
CREATE TABLE "Complaint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ticket_id" TEXT NOT NULL,
    "user_id" TEXT,
    "citizen_name" TEXT,
    "citizen_mobile" TEXT NOT NULL,
    "scheme_id" TEXT,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "escalation_level" INTEGER NOT NULL DEFAULT 1,
    "assigned_to" TEXT,
    "ward" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "resolved_at" DATETIME,
    "resolution_notes" TEXT,
    "citizen_feedback" INTEGER
);

-- CreateTable
CREATE TABLE "ComplaintTimeline" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "complaint_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "actor" TEXT,
    "note" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Notice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "urgency" TEXT NOT NULL DEFAULT 'normal',
    "notice_date" TEXT,
    "expiry_date" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "created_by" TEXT,
    "published_at" DATETIME,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Contact" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "address" TEXT,
    "ward" TEXT,
    "category" TEXT NOT NULL DEFAULT 'panchayat',
    "is_emergency" BOOLEAN NOT NULL DEFAULT false,
    "emergency_number" TEXT,
    "status" TEXT NOT NULL DEFAULT 'published',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT,
    "action" TEXT NOT NULL,
    "resource_type" TEXT,
    "resource_id" TEXT,
    "details" TEXT,
    "ip_address" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'info',
    "read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "EligibilitySession" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT,
    "profile_snapshot" TEXT NOT NULL,
    "results" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "BeneficiaryRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "citizen_mobile" TEXT NOT NULL,
    "scheme_id" TEXT NOT NULL,
    "scheme_name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "benefit_detail" TEXT,
    "source" TEXT NOT NULL,
    "verification_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verified_by" TEXT NOT NULL,
    "confidence" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_mobile_key" ON "User"("mobile");

-- CreateIndex
CREATE UNIQUE INDEX "SchemeApplication_application_number_key" ON "SchemeApplication"("application_number");

-- CreateIndex
CREATE UNIQUE INDEX "Complaint_ticket_id_key" ON "Complaint"("ticket_id");
