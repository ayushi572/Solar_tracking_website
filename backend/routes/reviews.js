const express = require('express');
const router = express.Router();
const { getReviews, getAllReviews, createReview, updateReview, deleteReview, refreshGoogleReviews } = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/',          getReviews);
router.get('/all',       protect, adminOnly, getAllReviews);
router.post('/',         protect, adminOnly, createReview);
router.post('/refresh',  protect, adminOnly, refreshGoogleReviews);
router.put('/:id',       protect, adminOnly, updateReview);
router.delete('/:id',    protect, adminOnly, deleteReview);

module.exports = router;
