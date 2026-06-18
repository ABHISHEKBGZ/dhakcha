const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

router.get('/dashboard', authMiddleware, adminOnly, analyticsController.getDashboardStats);

module.exports = router;
