/**
 * Profile Controller - Student profile (create/update)
 * Only students can manage their own profile
 */
const StudentProfile = require('../models/StudentProfile');

// @desc    Get my profile (student)
// @route   GET /api/profile
// @access  Private/Student
exports.getMyProfile = async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found.' });
    }
    res.json(profile);
  } catch (error) {
    next(error);
  }
};

// @desc    Create or update my profile (student)
// @route   PUT /api/profile
// @access  Private/Student
exports.updateMyProfile = async (req, res, next) => {
  try {
    const { phone, address, education } = req.body;
    const profile = await StudentProfile.findOneAndUpdate(
      { userId: req.user._id },
      { phone: phone || '', address: address || '', education: education || '' },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(profile);
  } catch (error) {
    next(error);
  }
};
