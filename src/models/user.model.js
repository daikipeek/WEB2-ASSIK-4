// File: src/models/user.model.js
// Модель User - все функции для работы с пользователями в БД
// Используем MongoDB native operations (find, insertOne, updateOne, deleteOne)

const { getDB } = require('../utils/db');
const bcrypt = require('bcryptjs');

const COLLECTION = 'users';

// Получить пользователя по email
async function findByEmail(email) {
  const db = getDB();
  return await db.collection(COLLECTION).findOne({ email: email.toLowerCase() });
}

// Получить пользователя по ID
async function findById(id) {
  const db = getDB();
  const { ObjectId } = require('mongodb');
  return await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
}

// Создать нового пользователя
async function create(userData) {
  const db = getDB();
  const { email, password, name } = userData;

  // Проверяем, существует ли пользователь
  const existing = await findByEmail(email);
  if (existing) {
    throw new Error('Email уже используется');
  }

  // Хешируем пароль (10 раундов = хорошее соотношение безопасность/скорость)
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await db.collection(COLLECTION).insertOne({
    email: email.toLowerCase(),
    password: hashedPassword,
    name: name || 'User',
    role: 'user', // По умолчанию обычный пользователь
    createdAt: new Date(),
    updatedAt: new Date()
  });

  return result.insertedId;
}

// Проверить пароль
async function verifyPassword(plainPassword, hashedPassword) {
  return await bcrypt.compare(plainPassword, hashedPassword);
}

// Получить пользователя с паролем (для логина)
async function findByEmailWithPassword(email) {
  const db = getDB();
  return await db.collection(COLLECTION).findOne({ email: email.toLowerCase() });
}

module.exports = {
  findByEmail,
  findById,
  create,
  verifyPassword,
  findByEmailWithPassword
};
