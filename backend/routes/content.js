const express = require('express');
const router = express.Router();
const { getContent, updateContent } = require('../controllers/contentController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getContent);
router.put('/', protect, adminOnly, updateContent);

module.exports = router;
