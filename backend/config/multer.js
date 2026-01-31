/**
 * Multer config - File upload for application documents
 * Accepts image and PDF files, stores in uploads folder
 */
const path = require('path');
const multer = require('multer');

// Store in uploads directory (create if not exists)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname) || '.bin';
    cb(null, uniqueSuffix + ext);
  },
});

// Allow only images and PDF
const fileFilter = (req, file, cb) => {
  const allowed = /\.(jpg|jpeg|png|gif|webp|pdf)$/i.test(file.originalname);
  const allowedMime = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'].includes(file.mimetype);
  if (allowed && allowedMime) {
    cb(null, true);
  } else {
    cb(new Error('Only images (jpg, png, gif, webp) and PDF are allowed.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
});

// Multiple files, field name 'documents', max 5 files
exports.uploadDocuments = upload.array('documents', 5);
