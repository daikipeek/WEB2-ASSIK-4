# 📦 ПОЛНАЯ ДОКУМЕНТАЦИЯ ПРОЕКТА

## 🎯 Что Это?

**Secure RESTful Blogging API** - полностью готовый учебный проект для Node.js, Express и MongoDB с полной безопасностью, аутентификацией и CRUD операциями.

---

## 📂 ФАЙЛОВАЯ СТРУКТУРА

```
assik5/
│
├─ 📄 README.md                  ← НАЧНИ ОТСЮДА! Полная документация API
├─ 📄 SETUP.md                   ← Быстрый старт (3 способа запуска)
├─ 📄 API-EXAMPLES.md            ← Примеры запросов для каждого эндпоинта
├─ 📄 ARCHITECTURE.md            ← Объяснение как всё работает
│
├─ 📄 package.json               ← Зависимости (express, mongodb, jwt, bcrypt)
├─ 📄 .env                       ← Переменные окружения (заполнено)
├─ 📄 .env.example               ← Пример переменных (скопируй в .env)
│
├─ 🐳 Dockerfile                 ← Docker образ для API
├─ 🐳 docker-compose.yml         ← Docker для API + MongoDB
│
└─ 📁 src/                       ← ИСХОДНЫЙ КОД
   │
   ├─ server.js                  ← ЗАПУСК (npm start) - точка входа
   ├─ app.js                     ← Express приложение, middleware, маршруты
   │
   ├─ 📁 utils/
   │  └─ db.js                   ← Подключение к MongoDB
   │
   ├─ 📁 models/                 ← Работа с БД (find, insert, update, delete)
   │  ├─ user.model.js           ← Функции для пользователей
   │  └─ blog.model.js           ← Функции для блогов
   │
   ├─ 📁 controllers/            ← Бизнес-логика (что делают эндпоинты)
   │  ├─ auth.controller.js      ← Регистрация, логин, профиль
   │  └─ blog.controller.js      ← CRUD для блогов
   │
   ├─ 📁 middleware/             ← Проверки перед контроллером
   │  ├─ auth.middleware.js      ← Проверка JWT токена
   │  ├─ role.middleware.js      ← Проверка прав доступа
   │  └─ rateLimit.middleware.js ← Rate limiting для логина/регистрации
   │
   └─ 📁 routes/                 ← Маршруты (endpoints)
      ├─ auth.routes.js          ← /auth/register, /auth/login, /me
      └─ blog.routes.js          ← GET/POST/PUT/DELETE /blogs
```

---

## 📋 ЧТО РЕАЛИЗОВАНО

✅ **Аутентификация**
- POST /auth/register - регистрация нового пользователя
- POST /auth/login - вход в систему (МАКСИМУМ 5 попыток за 15 минут)
- POST /auth/logout - выход
- GET /me - получить профиль текущего пользователя

✅ **CRUD Блоги**
- POST /blogs - создать новый пост (только авторизованный)
- GET /blogs - получить все посты (пагинация доступна)
- GET /blogs/:id - получить один пост
- PUT /blogs/:id - обновить пост (только автор или админ)
- DELETE /blogs/:id - удалить пост (только автор или админ)

✅ **Безопасность**
- JWT токены (24 часа действия)
- Bcrypt хеширование паролей
- Rate limiting для логина/регистрации
- Валидация всех входных данных
- Правильные HTTP коды (400, 401, 403, 404, 500)
- Ошибки MongoDB НЕ показываются пользователю

✅ **DevOps**
- Docker образ для приложения
- Docker Compose для API + MongoDB
- .env для локальной разработки

---

## 🚀 БЫСТРЫЙ СТАРТ

### Вариант 1: Локальный запуск (требует MongoDB)

```bash
npm install          # Установи зависимости
npm start           # Запусти сервер на localhost:3000
```

### Вариант 2: Docker (рекомендуется)

```bash
docker-compose up   # API + MongoDB готовы на localhost:3000
```

---

## 🔍 ОПИСАНИЕ КАЖДОГО ФАЙЛА

### `src/server.js` (Точка входа)
**ЧТО ДЕЛАЕТ:** Загружает конфиг, подключается к MongoDB, запускает Express сервер на порту 3000

