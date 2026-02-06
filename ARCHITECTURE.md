# 📚 Архитектура и Объяснение Проекта

## 🏗️ Общая Архитектура

```
Клиент (Postman/curl/фронтенд)
           ↓
    Express Server
           ↓
    ┌──────────────────┐
    │  Routes          │ ← Определяют эндпоинты
    └────────┬─────────┘
             ↓
    ┌──────────────────┐
    │  Middleware      │ ← Проверяют токен, rate limit
    └────────┬─────────┘
             ↓
    ┌──────────────────┐
    │ Controllers      │ ← Бизнес-логика, валидация
    └────────┬─────────┘
             ↓
    ┌──────────────────┐
    │  Models          │ ← Работа с БД (MongoDB)
    └────────┬─────────┘
             ↓
        MongoDB
```

---

## 📂 Структура Файлов

### `src/app.js`
**ЧТО:** Создает Express приложение  
**ЗАЧЕМ:** Настраивает middleware и маршруты  
**КАД:** Вызывается из server.js

```javascript
// Получается из server.js
app.use(express.json());  // Парсит JSON
app.use('/auth', authRoutes);  // Подключает маршруты
```

---

### `src/server.js`
**ЧТО:** Точка входа приложения  
**ЗАЧЕМ:** Подключает БД и запускает сервер  
**КОГДА:** `npm start`

```javascript
// 1. Загружает .env файл
// 2. Подключается к MongoDB
// 3. Слушает порт 3000
```

---

### `src/utils/db.js`
**ЧТО:** Подключение к MongoDB  
**ЗАЧЕМ:** Единое место для БД подключения  
**КАК:** Используется в моделях

```javascript
const db = getDB();  // Получить БД
await db.collection('users').findOne(...)  // Использовать
```

---

## 🔐 АУТЕНТИФИКАЦИЯ

### Как Это Работает?

#### Регистрация:
```
1. Пользователь отправляет: email, password, name
2. Контроллер валидирует данные
3. Пароль хешируется bcrypt
4. Пользователь сохраняется в БД
5. Создается JWT токен (24 часа)
6. Токен отправляется клиенту
```

#### Логин:
```
1. Пользователь отправляет: email, password
2. Контроллер ищет пользователя в БД
3. Проверяет пароль (bcrypt.compare)
4. Если пароль правильный - создает JWT токен
5. Отправляет токен клиенту
```

#### Использование Токена:
```
1. Клиент отправляет: Authorization: Bearer <token>
2. Middleware authMiddleware проверяет токен
3. Если валидный - добавляет req.user с данными
4. Если невалидный - возвращает 401
```

### JWT Токен Содержит:
```javascript
{
  id: "507f1f77bcf86cd799439011",  // ID пользователя
  email: "john@example.com",        // Email пользователя
  role: "user",                     // Роль (user/admin)
  iat: 1707293400,                  // Когда создан (timestamp)
  exp: 1707379800                   // Когда истекает (timestamp)
}
```

---

## 🔒 БЕЗОПАСНОСТЬ

### 1. Хеширование Паролей

```javascript
// При регистрации
const hashedPassword = await bcrypt.hash(password, 10);
// В БД сохраняется ХЕШ, не сам пароль!

// При логине
const isValid = await bcrypt.compare(plainPassword, hashedPassword);
// Сравнивает пароль с хешем
```

**Почему важно:**  
- Даже если кто-то украдет БД, не узнает пароли
- 10 раундов = хорошее соотношение безопасность/скорость

---

### 2. JWT Токены

```javascript
// Создание
const token = jwt.sign(
  { id, email, role },
  JWT_SECRET,
  { expiresIn: '24h' }
);

// Проверка
const decoded = jwt.verify(token, JWT_SECRET);
```

**Преимущества:**
- Не нужно хранить сессии на сервере
- Токен содержит данные пользователя
- Самопроверяемый (невозможно подделать без SECRET)

---

### 3. Rate Limiting

```javascript
// Максимум 5 запросов за 15 минут
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 минут
  max: 5  // максимум 5 запросов
});
```

**Защищает от:**
- Brute-force атак на пароль
- Автоматических попыток подбора пароля

---

### 4. Авторизация (Authorization)

```javascript
// Пользователь может редактировать только СВОЙ блог
if (blog.authorId !== req.user.id) {
  return res.status(403).json({ error: '...' });
}

// ИЛИ быть админом
if (req.user.role === 'admin') {
  // Админ может делать всё
}
```

---

## 📝 CRUD ОПЕРАЦИИ

### CREATE - Создать Блог

```
POST /blogs
Headers: Authorization: Bearer <token>
Body: { title: "...", body: "..." }
      ↓
┌─────────────┐
│  Controller │ → Валидирует title и body
└──────┬──────┘
       ↓
┌─────────────┐
│  Model      │ → db.insertOne({ title, body, author, authorId })
└──────┬──────┘
       ↓
    MongoDB
```

---

### READ - Получить Блоги

**GET /blogs** (все)
```javascript
db.collection('blogs')
  .find({})
  .sort({ createdAt: -1 })  // Новые сверху
  .limit(10)                // По 10 штук
  .toArray()                // Преобразить в массив
```

**GET /blogs/:id** (один)
```javascript
db.collection('blogs')
  .findOne({ _id: ObjectId(id) })
```

---

### UPDATE - Обновить Блог

```
PUT /blogs/:id
Headers: Authorization: Bearer <token>
Body: { title: "...", body: "..." }
      ↓
┌─────────────┐
│  Controller │ → Проверяет права (автор или админ)
└──────┬──────┘
       ↓
┌─────────────┐
│  Model      │ → db.updateOne({ _id }, { $set: { title, body } })
└──────┬──────┘
       ↓
    MongoDB
```

