/**
 * Upload routes - Serve uploaded documents
 * Uses /api/uploads to work reliably with dev proxy
 */
const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// @desc    Serve uploaded document by filename
// @route   GET /api/uploads/:filename
// @access  Public (filenames are unique/unguessable)
router.get('/:filename', (req, res) => {
  const filename = req.params.filename;
  // Prevent path traversal - filename must not contain .. or /
  if (!filename || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return res.status(400).json({ message: 'Invalid filename.' });
  }
  const filePath = path.join(__dirname, '../uploads', filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: 'File not found.' });
  }
  res.sendFile(path.resolve(filePath));
});

module.exports = router;
