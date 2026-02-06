// File: src/utils/db.js
// Подключение к MongoDB (используем native драйвер, БЕЗ Mongoose)
// Экспортирует функцию для подключения и получения БД

const { MongoClient } = require('mongodb');

let db = null;
let client = null;

async function connectDB() {
  if (db) return db;

  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/blog_db';
    client = new MongoClient(uri);
    await client.connect();
    db = client.db('blog_db');
    console.log('✓ MongoDB подключено успешно');
    return db;
  } catch (error) {
    console.error('✗ Ошибка подключения к MongoDB:', error.message);
    process.exit(1);
  }
}

function getDB() {
  if (!db) {
    throw new Error('БД не инициализирована. Вызови connectDB() первым!');
  }
  return db;
}

async function disconnectDB() {
  if (client) {
    await client.close();
    db = null;
    client = null;
    console.log('✓ БД отключена');
  }
}

module.exports = { connectDB, getDB, disconnectDB };
