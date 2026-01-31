/**
 * API layer - Axios instance with auth token
 * Base URL uses proxy in development (see package.json proxy)
 */
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 (logout)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const registerStudent = (data) => api.post('/api/auth/register', data);
export const login = (data) => api.post('/api/auth/login', data);
export const getMe = () => api.get('/api/auth/me');

// Profile (student)
export const getMyProfile = () => api.get('/api/profile');
export const updateMyProfile = (data) => api.put('/api/profile', data);

// Courses
export const getCourses = () => api.get('/api/courses');
export const getCourseById = (id) => api.get(`/api/courses/${id}`);
export const addCourse = (data) => api.post('/api/courses', data);
export const updateCourse = (id, data) => api.put(`/api/courses/${id}`, data);
export const deleteCourse = (id) => api.delete(`/api/courses/${id}`);

// Applications
export const getMyApplications = () => api.get('/api/applications/my');
export const getAllApplications = () => api.get('/api/applications');
export const getApplicationById = (id) => api.get(`/api/applications/${id}`);
export const applyForCourse = (courseId, formFields = {}, files = []) => {
  const formData = new FormData();
  formData.append('courseId', courseId);
  if (formFields.fatherGuardianName) formData.append('fatherGuardianName', formFields.fatherGuardianName);
  if (formFields.parentContactNumber) formData.append('parentContactNumber', formFields.parentContactNumber);
  if (formFields.lastQualification) formData.append('lastQualification', formFields.lastQualification);
  if (formFields.passingYear) formData.append('passingYear', formFields.passingYear);
  if (formFields.percentageOrCgpa) formData.append('percentageOrCgpa', formFields.percentageOrCgpa);
  if (formFields.category) formData.append('category', formFields.category);
  files.forEach((f) => formData.append('documents', f));
  return api.post('/api/applications', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const updateApplicationStatus = (id, status, remarks) =>
  api.put(`/api/applications/${id}/status`, { status, remarks });

// Admin stats
export const getAdminStats = () => api.get('/api/admin/stats');

// Upload URL for viewing documents - use /api/uploads/:filename (works with proxy)
export const getUploadUrl = (doc) => {
  if (!doc) return '#';
  if (typeof doc === 'string' && doc.startsWith('http')) return doc;
  const filename = typeof doc === 'object' ? doc.filename : doc.replace(/^\/?uploads\//, '');
  return `${API_BASE || ''}/api/uploads/${filename}`;
};
