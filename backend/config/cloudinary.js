const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ── Configure Cloudinary ─────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const useCloudinary = !!(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY   &&
  process.env.CLOUDINARY_API_SECRET
);

// ── Multer: always use memory storage (works for both Cloudinary & local) ──
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/i;
  if (allowed.test(path.extname(file.originalname))) cb(null, true);
  else cb(new Error('Only image files are allowed'), false);
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter,
});

// ── Upload a buffer to Cloudinary or save to disk ────────────────────
const uploadBuffer = (buffer, originalname) => {
  return new Promise((resolve, reject) => {
    if (useCloudinary) {
      // Stream buffer to Cloudinary v2
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'solar-website',
          resource_type: 'image',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({ url: result.secure_url, publicId: result.public_id });
        }
      );
      stream.end(buffer);
    } else {
      // Save to local disk
      const uploadsDir = path.join(__dirname, '../uploads');
      if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
      const filename = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(originalname);
      const filepath  = path.join(uploadsDir, filename);
      fs.writeFile(filepath, buffer, (err) => {
        if (err) return reject(err);
        resolve({ url: `/uploads/${filename}`, publicId: filename });
      });
    }
  });
};

// ── Middleware: process req.file / req.files after multer ─────────────
// Call this AFTER multer middleware to push buffers to storage and
// attach { path, filename } back onto each file object so controllers
// work identically regardless of storage backend.
const processUploads = async (req, res, next) => {
  try {
    const process = async (file) => {
      const { url, publicId } = await uploadBuffer(file.buffer, file.originalname);
      file.path     = url;       // mirrors req.file.path used in controllers
      file.filename = publicId;  // mirrors req.file.filename used in controllers
    };

    if (req.file) {
      await process(req.file);
    }
    if (req.files) {
      if (Array.isArray(req.files)) {
        await Promise.all(req.files.map(process));
      } else {
        // fields object: { mainImage: [file], beforeImage: [file], ... }
        const allFiles = Object.values(req.files).flat();
        await Promise.all(allFiles.map(process));
      }
    }
    next();
  } catch (err) {
    next(err);
  }
};

// ── Delete from Cloudinary (no-op for local) ─────────────────────────
const deleteImage = async (publicId) => {
  if (useCloudinary && publicId) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (e) {
      console.error('Cloudinary delete error:', e.message);
    }
  }
};

module.exports = { upload, processUploads, deleteImage, useCloudinary };
