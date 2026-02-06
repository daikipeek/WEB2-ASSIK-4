// File: src/routes/blog.routes.js
// Маршруты блога - CRUD операции для постов

const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');
const authMiddleware = require('../middleware/auth.middleware');

// POST /blogs - создать новый блог (требует авторизации)
router.post('/', authMiddleware, blogController.createBlog);

// GET /blogs - получить ВСЕ блоги (без авторизации)
router.get('/', blogController.getAllBlogs);

// GET /blogs/:id - получить один блог по ID (без авторизации)
router.get('/:id', blogController.getBlogById);

// PUT /blogs/:id - обновить блог (требует авторизации, только автор или админ)
router.put('/:id', authMiddleware, blogController.updateBlog);

// DELETE /blogs/:id - удалить блог (требует авторизации, только автор или админ)
router.delete('/:id', authMiddleware, blogController.deleteBlog);

module.exports = router;
