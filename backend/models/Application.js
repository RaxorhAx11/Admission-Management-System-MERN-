/**
 * Application Model - Student admission applications
 * Links student, course, documents, status and admin remarks
 */
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    // Additional application questions
    fatherGuardianName: { type: String, trim: true },
    parentContactNumber: { type: String, trim: true },
    lastQualification: { type: String, trim: true },
    passingYear: { type: String, trim: true },
    percentageOrCgpa: { type: String, trim: true },
    category: {
      type: String,
      enum: ['General', 'OBC', 'SC', 'ST'],
      trim: true,
    },
    documents: [
      {
        filename: String,
        originalName: String,
        path: String,
        mimetype: String,
      },
    ],
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    remarks: {
      type: String,
      default: '',
      trim: true,
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Prevent duplicate application: same student + same course
applicationSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
