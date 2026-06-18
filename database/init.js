// ============================================================
// Dhakcha VillageOS - SQLite Database Layer (sql.js based)
// Pure JavaScript - No native compilation required
// ============================================================

const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, '../villageos.db');

let db = null;

async function getDB() {
  if (db) return db;
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  db.pragma = (stmt) => db.run(`PRAGMA ${stmt}`);
  return db;
}

function saveDB() {
  if (!db) return;
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

// Wrap sql.js to behave like better-sqlite3 (synchronous API)
function run(db, sql, params = []) {
  db.run(sql, params);
  saveDB();
}

function all(db, sql, params = []) {
  const stmt = db.prepare(sql);
  const rows = [];
  stmt.bind(params);
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function get(db, sql, params = []) {
  const rows = all(db, sql, params);
  return rows[0] || null;
}

async function initializeDB() {
  const database = await getDB();

  // Create Schema
  database.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      mobile TEXT UNIQUE NOT NULL,
      email TEXT,
      pin_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'citizen',
      ward TEXT,
      village TEXT DEFAULT 'ढाकचा',
      district TEXT DEFAULT 'पलामू',
      state TEXT DEFAULT 'झारखंड',
      aadhaar_last4 TEXT,
      family_id TEXT,
      gender TEXT,
      dob TEXT,
      occupation TEXT,
      annual_income INTEGER DEFAULT 0,
      education TEXT,
      caste_category TEXT,
      is_bpl INTEGER DEFAULT 0,
      ration_card_type TEXT,
      land_owned_acres REAL DEFAULT 0,
      is_farmer INTEGER DEFAULT 0,
      is_disabled INTEGER DEFAULT 0,
      is_widow INTEGER DEFAULT 0,
      is_senior INTEGER DEFAULT 0,
      family_size INTEGER DEFAULT 4,
      housing_type TEXT DEFAULT 'kuccha',
      is_shg_member INTEGER DEFAULT 0,
      is_pregnant INTEGER DEFAULT 0,
      student_status TEXT,
      profile_complete INTEGER DEFAULT 0,
      verified INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      last_login TEXT
    );

    CREATE TABLE IF NOT EXISTS schemes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      name_en TEXT,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      benefits TEXT NOT NULL,
      eligibility_rules TEXT NOT NULL,
      documents TEXT NOT NULL,
      application_process TEXT NOT NULL,
      official_url TEXT,
      official_helpline TEXT,
      department TEXT,
      state_applicability TEXT DEFAULT 'all',
      is_jharkhand_specific INTEGER DEFAULT 0,
      status TEXT DEFAULT 'draft',
      faqs TEXT DEFAULT '[]',
      created_by TEXT,
      published_at TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS scheme_applications (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      scheme_id TEXT NOT NULL,
      application_number TEXT UNIQUE NOT NULL,
      citizen_name TEXT,
      citizen_mobile TEXT,
      status TEXT DEFAULT 'submitted',
      submitted_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      notes TEXT,
      assigned_officer TEXT,
      documents_submitted TEXT DEFAULT '[]',
      rejection_reason TEXT,
      benefit_released_at TEXT,
      benefit_amount TEXT
    );

    CREATE TABLE IF NOT EXISTS complaints (
      id TEXT PRIMARY KEY,
      ticket_id TEXT UNIQUE NOT NULL,
      user_id TEXT,
      citizen_name TEXT,
      citizen_mobile TEXT NOT NULL,
      scheme_id TEXT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT DEFAULT 'submitted',
      escalation_level INTEGER DEFAULT 1,
      assigned_to TEXT,
      ward TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      resolved_at TEXT,
      resolution_notes TEXT,
      citizen_feedback INTEGER
    );

    CREATE TABLE IF NOT EXISTS complaint_timeline (
      id TEXT PRIMARY KEY,
      complaint_id TEXT NOT NULL,
      action TEXT NOT NULL,
      actor TEXT,
      note TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notices (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      urgency TEXT DEFAULT 'normal',
      notice_date TEXT,
      expiry_date TEXT,
      status TEXT DEFAULT 'draft',
      created_by TEXT,
      published_at TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      designation TEXT NOT NULL,
      department TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      address TEXT,
      ward TEXT,
      category TEXT DEFAULT 'panchayat',
      is_emergency INTEGER DEFAULT 0,
      emergency_number TEXT,
      status TEXT DEFAULT 'published',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_log (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      action TEXT NOT NULL,
      resource_type TEXT,
      resource_id TEXT,
      details TEXT,
      ip_address TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      type TEXT DEFAULT 'info',
      read INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS eligibility_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      profile_snapshot TEXT NOT NULL,
      results TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS beneficiary_records (
      id TEXT PRIMARY KEY,
      citizen_mobile TEXT NOT NULL,
      scheme_id TEXT NOT NULL,
      scheme_name TEXT NOT NULL,
      status TEXT NOT NULL,
      benefit_detail TEXT,
      source TEXT NOT NULL,
      verification_date TEXT NOT NULL,
      verified_by TEXT NOT NULL,
      confidence TEXT NOT NULL
    );
  `);

  // Seed admins if not exists
  const adminExists = get(database, "SELECT id FROM users WHERE mobile = '9572616459'");
  if (!adminExists) {
    const adminPin = bcrypt.hashSync('admin123', 10);
    const citizenPin = bcrypt.hashSync('1234', 10);
    [
      [uuidv4(), 'Abhishek kumar', '9572616459', adminPin, 'super_admin', '5', 1],
      [uuidv4(), 'पंचायत Admin', '9000000002', adminPin, 'panchayat_admin', '3', 1],
      [uuidv4(), 'CSC Operator', '9000000003', adminPin, 'csc_operator', '5', 1],
      [uuidv4(), 'मीना देवी', '8765432109', citizenPin, 'citizen', '5', 1],
    ].forEach(([id, name, mobile, hash, role, ward, verified]) => {
      database.run(`INSERT OR IGNORE INTO users (id, name, mobile, pin_hash, role, ward, verified) VALUES (?,?,?,?,?,?,?)`,
        [id, name, mobile, hash, role, ward, verified]);
    });

    // Seed Schemes
    const schemes = getSchemesSeedData();
    for (const s of schemes) {
      database.run(`INSERT OR IGNORE INTO schemes 
        (id, name, name_en, category, description, benefits, eligibility_rules, documents,
         application_process, official_url, official_helpline, department, state_applicability,
         is_jharkhand_specific, status, faqs, published_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))`,
        [s.id, s.name, s.name_en||null, s.category, s.description,
         JSON.stringify(s.benefits), JSON.stringify(s.eligibility_rules),
         JSON.stringify(s.documents), JSON.stringify(s.application_process),
         s.official_url||null, s.official_helpline||null, s.department||null,
         s.state_applicability||'all', s.is_jharkhand_specific?1:0, 'published',
         JSON.stringify(s.faqs||[])]);
    }

    // Seed contacts
    const contacts = [
      [uuidv4(), 'सुनीता देवी', 'मुखिया', 'ग्राम पंचायत', '9876543200', 'panchayat', 0, null],
      [uuidv4(), 'रामेश्वर महतो', 'पंचायत सेवक', 'ग्राम पंचायत', '9876543201', 'panchayat', 0, null],
      [uuidv4(), 'CSC ऑपरेटर', 'जन सेवा केंद्र', 'CSC ढाकचा', '9988776654', 'csc', 0, null],
      [uuidv4(), 'पुलिस थाना हरिहरगंज', 'पुलिस थाना', 'झारखंड पुलिस', '06549-871100', 'emergency', 1, '100'],
      [uuidv4(), 'CHC हरिहरगंज', 'सामुदायिक स्वास्थ्य केंद्र', 'स्वास्थ्य विभाग', '06549-871050', 'health', 1, '108'],
      [uuidv4(), 'आशा कार्यकर्ता', 'स्वास्थ्य सेविका', 'NHM', '9765432100', 'health', 0, null],
      [uuidv4(), 'आंगनवाड़ी कार्यकर्ता', 'ICDS सेविका', 'WCD विभाग', '9654310987', 'anganwadi', 0, null],
      [uuidv4(), 'BDO हरिहरगंज', 'प्रखंड विकास पदाधिकारी', 'ग्रामीण विकास', '06549-871230', 'govt', 0, null],
    ];
    for (const [id, name, designation, department, phone, category, isEmergency, emergencyNum] of contacts) {
      database.run(`INSERT OR IGNORE INTO contacts (id, name, designation, department, phone, category, is_emergency, emergency_number, status) VALUES (?,?,?,?,?,?,?,?,'published')`,
        [id, name, designation, department, phone, category, isEmergency, emergencyNum]);
    }

    // Seed notices
    [
      [uuidv4(), 'विशेष ग्राम सभा - जल जीवन मिशन',
       'जल जीवन मिशन के तहत ढाकचा में नई पाइपलाइन परियोजना पर विशेष ग्राम सभा। सभी वार्डों के नागरिक उपस्थित हों।\n\nतिथि: 25 जून 2026 | समय: सुबह 10:00 बजे | स्थान: ग्राम पंचायत भवन',
       'critical', '2026-06-25'],
      [uuidv4(), 'PM-KISAN 15वीं किस्त - लाभार्थी सूची सत्यापन',
       'PM-KISAN 15वीं किस्त के लिए लाभार्थी सूची जारी। सूची में नाम जाँचने की अंतिम तारीख 30 जून 2026 है।',
       'normal', '2026-06-20'],
      [uuidv4(), 'त्रैमासिक ग्राम सभा - जुलाई 2026',
       'नियमित त्रैमासिक ग्राम सभा। एजेंडा: बजट समीक्षा, विकास कार्यों की प्रगति।\n\nतिथि: 15 जुलाई 2026 | समय: सुबह 11 बजे',
       'info', '2026-07-15'],
    ].forEach(([id, title, content, urgency, date]) => {
      database.run(`INSERT OR IGNORE INTO notices (id, title, content, urgency, notice_date, status, published_at) VALUES (?,?,?,?,?,'published',datetime('now'))`,
        [id, title, content, urgency, date]);
    });

    saveDB();
    console.log('✅ Database seeded with admin users, schemes, contacts, notices');
  }

  return database;
}

function getSchemesSeedData() {
  return [
    { id: 'pm-kisan', name: 'PM-KISAN (प्रधानमंत्री किसान सम्मान निधि)', name_en: 'PM-KISAN Samman Nidhi', category: 'agriculture',
      description: 'छोटे और सीमांत किसानों को सालाना ₹6,000 की आर्थिक सहायता तीन किस्तों में। सीधे बैंक खाते में DBT।',
      benefits: [{amount:'₹6,000/वर्ष',detail:'तीन समान किस्तों में (₹2,000 प्रत्येक)'},{amount:'DBT',detail:'सीधे बैंक खाते में जमा'}],
      eligibility_rules: {farmer:true,land_min_acres:0.01,notes:['किसान परिवार होना अनिवार्य','जमीन के कागज़ होने चाहिए','बैंक खाता आधार से लिंक होना जरूरी','टैक्स भुगतान करने वाले अपात्र']},
      documents: ['आधार कार्ड','बैंक पासबुक (आधार लिंक)','जमीन के कागज़ (खाता-खतियान)','मोबाइल नंबर'],
      application_process: [{step:1,title:'CSC केंद्र जाएं',detail:'नजदीकी जन सेवा केंद्र पर जाएं'},{step:2,title:'दस्तावेज़ दें',detail:'आधार, जमीन के कागज़, बैंक पासबुक दें'},{step:3,title:'फॉर्म भरें',detail:'ऑपरेटर PM-KISAN पोर्टल पर पंजीकरण करेगा'},{step:4,title:'सत्यापन',detail:'पटवारी/BDO सत्यापन (7-15 दिन)'},{step:5,title:'पहली किस्त',detail:'30-45 दिनों में बैंक में आएगी'}],
      official_url:'https://pmkisan.gov.in', official_helpline:'155261 / 1800115526', department:'कृषि और किसान कल्याण मंत्रालय',
      faqs:[{q:'क्या किराएदार किसान पात्र हैं?',a:'नहीं, जमीन मालिक होना जरूरी है।'},{q:'किस्त कब आएगी?',a:'अप्रैल-जुलाई, अगस्त-नवंबर, दिसंबर-मार्च में तीन किस्तें।'},{q:'किस्त नहीं आई?',a:'pmkisan.gov.in पर Beneficiary Status चेक करें या 155261 कॉल करें।'}]},
    { id: 'pmfby', name: 'PM फसल बीमा योजना (PMFBY)', name_en: 'PM Fasal Bima Yojana', category: 'agriculture',
      description: 'फसल नुकसान पर किसानों को बीमा सुरक्षा। बाढ़, सूखा, कीट से नुकसान पर मुआवजा।',
      benefits: [{amount:'फसल नुकसान मुआवजा',detail:'प्राकृतिक आपदा पर'},{amount:'कम प्रीमियम',detail:'खरीफ 2%, रबी 1.5%'}],
      eligibility_rules: {farmer:true,notes:['किसान होना जरूरी','बुवाई से पहले आवेदन','KCC धारक किसानों के लिए अनिवार्य']},
      documents: ['आधार कार्ड','बैंक पासबुक','जमीन के कागज़','बुवाई प्रमाण पत्र'],
      application_process: [{step:1,title:'बुवाई से पहले',detail:'फसल बुवाई से 10 दिन पहले आवेदन करें'},{step:2,title:'CSC या बैंक',detail:'जन सेवा केंद्र या KCC बैंक शाखा से फॉर्म'},{step:3,title:'प्रीमियम',detail:'कम प्रीमियम बैंक खाते से कटेगा'},{step:4,title:'नुकसान पर दावा',detail:'72 घंटे में 14447 पर सूचित करें'},{step:5,title:'मुआवजा',detail:'सर्वेक्षण के बाद DBT से'}],
      official_url:'https://pmfby.gov.in', official_helpline:'14447', department:'कृषि और किसान कल्याण मंत्रालय', faqs:[]},
    { id: 'pm-kusum', name: 'PM-KUSUM (सोलर पंप योजना)', name_en: 'PM Kusum Solar Pump', category: 'agriculture',
      description: 'किसानों को सिंचाई के लिए 90% सब्सिडी पर सोलर पंप।',
      benefits: [{amount:'90% सब्सिडी',detail:'केंद्र 30% + राज्य 30% + अनुदान 30%'},{amount:'बिजली बचत',detail:'डीजल खर्च शून्य'}],
      eligibility_rules: {farmer:true,notes:['सिंचाई योग्य जमीन होनी चाहिए','किसान होना जरूरी']},
      documents: ['आधार कार्ड','जमीन के कागज़','बैंक पासबुक','पासपोर्ट फोटो'],
      application_process: [{step:1,title:'पोर्टल पर आवेदन',detail:'pmkusum.mnre.gov.in पर या CSC से'},{step:2,title:'सर्वेक्षण',detail:'अधिकारी जमीन का निरीक्षण'},{step:3,title:'इंस्टालेशन',detail:'60-90 दिनों में सोलर पंप लगेगा'}],
      official_url:'https://pmkusum.mnre.gov.in', official_helpline:'1800-180-3333', department:'नवीन और नवीकरणीय ऊर्जा मंत्रालय', faqs:[]},
    { id: 'pmay-g', name: 'PMAY-G (प्रधानमंत्री आवास योजना-ग्रामीण)', name_en: 'PMAY Gramin', category: 'housing',
      description: 'BPL परिवारों को पक्का मकान बनाने के लिए ₹1.20-1.30 लाख की आर्थिक सहायता।',
      benefits: [{amount:'₹1.20 लाख',detail:'मैदानी क्षेत्र'},{amount:'₹1.30 लाख',detail:'पहाड़ी/पूर्वोत्तर'},{amount:'90 मनरेगा दिन',detail:'MGNREGA मजदूरी अतिरिक्त'}],
      eligibility_rules: {is_bpl:true,housing_type:['kuccha','homeless'],notes:['SECC 2011 सूची में नाम','कच्चा घर या बेघर','पहले से पक्का घर नहीं']},
      documents: ['आधार कार्ड','BPL राशन कार्ड','बैंक पासबुक','जमीन का प्रमाण','जॉब कार्ड'],
      application_process: [{step:1,title:'AWL सूची जाँचें',detail:'Awaas+ App या पंचायत से SECC में नाम देखें'},{step:2,title:'पंचायत आवेदन',detail:'ग्राम पंचायत में फॉर्म भरें'},{step:3,title:'सर्वेक्षण',detail:'पंचायत अधिकारी घर का सर्वेक्षण'},{step:4,title:'स्वीकृति',detail:'BDO कार्यालय से मंजूरी'},{step:5,title:'किस्तें',detail:'नींव पर ₹40,000, छत पर ₹40,000, पूरा होने पर ₹40,000'}],
      official_url:'https://pmayg.nic.in', official_helpline:'1800-11-6446', department:'ग्रामीण विकास मंत्रालय',
      faqs:[{q:'AWL सूची में नाम कैसे?',a:'SECC 2011 जनगणना पर आधारित। BDO या पंचायत से संपर्क करें।'},{q:'पैसा कब?',a:'नींव → छत → पूरा होने पर तीन किस्तों में।'}]},
    { id: 'ayushman', name: 'आयुष्मान भारत PM-JAY', name_en: 'Ayushman Bharat PMJAY', category: 'health',
      description: 'गरीब परिवारों को सालाना ₹5 लाख तक का निःशुल्क स्वास्थ्य बीमा। 1,500+ अस्पताल।',
      benefits: [{amount:'₹5 लाख/वर्ष',detail:'प्रति परिवार'},{amount:'1,500+ अस्पताल',detail:'झारखंड में'},{amount:'1,949+ बीमारियाँ',detail:'कैंसर, हृदय, किडनी सहित'}],
      eligibility_rules: {is_bpl:true,notes:['SECC 2011 सूची में परिवार','अत्यंत गरीब परिवार','SC/ST परिवार','भूमिहीन मजदूर परिवार']},
      documents: ['आधार कार्ड','राशन कार्ड','परिवार के सदस्यों का आधार','मोबाइल नंबर'],
      application_process: [{step:1,title:'पात्रता जाँचें',detail:'14555 पर कॉल करें या mera.pmjay.gov.in'},{step:2,title:'गोल्डन कार्ड',detail:'CSC केंद्र या सरकारी अस्पताल से बनवाएं'},{step:3,title:'इलाज',detail:'पैनलबद्ध अस्पताल में गोल्डन कार्ड दिखाएं'},{step:4,title:'निःशुल्क उपचार',detail:'अस्पताल सरकार से सीधे भुगतान लेगा'}],
      official_url:'https://pmjay.gov.in', official_helpline:'14555', department:'स्वास्थ्य और परिवार कल्याण मंत्रालय',
      faqs:[{q:'क्या पुरानी बीमारी कवर होती है?',a:'हाँ, पहले से मौजूद बीमारियाँ भी कवर होती हैं।'}]},
    { id: 'mgnrega', name: 'MGNREGA (महात्मा गांधी रोजगार गारंटी)', name_en: 'MGNREGA', category: 'employment',
      description: '100 दिन के रोजगार की कानूनी गारंटी। ₹237/दिन (झारखंड 2024-25)।',
      benefits: [{amount:'100 दिन/वर्ष',detail:'प्रति परिवार रोजगार की गारंटी'},{amount:'₹237/दिन',detail:'झारखंड मजदूरी दर 2024-25'},{amount:'जॉब कार्ड',detail:'पहचान और रोजगार अधिकार'}],
      eligibility_rules: {notes:['18 वर्ष से अधिक आयु','ग्रामीण क्षेत्र में निवास','जॉब कार्ड होना जरूरी']},
      documents: ['आधार कार्ड','मोबाइल नंबर','बैंक/पोस्ट ऑफिस खाता','पासपोर्ट फोटो'],
      application_process: [{step:1,title:'जॉब कार्ड आवेदन',detail:'ग्राम पंचायत में जॉब कार्ड फॉर्म भरें'},{step:2,title:'जॉब कार्ड',detail:'15 दिनों में मिलेगा'},{step:3,title:'काम की माँग',detail:'ग्राम रोजगार सेवक से लिखित में माँगें'},{step:4,title:'15 दिन में काम',detail:'सरकार की जिम्मेदारी'},{step:5,title:'मजदूरी',detail:'काम के 15 दिन बाद बैंक में'}],
      official_url:'https://nrega.nic.in', official_helpline:'1800-11-6090', department:'ग्रामीण विकास मंत्रालय',
      faqs:[{q:'क्या महिलाएं पात्र हैं?',a:'हाँ, 33% महिला भागीदारी अनिवार्य है।'},{q:'काम न मिले?',a:'बेरोजगारी भत्ता माँगें - 15 दिन बाद मजदूरी का 1/4 मिलना चाहिए।'}]},
    { id: 'old-age-pension', name: 'वृद्धावस्था पेंशन (IGNOAPS)', name_en: 'Old Age Pension', category: 'pension',
      description: '60+ वर्ष के BPL नागरिकों को ₹600-800/माह पेंशन।',
      benefits: [{amount:'₹600-₹800/माह',detail:'60-79 वर्ष: ₹600 | 80+: ₹800'}],
      eligibility_rules: {is_bpl:true,age_min:60,is_senior:true,notes:['60 वर्ष या अधिक','BPL परिवार']},
      documents: ['आधार कार्ड','आयु प्रमाण','BPL राशन कार्ड','बैंक पासबुक','पासपोर्ट फोटो'],
      application_process: [{step:1,title:'पंचायत आवेदन',detail:'पंचायत कार्यालय से IGNOAPS फॉर्म लें'},{step:2,title:'BDO अनुमोदन',detail:'BDO कार्यालय से स्वीकृति'},{step:3,title:'पेंशन शुरू',detail:'मंजूरी के बाद हर माह DBT'}],
      official_url:'https://nsap.nic.in', official_helpline:'1800-11-1555', department:'ग्रामीण विकास मंत्रालय', faqs:[]},
    { id: 'widow-pension', name: 'विधवा पेंशन (IGNWPS)', name_en: 'Widow Pension', category: 'pension',
      description: '40-79 वर्ष की BPL विधवा महिलाओं को ₹600/माह पेंशन।',
      benefits: [{amount:'₹600/माह',detail:'केंद्र सरकार की पेंशन'}],
      eligibility_rules: {gender:'female',is_widow:true,is_bpl:true,age_min:40,age_max:79,notes:['40-79 वर्ष की विधवा','BPL परिवार','पुनर्विवाह नहीं']},
      documents: ['आधार कार्ड','पति का मृत्यु प्रमाण पत्र','BPL राशन कार्ड','बैंक पासबुक'],
      application_process: [{step:1,title:'पंचायत आवेदन',detail:'IGNWPS फॉर्म भरें'},{step:2,title:'सत्यापन',detail:'BDO द्वारा'},{step:3,title:'पेंशन शुरू',detail:'स्वीकृति के बाद'}],
      official_url:'https://nsap.nic.in', official_helpline:'1800-11-1555', department:'ग्रामीण विकास मंत्रालय', faqs:[]},
    { id: 'ujjwala', name: 'PM उज्जवला योजना (LPG)', name_en: 'PM Ujjwala Yojana', category: 'women',
      description: 'BPL परिवारों की महिलाओं को निःशुल्क LPG गैस कनेक्शन।',
      benefits: [{amount:'निःशुल्क LPG कनेक्शन',detail:'गैस चूल्हा, रेगुलेटर, पहला सिलेंडर'},{amount:'EMI सुविधा',detail:'पहले 3 रिफिल पर ब्याज मुक्त'}],
      eligibility_rules: {gender:'female',is_bpl:true,notes:['महिला आवेदक','BPL परिवार','घर में LPG नहीं होना चाहिए','18+ आयु']},
      documents: ['आधार कार्ड (महिला)','BPL राशन कार्ड','बैंक पासबुक','पासपोर्ट फोटो'],
      application_process: [{step:1,title:'गैस एजेंसी जाएं',detail:'या CSC केंद्र पर आवेदन'},{step:2,title:'फॉर्म KYC-5',detail:'महिला के नाम पर'},{step:3,title:'KYC सत्यापन',detail:'दस्तावेज़ जमा'},{step:4,title:'कनेक्शन',detail:'7-15 दिनों में'}],
      official_url:'https://pmuy.gov.in', official_helpline:'1906', department:'पेट्रोलियम मंत्रालय', faqs:[]},
    { id: 'matru-vandana', name: 'PM मातृ वंदना योजना (PMMVY)', name_en: 'PM Matru Vandana Yojana', category: 'women',
      description: 'गर्भवती महिलाओं को ₹5,000 की सहायता तीन किस्तों में।',
      benefits: [{amount:'₹5,000 कुल',detail:'₹1,000+₹2,000+₹2,000 तीन किस्तों में'}],
      eligibility_rules: {gender:'female',is_pregnant:true,notes:['पहले जीवित बच्चे के लिए','गर्भधारण के 150 दिन के अंदर आवेदन','19+ आयु']},
      documents: ['आधार कार्ड','MCP कार्ड','बैंक पासबुक','मोबाइल नंबर'],
      application_process: [{step:1,title:'आशा से संपर्क',detail:'गर्भावस्था की जानकारी आशा को दें'},{step:2,title:'आंगनवाड़ी फॉर्म',detail:'फॉर्म 1A भरें'},{step:3,title:'पहली किस्त',detail:'पंजीकरण पर ₹1,000'},{step:4,title:'बाकी किस्तें',detail:'ANC जाँच और जन्म पर'}],
      official_url:'https://wcd.nic.in', official_helpline:'181', department:'महिला और बाल विकास मंत्रालय', faqs:[]},
    { id: 'ekalyan-jh', name: 'E-Kalyan छात्रवृत्ति (झारखंड)', name_en: 'E-Kalyan Scholarship', category: 'education', is_jharkhand_specific: true,
      description: 'झारखंड के SC/ST/OBC छात्रों को प्री-मैट्रिक और पोस्ट-मैट्रिक छात्रवृत्ति।',
      benefits: [{amount:'₹150-₹700/माह',detail:'प्री-मैट्रिक (कक्षा 6-10)'},{amount:'₹2,000-₹6,000/वर्ष',detail:'पोस्ट-मैट्रिक'},{amount:'हॉस्टल भत्ता',detail:'छात्रावास में रहने पर अतिरिक्त'}],
      eligibility_rules: {student_status:['school','college'],caste_category:['SC','ST','OBC'],state:'Jharkhand',notes:['SC/ST/OBC छात्र','झारखंड का निवासी','मान्यता प्राप्त स्कूल/कॉलेज']},
      documents: ['आधार कार्ड','जाति प्रमाण पत्र','आय प्रमाण पत्र','स्कूल/कॉलेज प्रमाण पत्र','बैंक पासबुक'],
      application_process: [{step:1,title:'E-Kalyan पोर्टल',detail:'ekalyan.jharkhand.gov.in पर रजिस्ट्रेशन'},{step:2,title:'दस्तावेज़ अपलोड',detail:'सभी जरूरी दस्तावेज़ ऑनलाइन'},{step:3,title:'स्कूल अनुमोदन',detail:'संस्था द्वारा ऑनलाइन सत्यापन'},{step:4,title:'DBT',detail:'बैंक खाते में'}],
      official_url:'https://ekalyan.cgg.gov.in', official_helpline:'040-23120591', department:'कल्याण विभाग, झारखंड', faqs:[]},
    { id: 'savitribai-kishori', name: 'सावित्रीबाई फुले किशोरी समृद्धि योजना', name_en: 'Savitribai Phule Kishori Samridhi Yojana', category: 'education', is_jharkhand_specific: true,
      description: 'झारखंड की बालिकाओं को कक्षा 8 से 12 तक ₹40,000 और 18+ पर ₹20,000 एकमुश्त।',
      benefits: [{amount:'₹2,500',detail:'कक्षा 8 में'},{amount:'₹2,500',detail:'कक्षा 9 में'},{amount:'₹5,000',detail:'कक्षा 10 में'},{amount:'₹7,500',detail:'कक्षा 11 में'},{amount:'₹7,500',detail:'कक्षा 12 में'},{amount:'₹20,000',detail:'18-19 वर्ष में एकमुश्त'}],
      eligibility_rules: {gender:'female',student_status:['school'],state:'Jharkhand',notes:['झारखंड की बालिका','कक्षा 8 से 12','सरकारी/अनुदानित स्कूल','SECC 2011 में परिवार']},
      documents: ['आधार कार्ड','स्कूल प्रवेश प्रमाण','बैंक पासबुक','राशन कार्ड','पासपोर्ट फोटो'],
      application_process: [{step:1,title:'स्कूल से आवेदन',detail:'प्रधानाध्यापक के माध्यम से'},{step:2,title:'आंगनवाड़ी पंजीकरण',detail:'आंगनवाड़ी में पंजीकरण जरूरी'},{step:3,title:'DBT',detail:'बैंक खाते में'}],
      official_url:'https://jharkhand.gov.in', official_helpline:'0651-2230488', department:'महिला, बाल विकास विभाग, झारखंड', faqs:[]},
    { id: 'jal-jeevan', name: 'जल जीवन मिशन (हर घर जल)', name_en: 'Jal Jeevan Mission', category: 'water',
      description: 'हर घर में पाइप से शुद्ध पेयजल। 55 लीटर प्रति व्यक्ति प्रतिदिन।',
      benefits: [{amount:'घर तक पाइप कनेक्शन',detail:'निःशुल्क पेयजल कनेक्शन'},{amount:'55 लीटर/व्यक्ति/दिन',detail:'न्यूनतम जल आपूर्ति गारंटी'}],
      eligibility_rules: {notes:['ग्रामीण घरों के लिए','पहले से पाइप कनेक्शन नहीं होना चाहिए']},
      documents: ['आधार कार्ड','राशन कार्ड','घर का पता प्रमाण'],
      application_process: [{step:1,title:'पंचायत में आवेदन',detail:'पानी समिति से संपर्क करें'},{step:2,title:'सर्वेक्षण',detail:'जल विभाग निरीक्षण करेगा'},{step:3,title:'कनेक्शन',detail:'30-60 दिनों में पाइप लाइन'}],
      official_url:'https://jaljeevanmission.gov.in', official_helpline:'1800-11-4444', department:'जल शक्ति मंत्रालय', faqs:[]},
    { id: 'birsa-harit-gram', name: 'बिरसा हरित ग्राम योजना (झारखंड)', name_en: 'Birsa Harit Gram Yojana', category: 'agriculture', is_jharkhand_specific: true,
      description: 'झारखंड में ग्रामीण परिवारों को फलदार वृक्ष + MGNREGA रोजगार।',
      benefits: [{amount:'MGNREGA रोजगार',detail:'100 दिन + देखरेख'},{amount:'निःशुल्क पौधे',detail:'आम, लीची, जामुन, अमरूद'}],
      eligibility_rules: {state:'Jharkhand',is_jharkhand_specific:true,notes:['झारखंड के ग्रामीण परिवार','MGNREGA जॉब कार्ड धारक','जमीन उपलब्ध होनी चाहिए']},
      documents: ['जॉब कार्ड','आधार कार्ड','जमीन का प्रमाण'],
      application_process: [{step:1,title:'ग्राम पंचायत से',detail:'ग्राम रोजगार सेवक से BHGY आवेदन'},{step:2,title:'भूमि चयन',detail:'उपयुक्त जमीन का सर्वेक्षण'},{step:3,title:'पौधे और रोजगार',detail:'पौधे + MGNREGA मजदूरी दोनों'}],
      official_url:'https://jharkhand.gov.in', official_helpline:'0651-2281088', department:'वन विभाग, झारखंड', faqs:[]}
  ];
}

module.exports = { initializeDB, getDB, run, all, get, saveDB };
