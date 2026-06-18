const prisma = require('../lib/prismaClient');

function statusHindi(s) {
  const m = {
    draft: 'मसौदा',
    submitted: 'जमा हुआ',
    under_verification: 'सत्यापन जारी',
    approved: 'स्वीकृत',
    rejected: 'अस्वीकृत',
    benefit_released: 'लाभ जारी',
    closed: 'बंद'
  };
  return m[s] || s;
}

async function getApplications(req, res) {
  try {
    const { status } = req.query;
    const where = status ? { status } : {};

    const appsRaw = await prisma.schemeApplication.findMany({
      where,
      orderBy: { submitted_at: 'desc' }
    });

    const apps = [];
    for (const a of appsRaw) {
      const scheme = await prisma.scheme.findUnique({ where: { id: a.scheme_id } });
      apps.push({
        ...a,
        scheme_name: scheme ? scheme.name : 'योजना',
        status_hindi: statusHindi(a.status)
      });
    }

    return res.json(apps);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getAuditLog(req, res) {
  try {
    const logs = await prisma.auditLog.findMany({
      orderBy: { created_at: 'desc' },
      take: 200
    });

    const formattedLogs = [];
    for (const log of logs) {
      const user = log.user_id ? await prisma.user.findUnique({ where: { id: log.user_id } }) : null;
      formattedLogs.push({
        ...log,
        user_name: user ? user.name : 'Unknown'
      });
    }

    return res.json(formattedLogs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getApplications,
  getAuditLog
};
