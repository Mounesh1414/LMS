import axios from 'axios';
import { API_CONFIG, STORAGE_KEYS, HTTP_STATUS } from '../constants/config';

class APIClient {
  constructor() {
    this.instance = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request Interceptor
    this.instance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        this.handleError(error);
        return Promise.reject(error);
      }
    );

    // Response Interceptor
    this.instance.interceptors.response.use(
      (response) => this.handleSuccess(response),
      (error) => this.handleError(error)
    );
  }

  handleSuccess(response) {
    // Log successful API calls in development
    if (import.meta.env.DEV) {
      console.log('API Success:', {
        url: response.config.url,
        method: response.config.method,
        status: response.status,
      });
    }
    return response;
  }

  handleError(error) {
    // Handle different error scenarios
    if (!error.response) {
      // Network error
      console.error('Network Error:', error.message);
      return Promise.reject({
        message: 'Network connection failed. Please check your internet connection.',
        status: null,
        data: null,
      });
    }

    const { status, data } = error.response;
    const errorMessage = data?.message || error.message || 'An error occurred';

    // Handle specific status codes
    switch (status) {
      case HTTP_STATUS.UNAUTHORIZED: // 401
        // Clear auth data and redirect to login
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        window.location.href = '/login';
        break;

      case HTTP_STATUS.FORBIDDEN: // 403
        console.warn('Access Forbidden:', errorMessage);
        break;

      case HTTP_STATUS.NOT_FOUND: // 404
        console.warn('Not Found:', errorMessage);
        break;

      case HTTP_STATUS.INTERNAL_SERVER_ERROR: // 500
        console.error('Server Error:', errorMessage);
        break;

      default:
        console.error('API Error:', {
          status,
          message: errorMessage,
          data,
        });
    }

    return Promise.reject({
      message: errorMessage,
      status,
      data,
    });
  }

  async request(config) {
    try {
      const response = await this.instance.request(config);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  get(url, config = {}) {
    return this.request({ ...config, method: 'GET', url });
  }

  post(url, data, config = {}) {
    return this.request({ ...config, method: 'POST', url, data });
  }

  put(url, data, config = {}) {
    return this.request({ ...config, method: 'PUT', url, data });
  }

  patch(url, data, config = {}) {
    return this.request({ ...config, method: 'PATCH', url, data });
  }

  delete(url, config = {}) {
    return this.request({ ...config, method: 'DELETE', url });
  }
}

export const apiClient = new APIClient();

// Demo users for when backend is unavailable (password: demo123 for all)
const DEMO_USERS = {
  'student@demo.com': { id: '1', email: 'student@demo.com', name: 'Rahul Kumar', role: 'student', studentId: 'ST2024001', department: 'CSE' },
  'trainer@demo.com': { id: '2', email: 'trainer@demo.com', name: 'Dr. Sarah Johnson', role: 'trainer' },
  'admin@demo.com': { id: '3', email: 'admin@demo.com', name: 'Institute Admin', role: 'institute_admin' },
  'super@demo.com': { id: '4', email: 'super@demo.com', name: 'Super Admin', role: 'super_admin' },
  'support@demo.com': { id: '5', email: 'support@demo.com', name: 'Support Agent', role: 'support' },
};

// ============================================
// Authentication API
// ============================================
export const authAPI = {
  login: async (email, password) => {
    const demoPassword = 'demo123';
    const demoUser = DEMO_USERS[email?.toLowerCase()];
    if (demoUser && (password === demoPassword || password === 'password')) {
      const token = 'demo-token-' + Date.now();
      const user = { ...demoUser };
      localStorage.setItem(STORAGE_KEYS.TOKEN, token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      return { token, user };
    }
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      if (response.token) {
        localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
      }
      return response;
    } catch (err) {
      throw err;
    }
  },

  register: async (userData) => {
    return apiClient.post('/auth/register', userData);
  },

  logout: async () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getProfile: async () => {
    return apiClient.get('/auth/profile');
  },

  getCurrentUser: async () => {
    return apiClient.get('/auth/me');
  },

  forgotPassword: async (email) => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  resetPassword: async (token, newPassword) => {
    return apiClient.post('/auth/reset-password', { token, newPassword });
  },

  changePassword: async (oldPassword, newPassword) => {
    return apiClient.post('/auth/change-password', { oldPassword, newPassword });
  },
};

// ============================================
// Users API
// ============================================
export const usersAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/users', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/users/${id}`);
  },

  getByRole: async (role, params = {}) => {
    return apiClient.get(`/users/role/${role}`, { params });
  },

  create: async (data) => {
    return apiClient.post('/users', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/users/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/users/${id}`);
  },

  toggleActive: async (id) => {
    return apiClient.patch(`/users/${id}/toggle-active`);
  },

  bulkCreate: async (users) => {
    return apiClient.post('/users/bulk', { users });
  },
};

// ============================================
// Colleges API
// ============================================
export const collegesAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/colleges', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/colleges/${id}`);
  },

  create: async (data) => {
    return apiClient.post('/colleges', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/colleges/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/colleges/${id}`);
  },
};

// ============================================
// Departments API
// ============================================
export const departmentsAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/departments', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/departments/${id}`);
  },

  create: async (data) => {
    return apiClient.post('/departments', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/departments/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/departments/${id}`);
  },
};

// ============================================
// Batches API
// ============================================
export const batchesAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/batches', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/batches/${id}`);
  },

  create: async (data) => {
    return apiClient.post('/batches', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/batches/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/batches/${id}`);
  },

  getStudents: async (batchId) => {
    return apiClient.get(`/batches/${batchId}/students`);
  },
};

// ============================================
// Courses API
// ============================================
export const coursesAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/courses', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/courses/${id}`);
  },

  create: async (data) => {
    return apiClient.post('/courses', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/courses/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/courses/${id}`);
  },

  enroll: async (courseId) => {
    return apiClient.post(`/courses/${courseId}/enroll`);
  },

  getEnrolledCourses: async () => {
    return apiClient.get('/courses/user/enrolled');
  },
};

// ============================================
// Announcements API
// ============================================
export const announcementsAPI = {
  getAll: async (params = {}) => {
    return apiClient.get('/announcements', { params });
  },

  getById: async (id) => {
    return apiClient.get(`/announcements/${id}`);
  },

  create: async (data) => {
    return apiClient.post('/announcements', data);
  },

  update: async (id, data) => {
    return apiClient.patch(`/announcements/${id}`, data);
  },

  delete: async (id) => {
    return apiClient.delete(`/announcements/${id}`);
  },
};

// ============================================
// Assessment & Evaluation API
// ============================================
export const assessmentAPI = {
  getQuestions: async (params = {}) => {
    return apiClient.get('/assessment/questions', { params });
  },

  createQuestion: async (data) => {
    return apiClient.post('/assessment/questions', data);
  },

  submitAssessment: async (data) => {
    return apiClient.post('/assessment/submit', data);
  },

  getAssessmentResults: async (userId) => {
    return apiClient.get(`/assessment/results/${userId}`);
  },

  generateReport: async (userId, assessmentData) => {
    return apiClient.post(`/assessment/generate-report/${userId}`, assessmentData);
  },

  getReport: async (userId) => {
    return apiClient.get(`/assessment/report/${userId}`);
  },
};

// ============================================
// Learning Content API
// ============================================
export const contentAPI = {
  getLessons: async (courseId, params = {}) => {
    return apiClient.get(`/content/courses/${courseId}/lessons`, { params });
  },

  getLesson: async (lessonId) => {
    return apiClient.get(`/content/lessons/${lessonId}`);
  },

  createLesson: async (data) => {
    return apiClient.post('/content/lessons', data);
  },

  updateLesson: async (id, data) => {
    return apiClient.patch(`/content/lessons/${id}`, data);
  },

  uploadContent: async (lessonId, formData) => {
    return apiClient.post(`/content/lessons/${lessonId}/upload`, formData, {
      'Content-Type': 'multipart/form-data',
    });
  },

  markLessonComplete: async (lessonId) => {
    return apiClient.post(`/content/lessons/${lessonId}/complete`);
  },
};

// ============================================
// Attendance API
// ============================================
export const attendanceAPI = {
  getRecord: async (params = {}) => {
    return apiClient.get('/attendance', { params });
  },

  markAttendance: async (data) => {
    return apiClient.post('/attendance/mark', data);
  },

  getByStudent: async (studentId, params = {}) => {
    return apiClient.get(`/attendance/student/${studentId}`, { params });
  },

  getByClass: async (classId, params = {}) => {
    return apiClient.get(`/attendance/class/${classId}`, { params });
  },
};

// ============================================
// Support/Ticket API
// ============================================
export const supportAPI = {
  getTickets: async (params = {}) => {
    return apiClient.get('/support/tickets', { params });
  },

  getTicket: async (id) => {
    return apiClient.get(`/support/tickets/${id}`);
  },

  createTicket: async (data) => {
    return apiClient.post('/support/tickets', data);
  },

  updateTicket: async (id, data) => {
    return apiClient.patch(`/support/tickets/${id}`, data);
  },

  addComment: async (ticketId, comment) => {
    return apiClient.post(`/support/tickets/${ticketId}/comments`, { comment });
  },

  closeTicket: async (id) => {
    return apiClient.patch(`/support/tickets/${id}`, { status: 'closed' });
  },
};

export default apiClient;
