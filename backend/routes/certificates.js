const express = require('express');
const router = express.Router();
const { getCertificates, getAllCertificates, createCertificate, updateCertificate, deleteCertificate } = require('../controllers/certificateController');
const { protect, adminOnly } = require('../middleware/auth');
const { upload, processUploads } = require('../config/cloudinary');

router.get('/',       getCertificates);
router.get('/all',    protect, adminOnly, getAllCertificates);
router.post('/',      protect, adminOnly, upload.single('image'), processUploads, createCertificate);
router.put('/:id',    protect, adminOnly, upload.single('image'), processUploads, updateCertificate);
router.delete('/:id', protect, adminOnly, deleteCertificate);

module.exports = router;
