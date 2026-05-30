import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Fix: attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const registerUser   = (data) => API.post('/auth/register', data);
export const loginUser      = (data) => API.post('/auth/login', data);
export const getProfile     = ()     => API.get('/auth/me');
export const updateProfile  = (data) => API.put('/auth/profile', data);

// Courses
export const getCourses     = (params) => API.get('/courses', { params });
export const getCourseById  = (id)     => API.get(`/courses/${id}`);
export const getCategories  = ()       => API.get('/courses/categories');

// Enrollments
export const enrollInCourse    = (courseId) => API.post(`/enrollments/${courseId}`);
export const getMyEnrollments  = ()          => API.get('/enrollments');
export const checkEnrollment   = (courseId)  => API.get(`/enrollments/check/${courseId}`);

// Recommendations
export const getRecommendations = ()         => API.get('/recommendations');
export const getSimilarCourses  = (courseId) => API.get(`/recommendations/similar/${courseId}`);

// Progress
export const updateProgress = (courseId, lessonOrder) =>
  API.put(`/progress/${courseId}/lesson`, { lessonOrder });
export const getProgress = (courseId) => API.get(`/progress/${courseId}`);