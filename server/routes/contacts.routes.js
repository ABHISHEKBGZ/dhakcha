const express = require('express');
const router = Router = express.Router();
const contactController = require('../controllers/contact.controller');
const authMiddleware = require('../middleware/auth');
const { adminOnly } = require('../middleware/rbac');

// Citizen & public routes
router.get('/', contactController.getContacts);

// Admin routes
router.post('/', authMiddleware, adminOnly, contactController.createContact);
router.patch('/:id', authMiddleware, adminOnly, contactController.updateContact);
router.delete('/:id', authMiddleware, adminOnly, contactController.deleteContact);

module.exports = router;
