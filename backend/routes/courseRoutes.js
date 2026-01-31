const express = require('express');
const router = express.Router();
const {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
} = require('../controllers/courseController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect);

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/', adminOnly, addCourse);
router.put('/:id', adminOnly, updateCourse);
router.delete('/:id', adminOnly, deleteCourse);

module.exports = router;
