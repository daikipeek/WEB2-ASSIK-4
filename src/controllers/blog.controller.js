// File: src/controllers/blog.controller.js
// Контроллер блога - обработка CRUD операций (Create, Read, Update, Delete)

const blogModel = require('../models/blog.model');
const userModel = require('../models/user.model');
const { ObjectId } = require('mongodb');

// POST /blogs
// Создать новый блог (только авторизованный)
async function createBlog(req, res) {
  try {
    const { title, body } = req.body;
    const userId = req.user.id;
    const userEmail = req.user.email;

    // Валидация
    if (!title || !body) {
      return res.status(400).json({ error: 'Title и body обязательны' });
    }

    if (title.trim().length === 0 || body.trim().length === 0) {
      return res.status(400).json({ error: 'Title и body не могут быть пусты' });
    }

    if (title.trim().length < 3) {
      return res.status(400).json({ error: 'Title должен быть минимум 3 символов' });
    }

    if (body.trim().length < 10) {
      return res.status(400).json({ error: 'Body должен быть минимум 10 символов' });
    }

    const blogId = await blogModel.create({
      title,
      body,
      author: userEmail,
      authorId: userId
    });

    return res.status(201).json({
      message: 'Блог успешно создан',
      blogId
    });
  } catch (error) {
    console.error('Create blog error:', error.message);
    return res.status(500).json({ error: 'Ошибка создания блога' });
  }
}

// GET /blogs
// Получить ВСЕ блоги (без авторизации)
async function getAllBlogs(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const skip = parseInt(req.query.skip) || 0;

    const blogs = await blogModel.findAll(limit, skip);

    return res.status(200).json({
      blogs,
      count: blogs.length
    });
  } catch (error) {
    console.error('Get all blogs error:', error.message);
    return res.status(500).json({ error: 'Ошибка получения блогов' });
  }
}

// GET /blogs/:id
// Получить один блог по ID (без авторизации)
async function getBlogById(req, res) {
  try {
    const { id } = req.params;

    // Проверяем валидность MongoDB ID
    if (!ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    const blog = await blogModel.findById(id);

    if (!blog) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    return res.status(200).json({ blog });
  } catch (error) {
    console.error('Get blog by ID error:', error.message);
    return res.status(500).json({ error: 'Ошибка получения блога' });
  }
}

// PUT /blogs/:id
// Обновить блог (только автор или админ)
async function updateBlog(req, res) {
  try {
    const { id } = req.params;
    const { title, body } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Проверяем валидность MongoDB ID
    if (!ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    // Получаем блог
    const blog = await blogModel.findById(id);
    if (!blog) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    // Проверяем права доступа
    if (blog.authorId.toString() !== userId.toString() && userRole !== 'admin') {
      return res.status(403).json({ error: 'Доступ запрещён. Только автор или админ может редактировать' });
    }

    // Валидация
    if (!title || !body) {
      return res.status(400).json({ error: 'Title и body обязательны' });
    }

    if (title.trim().length === 0 || body.trim().length === 0) {
      return res.status(400).json({ error: 'Title и body не могут быть пусты' });
    }

    // Обновляем
    const updated = await blogModel.updateById(id, { title, body });

    if (!updated) {
      return res.status(400).json({ error: 'Ошибка обновления блога' });
    }

    return res.status(200).json({ message: 'Блог успешно обновлён' });
  } catch (error) {
    console.error('Update blog error:', error.message);
    return res.status(500).json({ error: 'Ошибка обновления блога' });
  }
}

// DELETE /blogs/:id
// Удалить блог (только автор или админ)
async function deleteBlog(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Проверяем валидность MongoDB ID
    if (!ObjectId.isValid(id)) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    // Получаем блог
    const blog = await blogModel.findById(id);
    if (!blog) {
      return res.status(404).json({ error: 'Блог не найден' });
    }

    // Проверяем права доступа
    if (blog.authorId.toString() !== userId.toString() && userRole !== 'admin') {
      return res.status(403).json({ error: 'Доступ запрещён. Только автор или админ может удалить' });
    }

    // Удаляем
    const deleted = await blogModel.deleteById(id);

    if (!deleted) {
      return res.status(400).json({ error: 'Ошибка удаления блога' });
    }

    return res.status(200).json({ message: 'Блог успешно удалён' });
  } catch (error) {
    console.error('Delete blog error:', error.message);
    return res.status(500).json({ error: 'Ошибка удаления блога' });
  }
}

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
};
