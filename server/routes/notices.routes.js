const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/notice.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

// Citizen & public routes
router.get('/', noticeController.getNotices);

// Admin routes
router.post('/', authMiddleware, adminOnly, noticeController.createNotice);
router.patch('/:id/publish', authMiddleware, adminOnly, noticeController.publishNotice);
router.delete('/:id', authMiddleware, adminOnly, noticeController.deleteNotice);

module.exports = router;
