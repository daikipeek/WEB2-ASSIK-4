// File: src/middleware/auth.middleware.js
// Проверяет JWT токен и добавляет данные пользователя в req.user
// Если токена нет или он неправильный - возвращает 401

const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  try {
    // Получаем токен из заголовка Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Токен не предоставлен' });
    }

    const token = authHeader.substring(7); // Убираем "Bearer " префикс
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
    
    // Добавляем пользователя в запрос
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Невалидный или истекший токен' });
  }
}

module.exports = authMiddleware;
