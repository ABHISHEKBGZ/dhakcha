const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

// Citizen & public routes
router.post('/', complaintController.submitComplaint);
router.get('/track/:ticket_id', complaintController.trackComplaint);
router.get('/mobile/:mobile', complaintController.getComplaintsByMobile);

// Admin routes
router.get('/', authMiddleware, adminOnly, complaintController.getAllComplaints);
router.patch('/:id/status', authMiddleware, adminOnly, complaintController.updateComplaintStatus);

module.exports = router;
