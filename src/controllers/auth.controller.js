// File: src/controllers/auth.controller.js
// Контроллер аутентификации - обработка регистрации, логина, логаута и профиля

const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

// POST /auth/register
// Регистрация нового пользователя
async function register(req, res) {
  try {
    const { email, password, name } = req.body;

    // Валидация
    if (!email || !password) {
      return res.status(400).json({ error: 'Email и пароль обязательны' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Пароль должен быть минимум 6 символов' });
    }

    // Создаём пользователя
    const userId = await userModel.create({ email, password, name });

    // Создаём JWT токен (действует 24 часа)
    const token = jwt.sign(
      { id: userId, email, role: 'user' },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      { expiresIn: '24h' }
    );

    return res.status(201).json({
      message: 'Пользователь успешно зарегистрирован',
      token,
      user: { id: userId, email, role: 'user' }
    });
  } catch (error) {
    console.error('Register error:', error.message);
    
    // Не показываем внутренние ошибки
    if (error.message.includes('Email уже используется')) {
      return res.status(409).json({ error: 'Email уже используется' });
    }

    return res.status(500).json({ error: 'Ошибка регистрации' });
  }
}

// POST /auth/login
// Логин пользователя
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Валидация
    if (!email || !password) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Ищем пользователя
    const user = await userModel.findByEmailWithPassword(email);
    if (!user) {
      // ВАЖНО: ВСЕГДА одинаковое сообщение для безопасности
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Проверяем пароль
    const isPasswordValid = await userModel.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Создаём JWT (действует 24 часа)
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      message: 'Вход успешен',
      token,
      user: { id: user._id, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ error: 'Ошибка логина' });
  }
}

// POST /auth/logout
// Логаут пользователя (в реальности клиент удаляет токен)
async function logout(req, res) {
  // В JWT логаут - просто сообщаем клиенту удалить токен
  return res.status(200).json({ message: 'Вы успешно вышли из системы' });
}

// GET /me
// Получить профиль текущего пользователя
async function getProfile(req, res) {
  try {
    const user = await userModel.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    return res.status(200).json({
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Get profile error:', error.message);
    return res.status(500).json({ error: 'Ошибка получения профиля' });
  }
}

module.exports = {
  register,
  login,
  logout,
  getProfile
};
