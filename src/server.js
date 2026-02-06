// File: src/server.js
// Точка входа приложения - загрузка env, подключение БД и запуск сервера

require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./utils/db');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Подключаемся к MongoDB
    await connectDB();
    
    // Запускаем сервер
    app.listen(PORT, () => {
      console.log(`\n✓ Сервер запущен на http://localhost:${PORT}`);
      console.log(`✓ Используем MongoDB: ${process.env.MONGODB_URI || 'mongodb://localhost:27017/blog_db'}`);
      console.log('\n📚 Документация API по адресу: http://localhost:3000\n');
    });
  } catch (error) {
    console.error('✗ Ошибка запуска сервера:', error.message);
    process.exit(1);
  }
}

startServer();
