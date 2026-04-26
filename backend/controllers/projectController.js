const Project = require('../models/Project');
const { deleteImage } = require('../config/cloudinary');

const getProjects = async (req, res) => {
  try {
    const { type, featured, limit = 50 } = req.query;
    const filter = { isActive: true };
    if (type) filter.type = type;
    if (featured) filter.featured = true;
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 }).limit(Number(limit));
    res.json({ success: true, data: projects });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getAllProjects = async (req, res) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const total = await Project.countDocuments();
    const projects = await Project.find()
      .sort({ order: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, data: projects, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: project });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createProject = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files) {
      if (req.files.mainImage)   data.mainImageUrl   = req.files.mainImage[0].path   || `/uploads/${req.files.mainImage[0].filename}`;
      if (req.files.beforeImage) data.beforeImageUrl = req.files.beforeImage[0].path || `/uploads/${req.files.beforeImage[0].filename}`;
      if (req.files.afterImage)  data.afterImageUrl  = req.files.afterImage[0].path  || `/uploads/${req.files.afterImage[0].filename}`;
      if (req.files.gallery) {
        data.galleryImages = req.files.gallery.map(f => ({ url: f.path || `/uploads/${f.filename}`, publicId: f.filename }));
      }
    }
    const project = await Project.create(data);
    res.status(201).json({ success: true, data: project });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateProject = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.files) {
      if (req.files.mainImage)   data.mainImageUrl   = req.files.mainImage[0].path   || `/uploads/${req.files.mainImage[0].filename}`;
      if (req.files.beforeImage) data.beforeImageUrl = req.files.beforeImage[0].path || `/uploads/${req.files.beforeImage[0].filename}`;
      if (req.files.afterImage)  data.afterImageUrl  = req.files.afterImage[0].path  || `/uploads/${req.files.afterImage[0].filename}`;
    }
    const project = await Project.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: project });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    await project.deleteOne();
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getProjects, getAllProjects, getProject, createProject, updateProject, deleteProject };
