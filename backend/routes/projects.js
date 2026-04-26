const express = require('express');
const router = express.Router();
const { getProjects, getAllProjects, getProject, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect, adminOnly } = require('../middleware/auth');
const { upload, processUploads } = require('../config/cloudinary');

const projectUpload = upload.fields([
  { name: 'mainImage',   maxCount: 1 },
  { name: 'beforeImage', maxCount: 1 },
  { name: 'afterImage',  maxCount: 1 },
  { name: 'gallery',     maxCount: 10 },
]);

router.get('/',       getProjects);
router.get('/all',    protect, adminOnly, getAllProjects);
router.get('/:id',    getProject);
router.post('/',      protect, adminOnly, projectUpload, processUploads, createProject);
router.put('/:id',    protect, adminOnly, projectUpload, processUploads, updateProject);
router.delete('/:id', protect, adminOnly, deleteProject);

module.exports = router;
