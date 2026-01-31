const express = require('express');
const router = express.Router();
const { getMyProfile, updateMyProfile } = require('../controllers/profileController');
const { protect, studentOnly } = require('../middleware/auth');

router.use(protect, studentOnly);

router.get('/', getMyProfile);
router.put('/', updateMyProfile);

module.exports = router;
