// File: src/middleware/rateLimit.middleware.js
// Rate limiting для защиты от brute-force атак на логин и регистрацию
// Максимум 5 попыток за 15 минут с одного IP адреса

const rateLimit = require('express-rate-limit');

// Rate limiter для login и register
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 5, // максимум 5 запросов
  message: 'Слишком много попыток. Попробуйте позже.',
  statusCode: 429,
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = { authLimiter };
