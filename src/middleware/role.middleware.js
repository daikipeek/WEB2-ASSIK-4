// File: src/middleware/role.middleware.js
// Проверяет, может ли пользователь редактировать/удалять блог
// Пользователь может редактировать только свой блог или быть админом

function roleMiddleware(req, res, next) {
  // Извлекаем authorId из параметров маршрута
  const blogAuthorId = req.params.authorId;
  const currentUserId = req.user?.id;
  const userRole = req.user?.role;

  // Админ может делать всё
  if (userRole === 'admin') {
    return next();
  }

  // Обычный пользователь может редактировать только свои посты
  if (blogAuthorId === currentUserId) {
    return next();
  }

  return res.status(403).json({ error: 'Доступ запрещён. Только автор или админ может выполнить это действие' });
}

module.exports = roleMiddleware;
