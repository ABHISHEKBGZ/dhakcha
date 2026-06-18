const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth');

router.get('/benefits', authMiddleware, userController.getBeneficiaryRecords);

module.exports = router;