---

### DELETE - Удалить Блог

```
DELETE /blogs/:id
Headers: Authorization: Bearer <token>
         ↓
┌─────────────┐
│  Controller │ → Проверяет права (автор или админ)
└──────┬──────┘
       ↓
┌─────────────┐
│  Model      │ → db.deleteOne({ _id })
└──────┬──────┘
       ↓
    MongoDB
```

---

## 🗄️ MongoDB Компоненты

### Collections (Таблицы)

**users** - Пользователи
```javascript
{
  _id: ObjectId("..."),
  email: "john@example.com",
  password: "bcrypt_hash_here",
  name: "John Doe",
  role: "user",
  createdAt: Date,
  updatedAt: Date
}
```

**blogs** - Посты
```javascript
{
  _id: ObjectId("..."),
  title: "My Blog",
  body: "Content here...",
  author: "john@example.com",
  authorId: ObjectId("..."),  // Ссылка на пользователя
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔄 Поток Запроса

### Пример: PUT /blogs/:id (Обновить пост)

```
1. КЛИЕНТ
   ↓
   Отправляет PUT запрос с токеном
   Authorization: Bearer eyJ...

2. EXPRESS ROUTING
   ↓
   Видит PUT /blogs/:id → идет в blog.routes.js

3. MIDDLEWARE
   ↓
   blog.routes.js: router.put('/:id', authMiddleware, blogController.updateBlog)
   authMiddleware проверяет токен
   Если невалидный → возвращает 401
   Если валидный → добавляет req.user

4. CONTROLLER
   ↓
   blogController.updateBlog(req, res)
   - Получает ID из req.params
   - Получает title, body из req.body
   - Валидирует данные
   - Ищет блог в БД
   - Проверяет права (blog.authorId === req.user.id)
   - Если нет прав → возвращает 403
   - Если есть → вызывает blogModel.updateById()

5. MODEL
   ↓
   blogModel.updateById(id, { title, body })
   - Вызывает db.updateOne()
   - Возвращает успех/ошибку

6. ОТВЕТ
   ↓
   res.status(200).json({ message: "Блог успешно обновлён" })
   
7. КЛИЕНТ
   ↓
   Получает JSON ответ
```

---

## 🧪 Тестирование

### Единица Тестирования

```javascript
// Models (db.js, user.model.js, blog.model.js)
// ↓ Функции работают с БД
// ↓ Легко тестировать

// Controllers (auth.controller.js, blog.controller.js)
// ↓ Логика приложения
// ↓ Тестируют models и middleware

// Routes (auth.routes.js, blog.routes.js)
// ↓ Просто маршруты
// ↓ Тестируют через API
```

### Как Тестировать

1. **Unit Tests** - тестируй models
2. **Integration Tests** - тестируй controllers
3. **E2E Tests** - тестируй через API (curl/Postman)

---

## 📊 Вызовы Функций

### Регистрация → Логин → Создать Блог

```
register()
├─ userModel.create()
│  ├─ findByEmail()  // Проверить, уже не зарегистрирован
│  ├─ bcrypt.hash()  // Хешировать пароль
│  └─ db.insertOne() // Сохранить в БД
└─ jwt.sign()        // Создать токен

login()
├─ userModel.findByEmailWithPassword()  // Найти пользователя
├─ userModel.verifyPassword()           // Проверить пароль
│  └─ bcrypt.compare()
└─ jwt.sign()                            // Создать токен

createBlog()
├─ Валидация (проверить title, body)
├─ blogModel.create()
│  └─ db.insertOne()  // Сохранить в БД
└─ Вернуть blogId
```

---

## 🌐 Переменные Окружения

```env
PORT=3000
# Какой порт слушать

MONGODB_URI=mongodb://localhost:27017/blog_db
# Где находится MongoDB

JWT_SECRET=your-secret-key-change-in-production
# Ключ для подписи JWT токенов
# В продакшене ИЗМЕНИ НА СЛОЖНЫЙ ПАРОЛЬ!
```

---

## 🐛 Обработка Ошибок

### Стратегия

```javascript
try {
  // Основной код
} catch (error) {
  // НЕ показываем error.message пользователю
  console.error(error);  // Логируем для себя
  res.status(500).json({ error: 'Internal Server Error' });
}
```

### Почему?
- Ошибки MongoDB могут содержать чувствительную информацию
- Хакер может использовать информацию об ошибке для атак
- Пользователь не должен видеть внутреннюю сложность системы

---

## ✨ Ключевые Концепции

### Stateless (Без Состояния)
- Сервер не помнит предыдущие запросы
- Каждый запрос содержит всю нужную информацию (токен)
- Легко масштабировать (несколько серверов)

### RESTful
- GET - получить ресурс
- POST - создать ресурс
- PUT - обновить ресурс
- DELETE - удалить ресурс

### Middleware Pipeline
```
Запрос → express.json() → authMiddleware → Controller → Ответ
```

---

## 🚀 Расширения (Что Добавить Дальше)

1. **Pagination** - уже есть! (limit, skip)
2. **Поиск** - добавить `GET /blogs?search=...`
3. **Теги** - категории для блогов
4. **Комментарии** - комментарии к постам
5. **Лайки** - нравится/не нравится
6. **Уведомления** - когда кто-то комментирует
7. **Email Validation** - проверка email при регистрации
8. **Reset Password** - восстановление пароля
9. **Two-Factor Auth** - двухфакторная аутентификация
10. **Refresh Tokens** - токены с длительным сроком

---

**Конец объяснения. Хорошо, что ты до конца прочитал! 🎉**
