const express = require('express');
const router = express.Router();
const {
  apply,
  getMyApplications,
  getAllApplications,
  getApplicationById,
  updateStatus,
} = require('../controllers/applicationController');
const { protect, adminOnly, studentOnly } = require('../middleware/auth');
const { uploadDocuments } = require('../config/multer');

// Student: my applications (must be before /:id)
router.get('/my', protect, studentOnly, getMyApplications);

// Admin: all applications
router.get('/', protect, (req, res, next) => {
  if (req.user.role === 'admin') return getAllApplications(req, res, next);
  return res.status(403).json({ message: 'Admin only.' });
});

router.get('/:id', protect, getApplicationById);

// Student: apply (with file upload)
router.post('/', protect, studentOnly, uploadDocuments, apply);

// Admin: update status and remarks
router.put('/:id/status', protect, adminOnly, updateStatus);

module.exports = router;