```
1. require('dotenv').config() - загружает .env переменные
2. connectDB() - подключается к MongoDB
3. app.listen(3000) - слушает на порту 3000
```

---

### `src/app.js` (Express приложение)
**ЧТО ДЕЛАЕТ:** Создает и настраивает Express app, подключает middleware и маршруты

**Middleware:** 
- express.json() - парсить JSON в теле запроса
- express.urlencoded() - парсить URL-encoded данные

**Маршруты:**
- /auth - аутентификация
- /blogs - блоги

---

### `src/utils/db.js` (MongoDB подключение)
**ЧТО ДЕЛАЕТ:** Подключается к MongoDB и экспортирует функции для работы с БД

**Функции:**
- `connectDB()` - подключиться к MongoDB
- `getDB()` - получить БД объект
- `disconnectDB()` - отключиться

---

### `src/models/user.model.js` (Пользователи)
**ЧТО ДЕЛАЕТ:** Работает с коллекцией `users` в MongoDB

**Функции:**
- `create(userData)` - создать нового пользователя (с хешированием пароля)
- `findByEmail(email)` - найти пользователя по email
- `findById(id)` - найти пользователя по ID
- `verifyPassword(plainPassword, hashedPassword)` - проверить пароль

---

### `src/models/blog.model.js` (Блоги)
**ЧТО ДЕЛАЕТ:** Работает с коллекцией `blogs` в MongoDB

**Функции:**
- `create(blogData)` - создать новый пост
- `findAll(limit, skip)` - получить все посты (с пагинацией)
- `findById(id)` - получить пост по ID
- `updateById(id, updateData)` - обновить пост
- `deleteById(id)` - удалить пост
- `findByAuthorId(authorId)` - получить посты автора

---

### `src/controllers/auth.controller.js` (Аутентификация)
**ЧТО ДЕЛАЕТ:** Логика для регистрации, логина, логаута и профиля

**Функции:**
- `register(req, res)` - регистрация (валидирует, хеширует, создает JWT)
- `login(req, res)` - логин (проверяет пароль, создает JWT)
- `logout(req, res)` - логаут (просто возвращает сообщение)
- `getProfile(req, res)` - получить профиль текущего пользователя

**Практику:** Всегда используется "Invalid credentials" при ошибке логина!

---

### `src/controllers/blog.controller.js` (CRUD блогов)
**ЧТО ДЕЛАЕТ:** Логика для создания, чтения, обновления, удаления блогов

**Функции:**
- `createBlog(req, res)` - создать пост (валидирует title и body)
- `getAllBlogs(req, res)` - получить все посты
- `getBlogById(req, res)` - получить один пост
- `updateBlog(req, res)` - обновить пост (проверяет права доступа)
- `deleteBlog(req, res)` - удалить пост (проверяет права доступа)

**Проверки:**
- Title минимум 3 символа
- Body минимум 10 символов
- Только автор или админ может редактировать/удалять

---

### `src/middleware/auth.middleware.js` (Проверка токена)
**ЧТО ДЕЛАЕТ:** Проверяет JWT токен и добавляет пользователя в req.user

```javascript
// Получает токен из Authorization: Bearer <token>
// Проверяет подпись с JWT_SECRET
// Если валидный - добавляет в req.user
// Если невалидный - возвращает 401
```

---

### `src/middleware/role.middleware.js` (Проверка прав)
**ЧТО ДЕЛАЕТ:** Проверяет, может ли пользователь редактировать/удалять пост

```javascript
// Админ может делать всё
// Обычный пользователь может только свои посты
// Иначе возвращает 403
```

---

### `src/middleware/rateLimit.middleware.js` (Rate limiting)
**ЧТО ДЕЛАЕТ:** Ограничивает количество попыток логина/регистрации

```javascript
// Максимум 5 попыток за 15 минут с одного IP
// Защита от brute-force атак
```

---

### `src/routes/auth.routes.js` (Маршруты аутентификации)
**ЧТО ДЕЛАЕТ:** Определяет эндпоинты для регистрации, логина, логаута, профиля

