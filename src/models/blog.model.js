// File: src/models/blog.model.js
// Модель Blog - все функции для работы с блогами в БД
// Используем MongoDB native operations (find, insertOne, updateOne, deleteOne)

const { getDB } = require('../utils/db');
const { ObjectId } = require('mongodb');

const COLLECTION = 'blogs';

// Получить ВСЕ блоги (с пагинацией)
async function findAll(limit = 10, skip = 0) {
  const db = getDB();
  return await db.collection(COLLECTION)
    .find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip)
    .toArray();
}

// Получить блог по ID
async function findById(id) {
  const db = getDB();
  try {
    return await db.collection(COLLECTION).findOne({ _id: new ObjectId(id) });
  } catch {
    return null;
  }
}

// Создать новый блог
async function create(blogData) {
  const db = getDB();
  const { title, body, author, authorId } = blogData;

  const result = await db.collection(COLLECTION).insertOne({
    title: title.trim(),
    body: body.trim(),
    author: author, // email автора
    authorId: new ObjectId(authorId), // ObjectId автора
    createdAt: new Date(),
    updatedAt: new Date()
  });

  return result.insertedId;
}

// Обновить блог (по ID)
async function updateById(id, updateData) {
  const db = getDB();
  const { title, body } = updateData;

  const result = await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        title: title.trim(),
        body: body.trim(),
        updatedAt: new Date()
      }
    }
  );

  return result.modifiedCount > 0;
}

// Удалить блог (по ID)
async function deleteById(id) {
  const db = getDB();
  const result = await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount > 0;
}

// Получить блоги конкретного автора
async function findByAuthorId(authorId) {
  const db = getDB();
  return await db.collection(COLLECTION)
    .find({ authorId: new ObjectId(authorId) })
    .sort({ createdAt: -1 })
    .toArray();
}

module.exports = {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
  findByAuthorId
};
