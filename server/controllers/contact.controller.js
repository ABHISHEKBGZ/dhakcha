const prisma = require('../lib/prismaClient');

async function getContacts(req, res) {
  try {
    const { category } = req.query;
    const where = {
      status: 'published'
    };

    if (category) {
      where.category = category;
    }

    const contacts = await prisma.contact.findMany({
      where,
      orderBy: [
        { is_emergency: 'desc' },
        { name: 'asc' }
      ]
    });

    return res.json(contacts);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function createContact(req, res) {
  try {
    const { name, designation, department, phone, email, address, ward, category, is_emergency, emergency_number } = req.body;
    if (!name || !designation || !department) {
      return res.status(400).json({ error: 'नाम, पद और विभाग अनिवार्य हैं' });
    }

    const newContact = await prisma.contact.create({
      data: {
        name,
        designation,
        department,
        phone: phone || null,
        email: email || null,
        address: address || null,
        ward: ward || null,
        category: category || 'panchayat',
        is_emergency: !!is_emergency,
        emergency_number: emergency_number || null,
        status: 'published'
      }
    });

    return res.json({ success: true, id: newContact.id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function deleteContact(req, res) {
  try {
    await prisma.contact.update({
      where: { id: req.params.id },
      data: { status: 'archived' }
    });

    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function updateContact(req, res) {
  try {
    const { name, designation, department, phone, email, address, ward, category, is_emergency, emergency_number } = req.body;
    if (!name || !designation || !department) {
      return res.status(400).json({ error: 'नाम, पद और विभाग अनिवार्य हैं' });
    }

    const updatedContact = await prisma.contact.update({
      where: { id: req.params.id },
      data: {
        name,
        designation,
        department,
        phone: phone || null,
        email: email || null,
        address: address || null,
        ward: ward || null,
        category: category || 'panchayat',
        is_emergency: !!is_emergency,
        emergency_number: emergency_number || null
      }
    });

    return res.json({ success: true, id: updatedContact.id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact
};
