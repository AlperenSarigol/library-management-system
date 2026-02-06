// Test file for Library Management System - Authentication API
// Location: backend/tests/auth.test.js
// Framework: Jest

const request = require('supertest');
const mongoose = require('mongoose');
const User = require('../models/User');

// Mock server for testing (simplified)
const express = require('express');
const authRouter = require('../routes/auth');

const app = express();
app.use(express.json());
app.use('/api/auth', authRouter);

describe('Authentication API Tests', () => {

  // Setup & Teardown
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect(process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/library-test');
  });

  afterAll(async () => {
    // Clean up test database
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    // Clear users before each test
    await User.deleteMany({});
  });

  // ============ REGISTRATION TESTS ============

  describe('POST /api/auth/register', () => {

    test('Should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Alperen Sarigol',
          email: 'alperen@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe('alperen@example.com');
      expect(res.body.user.role).toBe('member');
    });

    test('Should fail if email already exists', async () => {
      // First registration
      await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Alperen Sarigol',
          email: 'alperen@example.com',
          password: 'password123'
        });

      // Second registration with same email
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Another User',
          email: 'alperen@example.com',
          password: 'password456'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe('Email already registered');
    });

    test('Should fail if required fields are missing', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Alperen Sarigol'
          // Missing email and password
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toContain('required');
    });

  });

  // ============ LOGIN TESTS ============

  describe('POST /api/auth/login', () => {

    beforeEach(async () => {
      // Create a user for login tests
      await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Alperen Sarigol',
          email: 'alperen@example.com',
          password: 'password123'
        });
    });

    test('Should login successfully with correct credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'alperen@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe('alperen@example.com');
    });

    test('Should fail with incorrect password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'alperen@example.com',
          password: 'wrongpassword'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toContain('Invalid email or password');
    });

    test('Should fail if user does not exist', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toContain('Invalid email or password');
    });

    test('Should return valid JWT token', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'alperen@example.com',
          password: 'password123'
        });

      const token = res.body.token;
      expect(token).toBeDefined();
      expect(token).toMatch(/^[\w-]*\.[\w-]*\.[\w-]*$/); // JWT format
    });

  });

  // ============ GET CURRENT USER TESTS ============

  describe('GET /api/auth/me', () => {

    let token;

    beforeEach(async () => {
      // Register and login to get token
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Alperen Sarigol',
          email: 'alperen@example.com',
          password: 'password123'
        });
      token = res.body.token;
    });

    test('Should return current user with valid token', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.user.email).toBe('alperen@example.com');
      expect(res.body.user.role).toBe('member');
    });

    test('Should fail without token', async () => {
      const res = await request(app)
        .get('/api/auth/me');

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toContain('token');
    });

    test('Should fail with invalid token', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer invalid.token.here');

      expect(res.statusCode).toBe(403);
    });

  });

});




