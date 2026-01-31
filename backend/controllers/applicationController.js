/**
 * Application Controller - Apply, list, approve/reject
 * Students: apply, view own applications
 * Admin: view all, approve/reject, add remarks
 */
const Application = require('../models/Application');
const User = require('../models/User');
const Course = require('../models/Course');

// @desc    Apply for admission (student) - with optional documents from multer
// @route   POST /api/applications
// @access  Private/Student
exports.apply = async (req, res, next) => {
  try {
    const {
      courseId,
      fatherGuardianName,
      parentContactNumber,
      lastQualification,
      passingYear,
      percentageOrCgpa,
      category,
    } = req.body;
    if (!courseId) {
      return res.status(400).json({ message: 'Course ID is required.' });
    }
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    // Store URL path for frontend to open files (/uploads/filename)
    const documents = (req.files || []).map((f) => ({
      filename: f.filename,
      originalName: f.originalname,
      path: '/uploads/' + f.filename,
      mimetype: f.mimetype,
    }));
    const application = await Application.create({
      studentId: req.user._id,
      courseId,
      fatherGuardianName: fatherGuardianName || '',
      parentContactNumber: parentContactNumber || '',
      lastQualification: lastQualification || '',
      passingYear: passingYear || '',
      percentageOrCgpa: percentageOrCgpa || '',
      category: category || '',
      documents,
    });
    const populated = await Application.findById(application._id)
      .populate('courseId', 'courseName duration fees eligibility seats')
      .populate('studentId', 'name email');
    res.status(201).json(populated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already applied for this course.' });
    }
    next(error);
  }
};

// @desc    Get my applications (student)
// @route   GET /api/applications/my
// @access  Private/Student
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ studentId: req.user._id })
      .populate('courseId', 'courseName duration fees eligibility seats')
      .sort({ appliedDate: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications (admin)
// @route   GET /api/applications
// @access  Private/Admin
exports.getAllApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name email')
      .populate('courseId', 'courseName duration fees')
      .sort({ appliedDate: -1 });
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application (admin or owner)
// @route   GET /api/applications/:id
// @access  Private
exports.getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('studentId', 'name email')
      .populate('courseId', 'courseName duration fees eligibility seats');
    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }
    const isAdmin = req.user.role === 'admin';
    const isOwner = application.studentId._id.toString() === req.user._id.toString();
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    res.json(application);
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject application (admin)
// @route   PUT /api/applications/:id/status
// @access  Private/Admin
exports.updateStatus = async (req, res, next) => {
  try {
    const { status, remarks } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be Approved or Rejected.' });
    }
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, remarks: remarks || '' },
      { new: true }
    )
      .populate('studentId', 'name email')
      .populate('courseId', 'courseName duration fees');
    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }
    res.json(application);
  } catch (error) {
    next(error);
  }
};

// @desc    Dashboard stats (admin)
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res, next) => {
  try {
    const [totalStudents, totalApplications, pending, approved, rejected] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      Application.countDocuments(),
      Application.countDocuments({ status: 'Pending' }),
      Application.countDocuments({ status: 'Approved' }),
      Application.countDocuments({ status: 'Rejected' }),
    ]);
    res.json({
      totalStudents,
      totalApplications,
      pending,
      approved,
      rejected,
    });
  } catch (error) {
    next(error);
  }
};
