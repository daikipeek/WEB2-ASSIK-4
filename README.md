# Secure RESTful Blogging API with Node.js and MongoDB

Учебный проект для Assignment 4. Полностью готовый API для блога с аутентификацией, авторизацией и CRUD операциями.

## 🚀 Быстрый старт

### Требования
- Node.js (v18 или выше)
- MongoDB (локально или Docker)
- npm

### Установка

1. **Клонируй или скачай проект**
```bash
cd assik5
```

2. **Установи зависимости**
```bash
npm install
```

3. **Создай .env файл** (скопируй из .env.example)
```bash
cp .env.example .env
```

4. **Запусти MongoDB** (если локально)
```bash
# На Windows (если установлен MongoDB)
# или используй MongoDB Compass или Docker
```

5. **Запусти сервер**
```bash
# Обычный запуск
npm start

# Для разработки с автоперезагрузкой (требует nodemon)
npm run dev
```

Сервер запустится на `http://localhost:3000`

---

## 🐳 Запуск с Docker

### Требует наличие Docker и Docker Compose

```bash
# Запуск API + MongoDB вместе
docker-compose up

# Останавливает контейнеры
docker-compose down
```

После этого:
- API доступен на `http://localhost:3000`
- MongoDB доступна на `localhost:27017`

---

## 📋 Переменные окружения (.env)

```env
# Порт сервера
PORT=3000

# MongoDB подключение
MONGODB_URI=mongodb://localhost:27017/blog_db

# JWT Secret (ИЗМЕНИ НА PRODUCTION!)
JWT_SECRET=your-secret-key-change-in-production
```

---

## 🔐 Аутентификация

API использует **JWT токены** в заголовке `Authorization`:

```bash
Authorization: Bearer <your-token>
```

---

## 📚 API Эндпоинты

### 🔑 АУТЕНТИФИКАЦИЯ (`/auth`)

#### 1. **POST /auth/register** - Регистрация
Создает нового пользователя.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "message": "Пользователь успешно зарегистрирован",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Ошибки:**
- 400: Email и пароль обязательны
- 400: Пароль должен быть минимум 6 символов
- 409: Email уже используется

---

#### 2. **POST /auth/login** - Логин
Вход в систему.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Вход успешен",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Ошибки:**
- 401: Invalid credentials (ВСЕГДА одинаковое сообщение для безопасности)
- 429: Слишком много попыток (rate limiting: 5 попыток за 15 минут)

---

#### 3. **POST /auth/logout** - Логаут
Выход из системы (требует токена).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Вы успешно вышли из системы"
}
```

---

#### 4. **GET /me** - Профиль
Получить данные текущего пользователя (требует токена).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user",
    "createdAt": "2026-02-06T10:00:00Z"
  }
}
```

**Ошибки:**
- 401: Невалидный или истекший токен
- 404: Пользователь не найден

---

### 📝 БЛОГИ (`/blogs`)

#### 1. **POST /blogs** - Создать блог
Создает новый пост (требует авторизации).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "My First Post",
  "body": "This is an interesting article about something cool and important"
}
```

**Response (201):**
```json
{
  "message": "Блог успешно создан",
  "blogId": "507f1f77bcf86cd799439012"
}
```

**Ошибки:**
- 400: Title и body обязательны
- 400: Title должен быть минимум 3 символов
- 400: Body должен быть минимум 10 символов
- 401: Токен не предоставлен

---

#### 2. **GET /blogs** - Получить ВСЕ блоги
Получить список всех постов (без авторизации). Поддерживает пагинацию.

**Query Parameters:**
- `limit` (default: 10) - количество постов
- `skip` (default: 0) - пропустить постов

**Request:**
```bash
GET /blogs?limit=20&skip=0
```

**Response (200):**
```json
{
  "blogs": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "My First Post",
      "body": "Article content here...",
      "author": "user@example.com",
      "authorId": "507f1f77bcf86cd799439011",
      "createdAt": "2026-02-06T10:00:00Z",
      "updatedAt": "2026-02-06T10:00:00Z"
    }
  ],
  "count": 1
}
```

---

#### 3. **GET /blogs/:id** - Получить один блог
Получить пост по ID (без авторизации).

**Request:**
```bash
GET /blogs/507f1f77bcf86cd799439012
```

**Response (200):**
```json
{
  "blog": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "My First Post",
    "body": "Article content here...",
    "author": "user@example.com",
    "authorId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-02-06T10:00:00Z",
    "updatedAt": "2026-02-06T10:00:00Z"
  }
}
```

**Ошибки:**
- 404: Блог не найден

---

#### 4. **PUT /blogs/:id** - Обновить блог
Редактирует пост. Может только автор или админ (требует авторизации).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "Updated Title",
  "body": "Updated content with more details and information"
}
```

**Response (200):**
```json
{
  "message": "Блог успешно обновлён"
}
```

**Ошибки:**
- 400: Title и body обязательны
- 401: Токен не предоставлен
- 403: Доступ запрещён. Только автор или админ
- 404: Блог не найден

---

