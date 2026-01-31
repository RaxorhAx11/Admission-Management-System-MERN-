/**
 * Course Model - Available courses for admission
 * Admin can add, edit, delete courses
 */
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: [true, 'Course name is required'],
      trim: true,
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
    },
    fees: {
      type: Number,
      required: [true, 'Fees is required'],
      min: 0,
    },
    eligibility: {
      type: String,
      required: [true, 'Eligibility is required'],
      trim: true,
    },
    seats: {
      type: Number,
      required: [true, 'Seats is required'],
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
