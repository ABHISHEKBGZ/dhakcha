const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prismaClient');
const { JWT_SECRET } = require('../config/appConfig');
const { logAuditAction } = require('../middleware/auditLogger');

async function login(req, res) {
  try {
    const { mobile, pin } = req.body;
    if (!mobile || !pin) {
      return res.status(400).json({ error: 'मोबाइल नंबर और PIN अनिवार्य हैं' });
    }

    const user = await prisma.user.findUnique({
      where: { mobile }
    });

    if (!user) {
      return res.status(401).json({ error: 'मोबाइल नंबर पंजीकृत नहीं है' });
    }

    const isPinValid = bcrypt.compareSync(pin, user.pin_hash);
    if (!isPinValid) {
      return res.status(401).json({ error: 'सुरक्षा PIN गलत है' });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { last_login: new Date() }
    });

    const token = jwt.sign(
      { id: user.id, mobile: user.mobile, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { pin_hash, ...safeUser } = user;
    await logAuditAction(user.id, 'LOGIN', 'user', user.id, 'User logged in successfully', req.ip);

    return res.json({ token, user: safeUser });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function register(req, res) {
  try {
    const {
      name,
      mobile,
      pin,
      ward,
      gender,
      occupation,
      annual_income,
      is_bpl,
      ration_card_type,
      family_size,
      is_farmer,
      caste_category
    } = req.body;

    if (!name || !mobile || !pin) {
      return res.status(400).json({ error: 'नाम, मोबाइल नंबर और PIN अनिवार्य हैं' });
    }

    if (pin.length < 4) {
      return res.status(400).json({ error: 'PIN कम से कम 4 अंकों का होना चाहिए' });
    }

    const existingUser = await prisma.user.findUnique({
      where: { mobile }
    });

    if (existingUser) {
      return res.status(409).json({ error: 'यह मोबाइल नंबर पहले से पंजीकृत है' });
    }

    const pinHash = bcrypt.hashSync(pin, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        mobile,
        pin_hash: pinHash,
        role: 'citizen',
        ward: ward || null,
        gender: gender || null,
        occupation: occupation || null,
        annual_income: annual_income ? parseInt(annual_income, 10) : 0,
        is_bpl: !!is_bpl,
        ration_card_type: ration_card_type || null,
        family_size: family_size ? parseInt(family_size, 10) : 4,
        is_farmer: !!is_farmer,
        caste_category: caste_category || null,
        verified: true // Mark default verified for simplicity or whitelist matching
      }
    });

    const token = jwt.sign(
      { id: newUser.id, mobile: newUser.mobile, role: newUser.role, name: newUser.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { pin_hash, ...safeUser } = newUser;
    await logAuditAction(newUser.id, 'REGISTER', 'user', newUser.id, 'New user registered', req.ip);

    return res.json({ token, user: safeUser });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getMe(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    if (!user) {
      return res.status(404).json({ error: 'उपयोगकर्ता नहीं मिला (User not found)' });
    }

    const { pin_hash, ...safeUser } = user;
    return res.json(safeUser);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function updateProfile(req, res) {
  try {
    const {
      gender,
      occupation,
      annual_income,
      is_bpl,
      ration_card_type,
      family_size,
      is_farmer,
      is_disabled,
      is_widow,
      is_senior,
      housing_type,
      caste_category,
      dob,
      education,
      is_shg_member,
      is_pregnant,
      student_status,
      land_owned_acres
    } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        gender,
        occupation,
        annual_income: annual_income ? parseInt(annual_income, 10) : 0,
        is_bpl: !!is_bpl,
        ration_card_type,
        family_size: family_size ? parseInt(family_size, 10) : 4,
        is_farmer: !!is_farmer,
        is_disabled: !!is_disabled,
        is_widow: !!is_widow,
        is_senior: !!is_senior,
        housing_type,
        caste_category,
        dob,
        education,
        is_shg_member: !!is_shg_member,
        is_pregnant: !!is_pregnant,
        student_status,
        land_owned_acres: land_owned_acres ? parseFloat(land_owned_acres) : 0.0,
        profile_complete: true
      }
    });

    const { pin_hash, ...safeUser } = updatedUser;
    await logAuditAction(req.user.id, 'PROFILE_UPDATE', 'user', req.user.id, 'User profile updated', req.ip);

    return res.json({ success: true, message: 'प्रोफाइल अपडेट हो गई', user: safeUser });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  login,
  register,
  getMe,
  updateProfile
};