```javascript
POST   /auth/register  ← authLimiter, register()
POST   /auth/login     ← authLimiter, login()
POST   /auth/logout    ← authMiddleware, logout()
GET    /me             ← authMiddleware, getProfile()
```

---

### `src/routes/blog.routes.js` (Маршруты блогов)
**ЧТО ДЕЛАЕТ:** Определяет эндпоинты для CRUD блогов

```javascript
POST   /blogs          ← authMiddleware, createBlog()
GET    /blogs          ← getAllBlogs()
GET    /blogs/:id      ← getBlogById()
PUT    /blogs/:id      ← authMiddleware, updateBlog()
DELETE /blogs/:id      ← authMiddleware, deleteBlog()
```

---

### `.env` (Переменные окружения - ЗАПОЛНЕНО)
**ЧТО ДЕЛАЕТ:** Хранит конфигурацию для локального запуска

```env
PORT=3000                                    # Какой порт слушать
MONGODB_URI=mongodb://localhost:27017/blog_db # Где MongoDB
JWT_SECRET=your-secret-key-change-in-production # Ключ для JWT
```

---

### `.env.example` (Пример переменных)
**ЧТО ДЕЛАЕТ:** Пример .env файла (используй как шаблон)

```
Скопируй в .env и заполни свои значения!
```

---

### `package.json` (Зависимости)
**ЧТО ДЕЛАЕТ:** Список всех npm пакетов и скрипты

**Зависимости:**
- `express` - веб-фреймворк
- `mongodb` - драйвер БД
- `bcryptjs` - хеширование паролей
- `jsonwebtoken` - JWT токены
- `express-rate-limit` - rate limiting
- `dotenv` - загрузка .env

**Скрипты:**
- `npm start` - запуск в продакшене
- `npm run dev` - запуск в режиме разработки (с nodemon)

---

### `Dockerfile` (Docker образ)
**ЧТО ДЕЛАЕТ:** Инструкция для создания Docker образа приложения

```dockerfile
FROM node:18-alpine     # Используем Node.js 18
WORKDIR /app            # Рабочая папка в контейнере
COPY package*.json .    # Копируем package.json
RUN npm install         # Устанавливаем зависимости
COPY src ./src          # Копируем исходный код
EXPOSE 3000             # Слушаем порт 3000
CMD ["npm", "start"]    # Запускаем приложение
```

---

### `docker-compose.yml` (Docker Compose)
**ЧТО ДЕЛАЕТ:** Описание для запуска API + MongoDB вместе

```yaml
services:
  mongodb:     # MongoDB база данных
  api:         # Node.js приложение
```

**Запуск:** `docker-compose up`

---

### `README.md` (Полная документация)
**ЧТО ДЕЛАЕТ:** Подробная документация проекта с примерами всех эндпоинтов

---

### `SETUP.md` (Быстрый старт)
**ЧТО ДЕЛАЕТ:** Пошаговые инструкции по запуску (3 способа)

---

### `API-EXAMPLES.md` (Примеры запросов)
**ЧТО ДЕЛАЕТ:** Примеры всех API запросов для curl/Postman

---

### `ARCHITECTURE.md` (Объяснение архитектуры)
**ЧТО ДЕЛАЕТ:** Подробное объяснение как работает каждая часть проекта

---

## 🔐 БЕЗОПАСНОСТЬ - КАК ЭТО РАБОТАЕТ

### 1. Хеширование Паролей

```javascript
// Регистрация
const hashedPassword = await bcrypt.hash(password, 10);
// В БД сохраняется хеш, не пароль!

// Логин
const isValid = await bcrypt.compare(password, hashedPassword);
// Сравнивает пароль с хешем
```

**Результат:** Даже если кто-то украдет БД, не узнает пароли!

---

### 2. JWT Аутентификация

```javascript
// Создание
const token = jwt.sign({ id, email, role }, JWT_SECRET, { expiresIn: '24h' });

// Проверка
const decoded = jwt.verify(token, JWT_SECRET);
```

**Результат:** 
- Токен содержит данные пользователя
- Невозможно подделать без SECRET
- Автоматически истекает через 24 часа

---

### 3. Rate Limiting