#### 5. **DELETE /blogs/:id** - Удалить блог
Удаляет пост. Может только автор или админ (требует авторизации).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Блог успешно удалён"
}
```

**Ошибки:**
- 401: Токен не предоставлен
- 403: Доступ запрещён. Только автор или админ
- 404: Блог не найден

---

## 🔒 Безопасность

### 1. **JWT Аутентификация**
- Все защищённые эндпоинты требуют действительный JWT токен
- Токены действуют 24 часа
- Токеныпередаются в заголовке `Authorization: Bearer <token>`

### 2. **Bcrypt Хеширование Паролей**
- Все пароли хешируются с использованием bcryptjs (10 раундов)
- Пароли никогда не хранятся в открытом виде
- При логине пароль никогда не возвращается

### 3. **Rate Limiting**
- На `/auth/login` и `/auth/register` установлен rate limit
- Максимум 5 попыток за 15 минут с одного IP адреса
- Защита от brute-force атак

### 4. **Авторизация (Authorization)**
- Пользователи могут редактировать/удалять только свои посты
- Админы могут редактировать/удалять любые посты
- Неавторизованные пользователи не могут создавать посты

### 5. **Валидация**
- Все входные данные проверяются
- Title и body проверяются на пусто и минимальную длину
- MongoDB ID проверяются перед использованием

### 6. **HTTP Статус Коды**
- 200: OK (успех)
- 201: Created (создано)
- 400: Bad Request (неправильный запрос)
- 401: Unauthorized (не авторизован)
- 403: Forbidden (доступ запрещён)
- 404: Not Found (не найдено)
- 409: Conflict (конфликт, например, email существует)
- 429: Too Many Requests (много запросов - rate limit)
- 500: Internal Server Error (ошибка сервера)

### 7. **Скрытие Ошибок**
- Ошибки MongoDB не показываются пользователю
- При ошибках возвращается общее сообщение
- На LOGIN используется ВСЕГДА одинаковое сообщение "Invalid credentials" для безопасности

---

## 📂 Структура Проекта

```
assik5/
├── src/
│   ├── routes/           # Маршруты (endpoints)
│   │   ├── auth.routes.js
│   │   └── blog.routes.js
│   ├── controllers/      # Бизнес-логика
│   │   ├── auth.controller.js
│   │   └── blog.controller.js
│   ├── models/           # Работа с БД
│   │   ├── user.model.js
│   │   └── blog.model.js
│   ├── middleware/       # Промежуточное ПО
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── rateLimit.middleware.js
│   ├── utils/
│   │   └── db.js         # Подключение к MongoDB
│   ├── app.js            # Express app
│   └── server.js         # Точка входа
├── .env.example          # Пример переменных
├── package.json          # Зависимости
├── Dockerfile            # Docker образ
├── docker-compose.yml    # Docker Compose
└── README.md             # Документация
```

---

## 💾 Данные Пользователя

### User (Пользователь)
```javascript
{
  _id: ObjectId,
  email: String,           // уникальный, lowercase
  password: String,        // хеширован bcryptjs
  name: String,
  role: String,            // 'user' или 'admin'
  createdAt: Date,
  updatedAt: Date
}
```

### Blog (Пост)
```javascript
{
  _id: ObjectId,
  title: String,           // минимум 3 символов
  body: String,            // минимум 10 символов
  author: String,          // email автора
  authorId: ObjectId,      // ID автора
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Как Тестировать API

### Способ 1: Используя curl (Linux/Mac/PowerShell)

**1. Регистрация**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

**2. Логин**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**3. Создать блог** (замени YOUR_TOKEN)
```bash
curl -X POST http://localhost:3000/blogs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "My Blog",
    "body": "This is my first blog post with some content"
  }'
```

**4. Получить все блоги**
```bash
curl http://localhost:3000/blogs
```

---

### Способ 2: Используя Postman

1. Импортируй коллекцию или создай запросы вручную
2. Для авторизации используй вкладку **Headers** и добавь:
   ```
   Authorization: Bearer <your-token>
   ```
3. При запросах с телом используй **Body** → **raw** → **JSON**

---

## 🐛 Возможные Проблемы

### "MongoDB подключение ошибка"
- Проверь, запущена ли MongoDB
- Проверь MONGODB_URI в .env
- Используй Docker Compose для простого запуска

### "Token не предоставлен"
- Убедись, что добавил заголовок `Authorization: Bearer <token>`

### "Блог не найден"
- Проверь правильность ID (должен быть валидный MongoDB ObjectId)
- Проверь, существует ли пост в БД

---

## 📖 Дополнительная Информация

- **JWT Secret**: Для продакшена измени JWT_SECRET на сложный пароль
- **Rate Limiting**: Максимум 5 попыток логина за 15 минут
- **Роли**: По умолчанию новые пользователи получают роль 'user'
- **MongoDB**: Используется native драйвер (без ORM типа Mongoose)

---

## ✅ Что Реализовано

✓ Аутентификация (регистрация, логин, логаут, профиль)  
✓ JWT токены (24 часа)  
✓ Bcrypt хеширование паролей  
✓ Rate limiting для логина/регистрации  
✓ CRUD для блогов  
✓ Авторизация (автор/админ)  
✓ Валидация входных данных  
✓ Обработка ошибок  
✓ MongoDB native операции  
✓ Docker & Docker Compose  
✓ Полная документация  

---

**Автор**: Student  
**Версия**: 1.0.0  
**Лицензия**: MIT
