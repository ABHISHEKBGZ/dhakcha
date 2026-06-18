function checkRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'इस कार्य के लिए आपके पास अधिकार नहीं हैं (Access denied)' });
    }
    next();
  };
}

module.exports = {
  adminOnly: checkRole(['super_admin', 'panchayat_admin', 'csc_operator']),
  superAdminOnly: checkRole(['super_admin'])
};