```javascript
// Максимум 5 запросов за 15 минут
express-rate-limit({ max: 5, windowMs: 15 * 60 * 1000 })
```

**Результат:** Защита от автоматических попыток подбора пароля

---

### 4. Авторизация (Authorization)

```
- Пользователь может редактировать только СВОИ посты
- Админ может редактировать любые посты
- Неавторизованный пользователь не может создавать посты
```

---

### 5. Валидация Входных Данных

```javascript
// Title и body проверяют на:
- Пустую строку
- Минимальную длину (title >= 3, body >= 10)
- Неправильный тип
```

**Результат:** Защита от невалидных данных в БД

---

## 📊 ПРИМЕРЫ РАБОТЫ

### Сценарий 1: Регистрация и Логин

```bash
# 1. Регистрация
POST /auth/register
Body: { email: "john@example.com", password: "secure123", name: "John" }
Response: { token: "eyJ..." }

# 2. Логин
POST /auth/login
Body: { email: "john@example.com", password: "secure123" }
Response: { token: "eyJ..." }

# 3. Профиль
GET /me
Headers: Authorization: Bearer eyJ...
Response: { user: { id, email, name, role, createdAt } }
```

---

### Сценарий 2: Создание и Редактирование Поста

```bash
# 1. Создать пост
POST /blogs
Headers: Authorization: Bearer eyJ...
Body: { title: "My Blog", body: "Content about something interesting..." }
Response: { blogId: "507f..." }

# 2. Получить все посты (видят ВСЕ!)
GET /blogs
Response: [ { _id, title, body, author, authorId, createdAt }, ... ]

# 3. Обновить свой пост (только автор или админ)
PUT /blogs/507f...
Headers: Authorization: Bearer eyJ...
Body: { title: "Updated", body: "New content here..." }
Response: { message: "Блог успешно обновлён" }

# 4. Удалить свой пост (только автор или админ)
DELETE /blogs/507f...
Headers: Authorization: Bearer eyJ...
Response: { message: "Блог успешно удалён" }
```

---

## 🐛 РАСПРОСТРАНЁННЫЕ ОШИБКИ

1. **"Не работает логин"** → Проверь пароль минимум 6 символов
2. **"Токен не принимается"** → Проверь заголовок: `Authorization: Bearer <token>`
3. **"MongoDB connection error"** → Используй `docker-compose up`
4. **"Порт 3000 занят"** → Измени PORT в .env
5. **"npm install ошибка"** → `npm cache clean --force` потом снова install

---

## ✨ ЧТО ДАЛЬШЕ?

Когда проект готов к production:

1. **Измени JWT_SECRET** на сложный пароль
2. **Используй HTTPS** вместо HTTP
3. **Добавь логирование** (winston, morgan)
4. **Настрой CORS** для фронтенда
5. **Добавь валидацию email** (nodemailer)
6. **Закрой MongoDB** от интернета
7. **Используй переменные окружения** для всех конфигов
8. **Добавь граммы тесты** (Jest, Mocha)

---

## 🎓 УЧЕБНАЯ ЦЕННОСТЬ

**Что Ты Изучишь:**

✓ Node.js и Express - создание веб-серверов  
✓ MongoDB - работа с БД (native операции)  
✓ JWT - безопасная аутентификация  
✓ Bcrypt - хеширование паролей  
✓ Rate Limiting - защита от атак  
✓ RESTful API - проектирование API  
✓ Middleware - обработка запросов  
✓ Error Handling - обработка ошибок  
✓ Docker - контейнеризация  
✓ Environment Variables - конфигурация  

---

## 📞 СПРАВКА

| Файл | Назначение |
|------|-----------|
| server.js | Запуск приложения |
| app.js | Express конфигурация |
| db.js | MongoDB подключение |
| models/ | Работа с БД |
| controllers/ | Бизнес-логика |
| routes/ | Маршруты API |
| middleware/ | Проверки и фильтры |
| .env | Переменные окружения |
| Dockerfile | Docker образ |
| docker-compose.yml | Docker для разработки |

---

**ВСЁ ГОТОВО! Начни с README.md → SETUP.md → API-EXAMPLES.md 🎉**
