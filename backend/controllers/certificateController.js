const Certificate = require('../models/Certificate');
const { deleteImage } = require('../config/cloudinary');

const getCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: certs });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getAllCertificates = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const total = await Certificate.countDocuments();
    const certs = await Certificate.find()
      .sort({ order: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, data: certs, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createCertificate = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      data.imageUrl = req.file.path || `/uploads/${req.file.filename}`;
      data.imagePublicId = req.file.filename;
    }
    const cert = await Certificate.create(data);
    res.status(201).json({ success: true, data: cert });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);
    if (!cert) return res.status(404).json({ success: false, message: 'Not found' });
    const data = { ...req.body };
    if (req.file) {
      if (cert.imagePublicId) await deleteImage(cert.imagePublicId);
      data.imageUrl = req.file.path || `/uploads/${req.file.filename}`;
      data.imagePublicId = req.file.filename;
    }
    const updated = await Certificate.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, data: updated });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const deleteCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);
    if (!cert) return res.status(404).json({ success: false, message: 'Not found' });
    if (cert.imagePublicId) await deleteImage(cert.imagePublicId);
    await cert.deleteOne();
    res.json({ success: true, message: 'Certificate deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getCertificates, getAllCertificates, createCertificate, updateCertificate, deleteCertificate };
