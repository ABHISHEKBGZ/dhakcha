// ============================================================
// Dhakcha VillageOS - Express Server v2.0
// Dynamic backend: Auth, Schemes, Complaints, Notices, Contacts
// ============================================================

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const { initializeDB, getDB, all, get, saveDB } = require('./database/init');

const app = express();
const PORT = 8082;
const JWT_SECRET = 'dhakcha-villageos-secret-2026';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ─── AUTH MIDDLEWARE ───
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token required' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

function adminOnly(req, res, next) {
  const adminRoles = ['super_admin', 'panchayat_admin', 'csc_operator'];
  if (!adminRoles.includes(req.user?.role)) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

function superAdminOnly(req, res, next) {
  if (req.user?.role !== 'super_admin') {
    return res.status(403).json({ error: 'Super admin access required' });
  }
  next();
}

// ─── AUDIT LOG ───
async function auditLog(userId, action, resourceType, resourceId, details, ip) {
  const db = await getDB();
  db.run(`INSERT INTO audit_log (id, user_id, action, resource_type, resource_id, details, ip_address) VALUES (?,?,?,?,?,?,?)`,
    [uuidv4(), userId, action, resourceType, resourceId, details, ip]);
  saveDB();
}

// ============================================================
// AUTH ROUTES
// ============================================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { mobile, pin } = req.body;
    if (!mobile || !pin) return res.status(400).json({ error: 'Mobile और PIN जरूरी हैं' });
    const db = await getDB();
    const user = get(db, 'SELECT * FROM users WHERE mobile = ?', [mobile]);
    if (!user) return res.status(401).json({ error: 'मोबाइल नंबर नहीं मिला' });
    const valid = bcrypt.compareSync(pin, user.pin_hash);
    if (!valid) return res.status(401).json({ error: 'PIN गलत है' });
    db.run('UPDATE users SET last_login = datetime("now") WHERE id = ?', [user.id]);
    saveDB();
    const token = jwt.sign({ id: user.id, mobile: user.mobile, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    const { pin_hash, ...safeUser } = user;
    auditLog(user.id, 'LOGIN', 'user', user.id, 'Login successful', req.ip);
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, mobile, pin, ward, gender, occupation, annual_income, is_bpl, ration_card_type, family_size, is_farmer, caste_category } = req.body;
    if (!name || !mobile || !pin) return res.status(400).json({ error: 'नाम, मोबाइल और PIN जरूरी हैं' });
    if (pin.length < 4) return res.status(400).json({ error: 'PIN कम से कम 4 अंकों का होना चाहिए' });
    const db = await getDB();
    const existing = get(db, 'SELECT id FROM users WHERE mobile = ?', [mobile]);
    if (existing) return res.status(409).json({ error: 'यह मोबाइल नंबर पहले से पंजीकृत है' });
    const pin_hash = bcrypt.hashSync(pin, 10);
    const id = uuidv4();
    db.run(`INSERT INTO users (id, name, mobile, pin_hash, role, ward, gender, occupation, annual_income, is_bpl, ration_card_type, family_size, is_farmer, caste_category)
            VALUES (?,?,?,?,'citizen',?,?,?,?,?,?,?,?,?)`,
      [id, name, mobile, pin_hash, ward||null, gender||null, occupation||null,
       annual_income||0, is_bpl?1:0, ration_card_type||null, family_size||4, is_farmer?1:0, caste_category||null]);
    saveDB();
    const token = jwt.sign({ id, mobile, role: 'citizen', name }, JWT_SECRET, { expiresIn: '7d' });
    auditLog(id, 'REGISTER', 'user', id, 'New citizen registered', req.ip);
    res.json({ token, user: { id, name, mobile, role: 'citizen', ward } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const db = await getDB();
  const user = get(db, 'SELECT * FROM users WHERE id = ?', [req.user.id]);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { pin_hash, ...safeUser } = user;
  res.json(safeUser);
});

app.patch('/api/auth/profile', authMiddleware, async (req, res) => {
  try {
    const { gender, occupation, annual_income, is_bpl, ration_card_type, family_size, is_farmer, is_disabled, is_widow, is_senior, housing_type, caste_category, dob, education, is_shg_member, is_pregnant, student_status, land_owned_acres } = req.body;
    const db = await getDB();
    db.run(`UPDATE users SET gender=?, occupation=?, annual_income=?, is_bpl=?, ration_card_type=?, family_size=?, is_farmer=?, is_disabled=?, is_widow=?, is_senior=?, housing_type=?, caste_category=?, dob=?, education=?, is_shg_member=?, is_pregnant=?, student_status=?, land_owned_acres=?, profile_complete=1
            WHERE id=?`,
      [gender, occupation, annual_income||0, is_bpl?1:0, ration_card_type, family_size||4, is_farmer?1:0, is_disabled?1:0, is_widow?1:0, is_senior?1:0, housing_type, caste_category, dob, education, is_shg_member?1:0, is_pregnant?1:0, student_status, land_owned_acres||0, req.user.id]);
    saveDB();
    auditLog(req.user.id, 'PROFILE_UPDATE', 'user', req.user.id, 'Profile updated', req.ip);
    res.json({ success: true, message: 'प्रोफाइल अपडेट हो गई' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// SCHEMES ROUTES
// ============================================================
app.get('/api/schemes', async (req, res) => {
  try {
    const db = await getDB();
    const { category, jharkhand_only, search, status } = req.query;
    let sql = `SELECT id, name, name_en, category, description, benefits, eligibility_rules, documents, application_process, official_url, official_helpline, department, is_jharkhand_specific, status, faqs, published_at FROM schemes WHERE 1=1`;
    const params = [];
    const reqStatus = status || 'published';
    sql += ` AND status = ?`; params.push(reqStatus);
    if (category && category !== 'all') { sql += ` AND category = ?`; params.push(category); }
    if (jharkhand_only === '1') { sql += ` AND is_jharkhand_specific = 1`; }
    if (search) { sql += ` AND (name LIKE ? OR description LIKE ?)`; params.push(`%${search}%`, `%${search}%`); }
    sql += ` ORDER BY name`;
    const schemes = all(db, sql, params);
    res.json(schemes.map(s => ({
      ...s,
      benefits: JSON.parse(s.benefits || '[]'),
      eligibility_rules: JSON.parse(s.eligibility_rules || '{}'),
      documents: JSON.parse(s.documents || '[]'),
      application_process: JSON.parse(s.application_process || '[]'),
      faqs: JSON.parse(s.faqs || '[]'),
      is_jharkhand_specific: !!s.is_jharkhand_specific
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/schemes/:id', async (req, res) => {
  try {
    const db = await getDB();
    const s = get(db, 'SELECT * FROM schemes WHERE id = ?', [req.params.id]);
    if (!s) return res.status(404).json({ error: 'Scheme not found' });
    res.json({
      ...s,
      benefits: JSON.parse(s.benefits || '[]'),
      eligibility_rules: JSON.parse(s.eligibility_rules || '{}'),
      documents: JSON.parse(s.documents || '[]'),
      application_process: JSON.parse(s.application_process || '[]'),
      faqs: JSON.parse(s.faqs || '[]'),
      is_jharkhand_specific: !!s.is_jharkhand_specific
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/schemes', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, name_en, category, description, benefits, eligibility_rules, documents, application_process, official_url, official_helpline, department, is_jharkhand_specific, faqs } = req.body;
    if (!name || !category || !description) return res.status(400).json({ error: 'नाम, श्रेणी और विवरण जरूरी हैं' });
    const db = await getDB();
    const id = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now().toString().slice(-4);
    db.run(`INSERT INTO schemes (id, name, name_en, category, description, benefits, eligibility_rules, documents, application_process, official_url, official_helpline, department, is_jharkhand_specific, status, faqs, created_by)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'draft',?,?)`,
      [id, name, name_en||null, category, description,
       JSON.stringify(benefits||[]), JSON.stringify(eligibility_rules||{}),
       JSON.stringify(documents||[]), JSON.stringify(application_process||[]),
       official_url||null, official_helpline||null, department||null,
       is_jharkhand_specific?1:0, JSON.stringify(faqs||[]), req.user.id]);
    saveDB();
    auditLog(req.user.id, 'SCHEME_CREATE', 'scheme', id, `Created: ${name}`, req.ip);
    res.json({ success: true, id, message: 'योजना Draft में सहेजी गई' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/schemes/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, category, description, benefits, eligibility_rules, documents, application_process, official_url, official_helpline, department, faqs, is_jharkhand_specific } = req.body;
    const db = await getDB();
    db.run(`UPDATE schemes SET name=?, category=?, description=?, benefits=?, eligibility_rules=?, documents=?, application_process=?, official_url=?, official_helpline=?, department=?, faqs=?, is_jharkhand_specific=?, updated_at=datetime('now') WHERE id=?`,
      [name, category, description, JSON.stringify(benefits||[]), JSON.stringify(eligibility_rules||{}),
       JSON.stringify(documents||[]), JSON.stringify(application_process||[]),
       official_url||null, official_helpline||null, department||null,
       JSON.stringify(faqs||[]), is_jharkhand_specific?1:0, req.params.id]);
    saveDB();
    auditLog(req.user.id, 'SCHEME_UPDATE', 'scheme', req.params.id, `Updated: ${name}`, req.ip);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/schemes/:id/status', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['draft', 'review', 'approved', 'published', 'archived'];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: 'Invalid status' });
    const db = await getDB();
    const extra = status === 'published' ? `, published_at = datetime('now')` : '';
    db.run(`UPDATE schemes SET status=?${extra}, updated_at=datetime('now') WHERE id=?`, [status, req.params.id]);
    saveDB();
    auditLog(req.user.id, `SCHEME_${status.toUpperCase()}`, 'scheme', req.params.id, `Status: ${status}`, req.ip);
    res.json({ success: true, message: `योजना की स्थिति "${status}" हो गई` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// ELIGIBILITY ENGINE
// ============================================================
app.post('/api/eligibility/check', async (req, res) => {
  try {
    const profile = req.body;
    const db = await getDB();
    const schemes = all(db, `SELECT * FROM schemes WHERE status = 'published'`);
    
    const results = schemes.map(s => {
      const rules = JSON.parse(s.eligibility_rules || '{}');
      let score = 0;
      let maxScore = 0;
      const reasons = [];
      const missing = [];

      // Farmer check
      if (rules.farmer !== undefined) {
        maxScore += 20;
        if (profile.is_farmer && rules.farmer) { score += 20; reasons.push('✅ किसान हैं'); }
        else if (!profile.is_farmer && rules.farmer) { missing.push('किसान होना जरूरी'); }
      }
      // BPL check
      if (rules.is_bpl !== undefined) {
        maxScore += 25;
        if (profile.is_bpl && rules.is_bpl) { score += 25; reasons.push('✅ BPL परिवार'); }
        else if (!profile.is_bpl && rules.is_bpl) { missing.push('BPL परिवार होना जरूरी'); }
      }
      // Gender check
      if (rules.gender) {
        maxScore += 20;
        if (profile.gender === rules.gender) { score += 20; reasons.push(`✅ लिंग मेल खाता है`); }
        else { missing.push(`${rules.gender === 'female' ? 'महिला' : 'पुरुष'} आवेदक जरूरी`); }
      }
      // Widow check
      if (rules.is_widow !== undefined) {
        maxScore += 15;
        if (profile.is_widow && rules.is_widow) { score += 15; reasons.push('✅ विधवा हैं'); }
        else if (rules.is_widow && !profile.is_widow) { missing.push('विधवा होना जरूरी'); }
      }
      // Senior check
      if (rules.is_senior !== undefined) {
        maxScore += 15;
        if (profile.is_senior && rules.is_senior) { score += 15; reasons.push('✅ 60+ वर्ष'); }
        else if (rules.is_senior && !profile.is_senior) { missing.push('60+ वर्ष आयु जरूरी'); }
      }
      // Pregnant check
      if (rules.is_pregnant !== undefined) {
        maxScore += 20;
        if (profile.is_pregnant && rules.is_pregnant) { score += 20; reasons.push('✅ गर्भवती हैं'); }
        else if (rules.is_pregnant && !profile.is_pregnant) { missing.push('गर्भवती होना जरूरी'); }
      }
      // Student check
      if (rules.student_status && rules.student_status.length > 0) {
        maxScore += 15;
        if (rules.student_status.includes(profile.student_status)) { score += 15; reasons.push('✅ छात्र हैं'); }
        else { missing.push('छात्र होना जरूरी'); }
      }
      // Caste check
      if (rules.caste_category && rules.caste_category.length > 0) {
        maxScore += 15;
        if (rules.caste_category.includes(profile.caste_category)) { score += 15; reasons.push(`✅ ${profile.caste_category} वर्ग`); }
        else { missing.push(`SC/ST/OBC वर्ग जरूरी`); }
      }
      // Housing type
      if (rules.housing_type && rules.housing_type.length > 0) {
        maxScore += 15;
        if (rules.housing_type.includes(profile.housing_type)) { score += 15; reasons.push('✅ कच्चा/बेघर'); }
        else { missing.push('कच्चा मकान या बेघर होना जरूरी'); }
      }
      // State specific
      if (rules.state === 'Jharkhand') {
        maxScore += 10;
        if (profile.state === 'Jharkhand' || !profile.state) { score += 10; reasons.push('✅ झारखंड निवासी'); }
        else { missing.push('झारखंड का निवासी होना जरूरी'); }
      }
      // Age checks
      if (rules.age_min && profile.age) {
        maxScore += 10;
        if (profile.age >= rules.age_min) { score += 10; }
        else { missing.push(`${rules.age_min}+ वर्ष आयु जरूरी`); }
      }

      // If no specific rules, base eligibility on general criteria
      if (maxScore === 0) {
        maxScore = 10; score = 8; // Generic schemes are broadly eligible
        reasons.push('✅ सार्वभौमिक योजना');
      }

      const percentage = Math.round((score / maxScore) * 100);
      let eligibility_label, eligibility_color;
      if (percentage >= 85) { eligibility_label = 'अत्यधिक पात्र'; eligibility_color = '#2D6A4F'; }
      else if (percentage >= 60) { eligibility_label = 'संभवतः पात्र'; eligibility_color = '#F57F17'; }
      else if (percentage >= 35) { eligibility_label = 'और जाँचें'; eligibility_color = '#1565C0'; }
      else { eligibility_label = 'अपात्र'; eligibility_color = '#D32F2F'; }

      return {
        scheme_id: s.id,
        scheme_name: s.name,
        category: s.category,
        percentage,
        eligibility_label,
        eligibility_color,
        reasons,
        missing_criteria: missing,
        documents: JSON.parse(s.documents || '[]'),
        official_url: s.official_url,
        official_helpline: s.official_helpline,
        department: s.department
      };
    }).sort((a, b) => b.percentage - a.percentage);

    // Save session for analytics
    const sessionId = uuidv4();
    const sessionDb = await getDB();
    sessionDb.run(`INSERT INTO eligibility_sessions (id, user_id, profile_snapshot, results) VALUES (?,?,?,?)`,
      [sessionId, profile.user_id||null, JSON.stringify(profile), JSON.stringify(results.slice(0,10))]);
    saveDB();

    res.json({ results, profile_received: profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// SCHEME APPLICATIONS / STATUS TRACKING
// ============================================================
app.post('/api/applications', async (req, res) => {
  try {
    const { scheme_id, citizen_name, citizen_mobile, documents_submitted, user_id } = req.body;
    if (!scheme_id || !citizen_mobile) return res.status(400).json({ error: 'योजना और मोबाइल नंबर जरूरी है' });
    const db = await getDB();
    const scheme = get(db, 'SELECT name FROM schemes WHERE id = ?', [scheme_id]);
    if (!scheme) return res.status(404).json({ error: 'योजना नहीं मिली' });
    const app_no = `DKC-${scheme_id.toUpperCase().slice(0,3)}-${Date.now().toString().slice(-6)}`;
    const id = uuidv4();
    db.run(`INSERT INTO scheme_applications (id, user_id, scheme_id, application_number, citizen_name, citizen_mobile, status, documents_submitted)
            VALUES (?,?,?,?,?,?,'submitted',?)`,
      [id, user_id||null, scheme_id, app_no, citizen_name||'नागरिक', citizen_mobile, JSON.stringify(documents_submitted||[])]);
    saveDB();
    res.json({ success: true, application_number: app_no, message: `आवेदन दर्ज हुआ। आपका आवेदन नंबर है: ${app_no}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/applications/status/:app_number', async (req, res) => {
  try {
    const db = await getDB();
    const app = get(db, `SELECT sa.*, s.name as scheme_name, s.official_url, s.official_helpline FROM scheme_applications sa JOIN schemes s ON sa.scheme_id = s.id WHERE sa.application_number = ?`, [req.params.app_number]);
    if (!app) return res.status(404).json({ error: 'आवेदन नंबर नहीं मिला। कृपया सही नंबर दर्ज करें।' });
    res.json({
      ...app,
      documents_submitted: JSON.parse(app.documents_submitted || '[]'),
      status_hindi: statusHindi(app.status),
      status_icon: statusIcon(app.status)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/applications/mobile/:mobile', async (req, res) => {
  try {
    const db = await getDB();
    const apps = all(db, `SELECT sa.*, s.name as scheme_name FROM scheme_applications sa JOIN schemes s ON sa.scheme_id = s.id WHERE sa.citizen_mobile = ? ORDER BY sa.submitted_at DESC`, [req.params.mobile]);
    res.json(apps.map(a => ({ ...a, status_hindi: statusHindi(a.status), status_icon: statusIcon(a.status) })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/applications/:id/status', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { status, notes, rejection_reason, benefit_amount } = req.body;
    const db = await getDB();
    const extra = status === 'benefit_released' ? `, benefit_released_at = datetime('now'), benefit_amount = '${benefit_amount||""}'` : '';
    db.run(`UPDATE scheme_applications SET status=?, notes=?, rejection_reason=?, updated_at=datetime('now')${extra} WHERE id=?`,
      [status, notes||null, rejection_reason||null, req.params.id]);
    saveDB();
    auditLog(req.user.id, `APPLICATION_${status.toUpperCase()}`, 'application', req.params.id, notes||'', req.ip);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// COMPLAINTS
// ============================================================
app.post('/api/complaints', async (req, res) => {
  try {
    const { citizen_name, citizen_mobile, scheme_id, category, title, description, ward, user_id } = req.body;
    if (!citizen_mobile || !category || !title || !description) return res.status(400).json({ error: 'सभी जरूरी फ़ील्ड भरें' });
    const db = await getDB();
    const ticket_id = `CMP-${Date.now().toString().slice(-8)}`;
    const id = uuidv4();
    db.run(`INSERT INTO complaints (id, ticket_id, user_id, citizen_name, citizen_mobile, scheme_id, category, title, description, ward, status, escalation_level)
            VALUES (?,?,?,?,?,?,?,?,?,?,'submitted',1)`,
      [id, ticket_id, user_id||null, citizen_name||'नागरिक', citizen_mobile, scheme_id||null, category, title, description, ward||null]);
    db.run(`INSERT INTO complaint_timeline (id, complaint_id, action, actor, note) VALUES (?,?,'submitted','citizen','शिकायत दर्ज की गई')`,
      [uuidv4(), id]);
    saveDB();
    res.json({ success: true, ticket_id, message: `शिकायत दर्ज हुई। टिकट नंबर: ${ticket_id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/complaints/track/:ticket_id', async (req, res) => {
  try {
    const db = await getDB();
    const complaint = get(db, `SELECT c.*, s.name as scheme_name FROM complaints c LEFT JOIN schemes s ON c.scheme_id = s.id WHERE c.ticket_id = ?`, [req.params.ticket_id]);
    if (!complaint) return res.status(404).json({ error: 'टिकट नंबर नहीं मिला' });
    const timeline = all(db, 'SELECT * FROM complaint_timeline WHERE complaint_id = ? ORDER BY created_at ASC', [complaint.id]);
    res.json({ ...complaint, status_hindi: statusHindi(complaint.status), timeline });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/complaints/mobile/:mobile', async (req, res) => {
  try {
    const db = await getDB();
    const complaints = all(db, 'SELECT * FROM complaints WHERE citizen_mobile = ? ORDER BY created_at DESC', [req.params.mobile]);
    res.json(complaints.map(c => ({ ...c, status_hindi: statusHindi(c.status) })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/complaints', authMiddleware, adminOnly, async (req, res) => {
  try {
    const db = await getDB();
    const complaints = all(db, 'SELECT * FROM complaints ORDER BY created_at DESC');
    res.json(complaints.map(c => ({ ...c, status_hindi: statusHindi(c.status) })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/complaints/:id/status', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { status, assigned_to, resolution_notes, escalation_level } = req.body;
    const db = await getDB();
    const extra = status === 'resolved' ? `, resolved_at = datetime('now')` : '';
    db.run(`UPDATE complaints SET status=?, assigned_to=?, resolution_notes=?, escalation_level=?, updated_at=datetime('now')${extra} WHERE id=?`,
      [status, assigned_to||null, resolution_notes||null, escalation_level||1, req.params.id]);
    db.run(`INSERT INTO complaint_timeline (id, complaint_id, action, actor, note) VALUES (?,?,?,?,?)`,
      [uuidv4(), req.params.id, status, req.user.name||'Admin', resolution_notes||`स्थिति: ${statusHindi(status)}`]);
    saveDB();
    auditLog(req.user.id, `COMPLAINT_${status.toUpperCase()}`, 'complaint', req.params.id, resolution_notes||'', req.ip);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// NOTICES
// ============================================================
app.get('/api/notices', async (req, res) => {
  try {
    const db = await getDB();
    const status = req.query.all === '1' ? null : 'published';
    const sql = status ? `SELECT * FROM notices WHERE status = 'published' ORDER BY created_at DESC` : `SELECT * FROM notices ORDER BY created_at DESC`;
    res.json(all(db, sql));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notices', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { title, content, urgency, notice_date, expiry_date } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'शीर्षक और सामग्री जरूरी है' });
    const db = await getDB();
    const id = uuidv4();
    db.run(`INSERT INTO notices (id, title, content, urgency, notice_date, expiry_date, status, created_by) VALUES (?,?,?,?,?,?,'draft',?)`,
      [id, title, content, urgency||'normal', notice_date||null, expiry_date||null, req.user.id]);
    saveDB();
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/notices/:id/publish', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { publish } = req.body;
    const db = await getDB();
    const status = publish ? 'published' : 'draft';
    const extra = publish ? `, published_at = datetime('now')` : '';
    db.run(`UPDATE notices SET status=?${extra} WHERE id=?`, [status, req.params.id]);
    saveDB();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/notices/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const db = await getDB();
    db.run('UPDATE notices SET status="archived" WHERE id=?', [req.params.id]);
    saveDB();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// CONTACTS
// ============================================================
app.get('/api/contacts', async (req, res) => {
  try {
    const db = await getDB();
    const { category } = req.query;
    let sql = `SELECT * FROM contacts WHERE status = 'published'`;
    const params = [];
    if (category) { sql += ` AND category = ?`; params.push(category); }
    sql += ' ORDER BY is_emergency DESC, name ASC';
    res.json(all(db, sql, params));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/contacts', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, designation, department, phone, email, address, ward, category, is_emergency, emergency_number } = req.body;
    const db = await getDB();
    const id = uuidv4();
    db.run(`INSERT INTO contacts (id, name, designation, department, phone, email, address, ward, category, is_emergency, emergency_number, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,'published')`,
      [id, name, designation, department, phone||null, email||null, address||null, ward||null, category||'panchayat', is_emergency?1:0, emergency_number||null]);
    saveDB();
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/contacts/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const db = await getDB();
    db.run("UPDATE contacts SET status='archived' WHERE id=?", [req.params.id]);
    saveDB();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// ADMIN DASHBOARD
// ============================================================
app.get('/api/admin/dashboard', authMiddleware, adminOnly, async (req, res) => {
  try {
    const db = await getDB();
    const stats = {
      total_citizens: get(db, `SELECT COUNT(*) as c FROM users WHERE role='citizen'`)?.c || 0,
      total_schemes: get(db, `SELECT COUNT(*) as c FROM schemes WHERE status='published'`)?.c || 0,
      draft_schemes: get(db, `SELECT COUNT(*) as c FROM schemes WHERE status='draft'`)?.c || 0,
      total_applications: get(db, `SELECT COUNT(*) as c FROM scheme_applications`)?.c || 0,
      pending_applications: get(db, `SELECT COUNT(*) as c FROM scheme_applications WHERE status='submitted'`)?.c || 0,
      approved_applications: get(db, `SELECT COUNT(*) as c FROM scheme_applications WHERE status='approved'`)?.c || 0,
      total_complaints: get(db, `SELECT COUNT(*) as c FROM complaints`)?.c || 0,
      open_complaints: get(db, `SELECT COUNT(*) as c FROM complaints WHERE status NOT IN ('resolved','closed')`)?.c || 0,
      resolved_complaints: get(db, `SELECT COUNT(*) as c FROM complaints WHERE status='resolved'`)?.c || 0,
      published_notices: get(db, `SELECT COUNT(*) as c FROM notices WHERE status='published'`)?.c || 0,
      total_contacts: get(db, `SELECT COUNT(*) as c FROM contacts WHERE status='published'`)?.c || 0,
    };
    const recent_applications = all(db, `SELECT sa.*, s.name as scheme_name FROM scheme_applications sa JOIN schemes s ON sa.scheme_id = s.id ORDER BY sa.submitted_at DESC LIMIT 10`);
    const recent_complaints = all(db, `SELECT * FROM complaints ORDER BY created_at DESC LIMIT 10`);
    const scheme_popularity = all(db, `SELECT s.name, COUNT(sa.id) as applications FROM schemes s LEFT JOIN scheme_applications sa ON s.id = sa.scheme_id WHERE s.status='published' GROUP BY s.id ORDER BY applications DESC LIMIT 8`);
    const category_stats = all(db, `SELECT category, COUNT(*) as c FROM schemes WHERE status='published' GROUP BY category`);
    res.json({ stats, recent_applications, recent_complaints, scheme_popularity, category_stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/applications', authMiddleware, adminOnly, async (req, res) => {
  try {
    const db = await getDB();
    const { status } = req.query;
    let sql = `SELECT sa.*, s.name as scheme_name FROM scheme_applications sa JOIN schemes s ON sa.scheme_id = s.id`;
    const params = [];
    if (status) { sql += ' WHERE sa.status = ?'; params.push(status); }
    sql += ' ORDER BY sa.submitted_at DESC';
    const apps = all(db, sql, params);
    res.json(apps.map(a => ({ ...a, status_hindi: statusHindi(a.status) })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/audit-log', authMiddleware, superAdminOnly, async (req, res) => {
  try {
    const db = await getDB();
    const logs = all(db, 'SELECT al.*, u.name as user_name FROM audit_log al LEFT JOIN users u ON al.user_id = u.id ORDER BY al.created_at DESC LIMIT 200');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── TELEMETRY (legacy compat) ───
app.post('/log', async (req, res) => {
  res.json({ status: 'logged' });
});

// ─── HELPER FUNCTIONS ───
function statusHindi(s) {
  const m = { draft:'मसौदा', submitted:'जमा हुआ', under_review:'समीक्षाधीन', assigned:'सौंपा गया', in_progress:'प्रगति में', under_verification:'सत्यापन जारी', approved:'स्वीकृत', rejected:'अस्वीकृत', benefit_released:'लाभ जारी', resolved:'हल हुआ', closed:'बंद', escalated:'एस्केलेट' };
  return m[s] || s;
}
function statusIcon(s) {
  const m = { draft:'📝', submitted:'📤', under_verification:'🔍', under_review:'🔍', assigned:'👤', in_progress:'⚙️', approved:'✅', rejected:'❌', benefit_released:'💰', resolved:'✅', closed:'🔒', escalated:'⬆️' };
  return m[s] || '📋';
}

// ============================================================
// START SERVER
// ============================================================
(async () => {
  await initializeDB();
  app.listen(PORT, () => {
    console.log('');
    console.log('╔══════════════════════════════════════════════════════╗');
    console.log('║     🏛️  Dhakcha VillageOS v2.0 - STARTED             ║');
    console.log('╠══════════════════════════════════════════════════════╣');
    console.log(`║  🌐 Portal:      http://localhost:${PORT}               ║`);
    console.log(`║  🔧 Admin Panel: http://localhost:${PORT}/admin/         ║`);
    console.log(`║  📡 API Base:    http://localhost:${PORT}/api/           ║`);
    console.log('╠══════════════════════════════════════════════════════╣');
    console.log('║  Admin Login: 9572616459  | PIN: admin123            ║');
    console.log('║  Test Citizen: 8765432109 | PIN: 1234                ║');
    console.log('╚══════════════════════════════════════════════════════╝');
    console.log('');
  });
})();
