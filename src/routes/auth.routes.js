// File: src/routes/auth.routes.js
// Маршруты аутентификации - register, login, logout, profile

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { authLimiter } = require('../middleware/rateLimit.middleware');

// POST /auth/register - регистрация (с rate limiting)
router.post('/register', authLimiter, authController.register);

// POST /auth/login - логин (с rate limiting)
router.post('/login', authLimiter, authController.login);

// POST /auth/logout - логаут (требует авторизации)
router.post('/logout', authMiddleware, authController.logout);

// GET /me - получить профиль текущего пользователя (требует авторизации)
router.get('/me', authMiddleware, authController.getProfile);

module.exports = router;
