const prisma = require('../lib/prismaClient');

async function getDashboardStats(req, res) {
  try {
    const total_citizens = await prisma.user.count({ where: { role: 'citizen' } });
    const total_schemes = await prisma.scheme.count({ where: { status: 'published' } });
    const draft_schemes = await prisma.scheme.count({ where: { status: 'draft' } });
    const total_applications = await prisma.schemeApplication.count();
    const pending_applications = await prisma.schemeApplication.count({ where: { status: 'submitted' } });
    const approved_applications = await prisma.schemeApplication.count({ where: { status: 'approved' } });
    const total_complaints = await prisma.complaint.count();
    const open_complaints = await prisma.complaint.count({
      where: {
        NOT: {
          status: { in: ['resolved', 'closed'] }
        }
      }
    });
    const resolved_complaints = await prisma.complaint.count({ where: { status: 'resolved' } });
    const published_notices = await prisma.notice.count({ where: { status: 'published' } });
    const total_contacts = await prisma.contact.count({ where: { status: 'published' } });

    // Recent applications (limit 10)
    const recentAppsRaw = await prisma.schemeApplication.findMany({
      orderBy: { submitted_at: 'desc' },
      take: 10
    });
    const recent_applications = [];
    for (const app of recentAppsRaw) {
      const scheme = await prisma.scheme.findUnique({ where: { id: app.scheme_id } });
      recent_applications.push({
        ...app,
        scheme_name: scheme ? scheme.name : 'योजना'
      });
    }

    // Recent complaints (limit 10)
    const recent_complaints = await prisma.complaint.findMany({
      orderBy: { created_at: 'desc' },
      take: 10
    });

    // Scheme popularity
    const popularity = await prisma.schemeApplication.groupBy({
      by: ['scheme_id'],
      _count: { id: true },
      orderBy: {
        _count: { id: 'desc' }
      },
      take: 8
    });
    const scheme_popularity = [];
    for (const item of popularity) {
      const s = await prisma.scheme.findUnique({ where: { id: item.scheme_id } });
      scheme_popularity.push({
        name: s ? s.name : 'योजना',
        applications: item._count.id
      });
    }

    // Category stats
    const categoryStatsRaw = await prisma.scheme.groupBy({
      by: ['category'],
      where: { status: 'published' },
      _count: { id: true }
    });
    const category_stats = categoryStatsRaw.map(item => ({
      category: item.category,
      c: item._count.id
    }));

    return res.json({
      stats: {
        total_citizens,
        total_schemes,
        draft_schemes,
        total_applications,
        pending_applications,
        approved_applications,
        total_complaints,
        open_complaints,
        resolved_complaints,
        published_notices,
        total_contacts
      },
      recent_applications,
      recent_complaints,
      scheme_popularity,
      category_stats
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getDashboardStats
};
