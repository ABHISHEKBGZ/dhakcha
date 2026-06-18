const prisma = require('../lib/prismaClient');

async function getNotices(req, res) {
  try {
    const isAll = req.query.all === '1';
    const where = isAll ? {} : { status: 'published' };

    const notices = await prisma.notice.findMany({
      where,
      orderBy: { created_at: 'desc' }
    });

    return res.json(notices);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function createNotice(req, res) {
  try {
    const { title, content, urgency, notice_date, expiry_date } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'शीर्षक और सामग्री अनिवार्य हैं' });
    }

    const newNotice = await prisma.notice.create({
      data: {
        title,
        content,
        urgency: urgency || 'normal',
        notice_date: notice_date || null,
        expiry_date: expiry_date || null,
        status: 'draft',
        created_by: req.user.id
      }
    });

    return res.json({ success: true, id: newNotice.id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function publishNotice(req, res) {
  try {
    const { publish } = req.body;
    const status = publish ? 'published' : 'draft';

    const data = { status };
    if (publish) {
      data.published_at = new Date();
    }

    await prisma.notice.update({
      where: { id: req.params.id },
      data
    });

    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function deleteNotice(req, res) {
  try {
    await prisma.notice.update({
      where: { id: req.params.id },
      data: { status: 'archived' }
    });

    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getNotices,
  createNotice,
  publishNotice,
  deleteNotice
};
