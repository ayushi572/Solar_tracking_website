const express = require('express');
const router = express.Router();
const { createLead, getLeads, updateLead, deleteLead, exportLeads } = require('../controllers/leadController');
const { protect, adminOnly } = require('../middleware/auth');
const { leadLimiter } = require('../middleware/rateLimiter');

router.post('/',        leadLimiter, createLead);
router.get('/',         protect, adminOnly, getLeads);
router.get('/export',   protect, adminOnly, exportLeads);
router.put('/:id',      protect, adminOnly, updateLead);
router.delete('/:id',   protect, adminOnly, deleteLead);

module.exports = router;
