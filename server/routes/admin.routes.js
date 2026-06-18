const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const analyticsController = require('../controllers/analytics.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly, superAdminOnly } = require('../middleware/rbac');

router.get('/dashboard', authMiddleware, adminOnly, analyticsController.getDashboardStats);
router.get('/applications', authMiddleware, adminOnly, adminController.getApplications);
router.get('/audit-log', authMiddleware, superAdminOnly, adminController.getAuditLog);

module.exports = router;

