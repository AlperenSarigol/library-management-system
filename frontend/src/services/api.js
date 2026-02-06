import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me'),
};

export const booksAPI = {
  getBooks: (params) => api.get('/books', { params }),
  getBookById: (id) => api.get(`/books/${id}`),
  createBook: (bookData) => api.post('/books', bookData),
  updateBook: (id, bookData) => api.put(`/books/${id}`, bookData),
  deleteBook: (id) => api.delete(`/books/${id}`),
};

export const borrowingAPI = {
  checkoutBook: (bookId) => api.post('/borrowing/checkout', { bookId }),
  checkinBook: (borrowRecordId) => api.post('/borrowing/checkin', { borrowRecordId }),
  getMyBooks: () => api.get('/borrowing/my-books'),
  getAllBorrowRecords: (params) => api.get('/borrowing', { params }),
};

export const reservationAPI = {
  createReservation: (bookId) => api.post('/reservations', { bookId }),
  getMyReservations: () => api.get('/reservations/my-reservations'),
  cancelReservation: (id) => api.put(`/reservations/${id}/cancel`),
  getAllReservations: (params) => api.get('/reservations', { params }),
};

export const usersAPI = {
  getAllUsers: (params) => api.get('/users', { params }),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export default api;
