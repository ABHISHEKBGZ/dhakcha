const express = require('express');
const router = express.Router();
const schemeController = require('../controllers/scheme.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

// Citizen & public routes
router.get('/', schemeController.getSchemes);
router.post('/eligibility/check', schemeController.checkEligibility);
router.post('/apply', schemeController.applyScheme);
router.get('/application/:app_number', schemeController.getApplicationStatus);
router.get('/application/mobile/:mobile', schemeController.getApplicationsByMobile);
router.get('/:id', schemeController.getSchemeById);

// Admin-guarded routes
router.post('/', authMiddleware, adminOnly, schemeController.createScheme);
router.patch('/:id', authMiddleware, adminOnly, schemeController.updateScheme);
router.patch('/:id/status', authMiddleware, adminOnly, schemeController.updateSchemeStatus);
router.patch('/application/:id/status', authMiddleware, adminOnly, schemeController.updateApplicationStatus);

module.exports = router;
