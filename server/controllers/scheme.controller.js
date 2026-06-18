const prisma = require('../lib/prismaClient');
const { logAuditAction } = require('../middleware/auditLogger');
const { v4: uuidv4 } = require('uuid');

// ─── GET ALL SCHEMES ───
async function getSchemes(req, res) {
  try {
    const { category, jharkhand_only, search, status } = req.query;
    const reqStatus = status || 'published';

    const whereClause = {
      status: reqStatus
    };

    if (category && category !== 'all') {
      whereClause.category = category;
    }

    if (jharkhand_only === '1') {
      whereClause.is_jharkhand_specific = true;
    }

    if (search) {
      whereClause.OR = [
        { name: { contains: search } },
        { description: { contains: search } }
      ];
    }

    const schemes = await prisma.scheme.findMany({
      where: whereClause,
      orderBy: { name: 'asc' }
    });

    // Parse JSON strings back into arrays/objects
    const formattedSchemes = schemes.map(s => ({
      ...s,
      benefits: JSON.parse(s.benefits || '[]'),
      eligibility_rules: JSON.parse(s.eligibility_rules || '{}'),
      documents: JSON.parse(s.documents || '[]'),
      application_process: JSON.parse(s.application_process || '[]'),
      faqs: JSON.parse(s.faqs || '[]')
    }));

    return res.json(formattedSchemes);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── GET SCHEME BY ID ───
async function getSchemeById(req, res) {
  try {
    const s = await prisma.scheme.findUnique({
      where: { id: req.params.id }
    });

    if (!s) {
      return res.status(404).json({ error: 'योजना नहीं मिली (Scheme not found)' });
    }

    return res.json({
      ...s,
      benefits: JSON.parse(s.benefits || '[]'),
      eligibility_rules: JSON.parse(s.eligibility_rules || '{}'),
      documents: JSON.parse(s.documents || '[]'),
      application_process: JSON.parse(s.application_process || '[]'),
      faqs: JSON.parse(s.faqs || '[]')
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── CREATE SCHEME (ADMIN ONLY) ───
async function createScheme(req, res) {
  try {
    const {
      name,
      name_en,
      category,
      description,
      benefits,
      eligibility_rules,
      documents,
      application_process,
      official_url,
      official_helpline,
      department,
      is_jharkhand_specific,
      faqs
    } = req.body;

    if (!name || !category || !description) {
      return res.status(400).json({ error: 'नाम, श्रेणी और विवरण अनिवार्य हैं' });
    }

    const id = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now().toString().slice(-4);

    await prisma.scheme.create({
      data: {
        id,
        name,
        name_en: name_en || null,
        category,
        description,
        benefits: JSON.stringify(benefits || []),
        eligibility_rules: JSON.stringify(eligibility_rules || {}),
        documents: JSON.stringify(documents || []),
        application_process: JSON.stringify(application_process || []),
        official_url: official_url || null,
        official_helpline: official_helpline || null,
        department: department || null,
        is_jharkhand_specific: !!is_jharkhand_specific,
        status: 'draft',
        faqs: JSON.stringify(faqs || []),
        created_by: req.user.id
      }
    });

    await logAuditAction(req.user.id, 'SCHEME_CREATE', 'scheme', id, `Created scheme: ${name}`, req.ip);

    return res.json({ success: true, id, message: 'योजना Draft में सहेजी गई' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── UPDATE SCHEME (ADMIN ONLY) ───
async function updateScheme(req, res) {
  try {
    const {
      name,
      name_en,
      category,
      description,
      benefits,
      eligibility_rules,
      documents,
      application_process,
      official_url,
      official_helpline,
      department,
      is_jharkhand_specific,
      faqs
    } = req.body;

    await prisma.scheme.update({
      where: { id: req.params.id },
      data: {
        name,
        name_en: name_en || null,
        category,
        description,
        benefits: JSON.stringify(benefits || []),
        eligibility_rules: JSON.stringify(eligibility_rules || {}),
        documents: JSON.stringify(documents || []),
        application_process: JSON.stringify(application_process || []),
        official_url: official_url || null,
        official_helpline: official_helpline || null,
        department: department || null,
        is_jharkhand_specific: !!is_jharkhand_specific,
        faqs: JSON.stringify(faqs || [])
      }
    });

    await logAuditAction(req.user.id, 'SCHEME_UPDATE', 'scheme', req.params.id, `Updated scheme: ${name}`, req.ip);

    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── UPDATE STATUS (ADMIN ONLY) ───
async function updateSchemeStatus(req, res) {
  try {
    const { status } = req.body;
    const validStatuses = ['draft', 'review', 'approved', 'published', 'archived'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'अमान्य स्थिति (Invalid status)' });
    }

    const data = { status };
    if (status === 'published') {
      data.published_at = new Date();
    }

    await prisma.scheme.update({
      where: { id: req.params.id },
      data
    });

    await logAuditAction(req.user.id, `SCHEME_${status.toUpperCase()}`, 'scheme', req.params.id, `Status set to: ${status}`, req.ip);

    return res.json({ success: true, message: `योजना की स्थिति "${status}" हो गई` });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── ELIGIBILITY ENGINE ───
async function checkEligibility(req, res) {
  try {
    const profile = req.body;
    const schemes = await prisma.scheme.findMany({
      where: { status: 'published' }
    });

    const results = schemes.map(s => {
      const rules = JSON.parse(s.eligibility_rules || '{}');
      let score = 0;
      let maxScore = 0;
      const reasons = [];
      const missing = [];

      // Farmer check
      if (rules.farmer !== undefined) {
        maxScore += 20;
        if (profile.is_farmer && rules.farmer) {
          score += 20;
          reasons.push('✅ किसान हैं');
        } else if (!profile.is_farmer && rules.farmer) {
          missing.push('किसान होना जरूरी');
        }
      }

      // BPL check
      if (rules.is_bpl !== undefined) {
        maxScore += 25;
        if (profile.is_bpl && rules.is_bpl) {
          score += 25;
          reasons.push('✅ BPL परिवार');
        } else if (!profile.is_bpl && rules.is_bpl) {
          missing.push('BPL परिवार होना जरूरी');
        }
      }

      // Gender check
      if (rules.gender) {
        maxScore += 20;
        if (profile.gender === rules.gender) {
          score += 20;
          reasons.push(`✅ लिंग मेल खाता है`);
        } else {
          missing.push(`${rules.gender === 'female' ? 'महिला' : 'पुरुष'} आवेदक जरूरी`);
        }
      }

      // Widow check
      if (rules.is_widow !== undefined) {
        maxScore += 15;
        if (profile.is_widow && rules.is_widow) {
          score += 15;
          reasons.push('✅ विधवा हैं');
        } else if (rules.is_widow && !profile.is_widow) {
          missing.push('विधवा होना जरूरी');
        }
      }

      // Senior check
      if (rules.is_senior !== undefined) {
        maxScore += 15;
        if (profile.is_senior && rules.is_senior) {
          score += 15;
          reasons.push('✅ 60+ वर्ष');
        } else if (rules.is_senior && !profile.is_senior) {
          missing.push('60+ वर्ष आयु जरूरी');
        }
      }

      // Pregnant check
      if (rules.is_pregnant !== undefined) {
        maxScore += 20;
        if (profile.is_pregnant && rules.is_pregnant) {
          score += 20;
          reasons.push('✅ गर्भवती हैं');
        } else if (rules.is_pregnant && !profile.is_pregnant) {
          missing.push('गर्भवती होना जरूरी');
        }
      }

      // Student check
      if (rules.student_status && rules.student_status.length > 0) {
        maxScore += 15;
        if (rules.student_status.includes(profile.student_status)) {
          score += 15;
          reasons.push('✅ छात्र हैं');
        } else {
          missing.push('छात्र होना जरूरी');
        }
      }

      // Caste check
      if (rules.caste_category && rules.caste_category.length > 0) {
        maxScore += 15;
        if (rules.caste_category.includes(profile.caste_category)) {
          score += 15;
          reasons.push(`✅ ${profile.caste_category} वर्ग`);
        } else {
          missing.push(`SC/ST/OBC वर्ग जरूरी`);
        }
      }

      // Housing type
      if (rules.housing_type && rules.housing_type.length > 0) {
        maxScore += 15;
        if (rules.housing_type.includes(profile.housing_type)) {
          score += 15;
          reasons.push('✅ कच्चा/बेघर');
        } else {
          missing.push('कच्चा मकान या बेघर होना जरूरी');
        }
      }

      // State check
      if (rules.state === 'Jharkhand') {
        maxScore += 10;
        if (profile.state === 'Jharkhand' || !profile.state) {
          score += 10;
          reasons.push('✅ झारखंड निवासी');
        } else {
          missing.push('झारखंड का निवासी होना जरूरी');
        }
      }

      // Age check
      if (rules.age_min && profile.age) {
        maxScore += 10;
        if (profile.age >= rules.age_min) {
          score += 10;
        } else {
          missing.push(`${rules.age_min}+ वर्ष आयु जरूरी`);
        }
      }

      if (maxScore === 0) {
        maxScore = 10;
        score = 8;
        reasons.push('✅ सार्वभौमिक योजना');
      }

      const percentage = Math.round((score / maxScore) * 100);
      let eligibility_label, eligibility_color;
      if (percentage >= 85) {
        eligibility_label = 'अत्यधिक पात्र';
        eligibility_color = '#2D6A4F';
      } else if (percentage >= 60) {
        eligibility_label = 'संभवतः पात्र';
        eligibility_color = '#F57F17';
      } else if (percentage >= 35) {
        eligibility_label = 'और जाँचें';
        eligibility_color = '#1565C0';
      } else {
        eligibility_label = 'अपात्र';
        eligibility_color = '#D32F2F';
      }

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

    // Track check session
    const sessionId = uuidv4();
    await prisma.eligibilitySession.create({
      data: {
        id: sessionId,
        user_id: profile.user_id || null,
        profile_snapshot: JSON.stringify(profile),
        results: JSON.stringify(results.slice(0, 10))
      }
    });

    return res.json({ results, profile_received: profile });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── APPLY FOR SCHEME ───
async function applyScheme(req, res) {
  try {
    const { scheme_id, citizen_name, citizen_mobile, documents_submitted, user_id } = req.body;
    if (!scheme_id || !citizen_mobile) {
      return res.status(400).json({ error: 'योजना और मोबाइल नंबर जरूरी है' });
    }

    const scheme = await prisma.scheme.findUnique({
      where: { id: scheme_id }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'योजना नहीं मिली' });
    }

    const appNo = `DKC-${scheme_id.toUpperCase().slice(0, 3)}-${Date.now().toString().slice(-6)}`;

    const newApp = await prisma.schemeApplication.create({
      data: {
        user_id: user_id || null,
        scheme_id,
        application_number: appNo,
        citizen_name: citizen_name || 'नागरिक',
        citizen_mobile,
        status: 'submitted',
        documents_submitted: JSON.stringify(documents_submitted || [])
      }
    });

    return res.json({
      success: true,
      application_number: appNo,
      message: `आवेदन दर्ज हुआ। आपका आवेदन नंबर है: ${appNo}`
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── GET APPLICATION BY NO ───
async function getApplicationStatus(req, res) {
  try {
    const app = await prisma.schemeApplication.findUnique({
      where: { application_number: req.params.app_number }
    });

    if (!app) {
      return res.status(404).json({ error: 'आवेदन नंबर नहीं मिला। कृपया सही नंबर दर्ज करें।' });
    }

    const scheme = await prisma.scheme.findUnique({
      where: { id: app.scheme_id }
    });

    const statusMap = {
      draft: 'मसौदा',
      submitted: 'जमा हुआ',
      under_verification: 'सत्यापन जारी',
      approved: 'स्वीकृत',
      rejected: 'अस्वीकृत',
      benefit_released: 'लाभ जारी',
      closed: 'बंद'
    };

    const iconMap = {
      draft: '📝',
      submitted: '📤',
      under_verification: '🔍',
      approved: '✅',
      rejected: '❌',
      benefit_released: '💰',
      closed: '🔒'
    };

    return res.json({
      ...app,
      scheme_name: scheme ? scheme.name : 'योजना',
      official_url: scheme ? scheme.official_url : null,
      official_helpline: scheme ? scheme.official_helpline : null,
      documents_submitted: JSON.parse(app.documents_submitted || '[]'),
      status_hindi: statusMap[app.status] || app.status,
      status_icon: iconMap[app.status] || '📋'
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── GET APPLICATIONS BY MOBILE ───
async function getApplicationsByMobile(req, res) {
  try {
    const apps = await prisma.schemeApplication.findMany({
      where: { citizen_mobile: req.params.mobile },
      orderBy: { submitted_at: 'desc' }
    });

    const statusMap = {
      draft: 'मसौदा',
      submitted: 'जमा हुआ',
      under_verification: 'सत्यापन जारी',
      approved: 'स्वीकृत',
      rejected: 'अस्वीकृत',
      benefit_released: 'लाभ जारी',
      closed: 'बंद'
    };

    const iconMap = {
      draft: '📝',
      submitted: '📤',
      under_verification: '🔍',
      approved: '✅',
      rejected: '❌',
      benefit_released: '💰',
      closed: '🔒'
    };

    const formattedApps = [];
    for (const a of apps) {
      const scheme = await prisma.scheme.findUnique({
        where: { id: a.scheme_id }
      });
      formattedApps.push({
        ...a,
        scheme_name: scheme ? scheme.name : 'योजना',
        status_hindi: statusMap[a.status] || a.status,
        status_icon: iconMap[a.status] || '📋'
      });
    }

    return res.json(formattedApps);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// ─── UPDATE APPLICATION STATUS (ADMIN ONLY) ───
async function updateApplicationStatus(req, res) {
  try {
    const { status, notes, rejection_reason, benefit_amount } = req.body;

    const data = {
      status,
      notes: notes || null,
      rejection_reason: rejection_reason || null
    };

    if (status === 'benefit_released') {
      data.benefit_released_at = new Date();
      data.benefit_amount = benefit_amount || "";
    }

    const updatedApp = await prisma.schemeApplication.update({
      where: { id: req.params.id },
      data
    });

    await logAuditAction(req.user.id, `APPLICATION_${status.toUpperCase()}`, 'application', req.params.id, notes || '', req.ip);

    return res.json({ success: true, application: updatedApp });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getSchemes,
  getSchemeById,
  createScheme,
  updateScheme,
  updateSchemeStatus,
  checkEligibility,
  applyScheme,
  getApplicationStatus,
  getApplicationsByMobile,
  updateApplicationStatus
};
