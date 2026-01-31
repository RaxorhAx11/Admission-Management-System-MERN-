/**
 * Course Controller - CRUD for courses
 * Students can only list courses; Admin can add, edit, delete
 */
const Course = require('../models/Course');

// @desc    Get all courses (students + admin)
// @route   GET /api/courses
// @access  Private
exports.getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Private
exports.getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Add course (admin only)
// @route   POST /api/courses
// @access  Private/Admin
exports.addCourse = async (req, res, next) => {
  try {
    const { courseName, duration, fees, eligibility, seats } = req.body;
    if (!courseName || !duration || fees == null || !eligibility || seats == null) {
      return res.status(400).json({ message: 'All course fields are required.' });
    }
    const course = await Course.create({
      courseName,
      duration,
      fees: Number(fees),
      eligibility,
      seats: Number(seats),
    });
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Update course (admin only)
// @route   PUT /api/courses/:id
// @access  Private/Admin
exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course (admin only)
// @route   DELETE /api/courses/:id
// @access  Private/Admin
exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }
    res.json({ message: 'Course deleted.' });
  } catch (error) {
    next(error);
  }
};
