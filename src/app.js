// File: src/app.js
// Главное приложение Express - настройка middleware и маршрутов

const express = require('express');
const app = express();

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для парсинга URL-encoded данных
app.use(express.urlencoded({ extended: true }));

// Маршруты
const authRoutes = require('./routes/auth.routes');
const blogRoutes = require('./routes/blog.routes');

// Используем маршруты
app.use('/auth', authRoutes);
app.use('/blogs', blogRoutes);

// Корневой маршрут
app.get('/', (req, res) => {
  res.json({
    message: 'Secure Blogging API',
    version: '1.0.0',
    endpoints: {
      auth: '/auth',
      blogs: '/blogs'
    }
  });
});

// Обработка 404 ошибок
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Обработка ошибок сервера
app.use((err, req, res, next) => {
  console.error('Uncaught error:', err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;
