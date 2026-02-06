# API Примеры Запросов

## 🔑 АУТЕНТИФИКАЦИЯ

### 1️⃣ POST /auth/register - Регистрация

**URL:** `http://localhost:3000/auth/register`

**Method:** POST

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "secure123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "message": "Пользователь успешно зарегистрирован",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### 2️⃣ POST /auth/login - Логин

**URL:** `http://localhost:3000/auth/login`

**Method:** POST

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "secure123"
}
```

**Response (200):**
```json
{
  "message": "Вход успешен",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**⚠️ Ошибка (401):**
```json
{
  "error": "Invalid credentials"
}
```

---

### 3️⃣ GET /me - Получить Профиль

**URL:** `http://localhost:3000/me`

**Method:** GET

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "user",
    "createdAt": "2026-02-06T10:00:00Z"
  }
}
```

---

### 4️⃣ POST /auth/logout - Логаут

**URL:** `http://localhost:3000/auth/logout`

**Method:** POST

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "message": "Вы успешно вышли из системы"
}
```

---

## 📝 БЛОГИ

### 5️⃣ POST /blogs - Создать Блог

**URL:** `http://localhost:3000/blogs`

**Method:** POST

**Headers:**
```
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Body:**
```json
{
  "title": "Моя первая статья",
  "body": "Это содержание моей статьи. Здесь я рассказываю интересные вещи о программировании и веб-разработке."
}
```

**Response (201):**
```json
{
  "message": "Блог успешно создан",
  "blogId": "507f1f77bcf86cd799439012"
}
```

---

### 6️⃣ GET /blogs - Получить Все Блоги

**URL:** `http://localhost:3000/blogs`

**Method:** GET

**Query Parameters (опционально):**
```
?limit=20&skip=0
```

**Response (200):**
```json
{
  "blogs": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Моя первая статья",
      "body": "Это содержание...",
      "author": "john@example.com",
      "authorId": "507f1f77bcf86cd799439011",
      "createdAt": "2026-02-06T10:30:00Z",
      "updatedAt": "2026-02-06T10:30:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Вторая статья",
      "body": "Ещё более интересное содержание...",
      "author": "jane@example.com",
      "authorId": "507f1f77bcf86cd799439014",
      "createdAt": "2026-02-06T11:00:00Z",
      "updatedAt": "2026-02-06T11:00:00Z"
    }
  ],
  "count": 2
}
```

---

### 7️⃣ GET /blogs/:id - Получить Один Блог

**URL:** `http://localhost:3000/blogs/507f1f77bcf86cd799439012`

**Method:** GET

**Response (200):**
```json
{
  "blog": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Моя первая статья",
    "body": "Это содержание моей статьи...",
    "author": "john@example.com",
    "authorId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-02-06T10:30:00Z",
    "updatedAt": "2026-02-06T10:30:00Z"
  }
}
```

---

### 8️⃣ PUT /blogs/:id - Обновить Блог

**URL:** `http://localhost:3000/blogs/507f1f77bcf86cd799439012`

**Method:** PUT

**Headers:**
```
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Body:**
```json
{
  "title": "Обновленная статья",
  "body": "Новое содержание с улучшениями и исправлениями. Это намного лучше, чем было раньше!"
}
```

**Response (200):**
```json
{
  "message": "Блог успешно обновлён"
}
```

**⚠️ Ошибка (403) - Не автор:**
```json
{
  "error": "Доступ запрещён. Только автор или админ может редактировать"
}
```

---

### 9️⃣ DELETE /blogs/:id - Удалить Блог

**URL:** `http://localhost:3000/blogs/507f1f77bcf86cd799439012`

**Method:** DELETE

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
  "message": "Блог успешно удалён"
}
```

**⚠️ Ошибка (403) - Не автор:**
```json
{
  "error": "Доступ запрещён. Только автор или админ может удалить"
}
```

---

## 🧪 ПОЛНЫЙ СЦЕНАРИЙ ТЕСТИРОВАНИЯ

### Шаг 1: Зарегистрируй пользователя
```bash
POST /auth/register
{
  "email": "test@example.com",
  "password": "test123456",
  "name": "Test User"
}
```
Сохрани токен из ответа → `YOUR_TOKEN`

### Шаг 2: Получи профиль
```bash
GET /me
Headers: Authorization: Bearer YOUR_TOKEN
```

### Шаг 3: Создай блог
```bash
POST /blogs
Headers: Authorization: Bearer YOUR_TOKEN
{
  "title": "Моя дебютная статья",
  "body": "Это огромная и длинная статья с интересным содержанием, которое должно быть минимум 10 символов"
}
```
Сохрани blogId из ответа

### Шаг 4: Получи всё блоги
```bash
GET /blogs
```

### Шаг 5: Получи свой блог
```bash
GET /blogs/{blogId}
```

### Шаг 6: Обнови свой блог
```bash
PUT /blogs/{blogId}
Headers: Authorization: Bearer YOUR_TOKEN
{
  "title": "Обновленный заголовок",
  "body": "Тоже очень длинное и интересное содержание! Больше чем было раньше"
}
```

### Шаг 7: Удали свой блог
```bash
DELETE /blogs/{blogId}
Headers: Authorization: Bearer YOUR_TOKEN
```

---

## 🔐 КОДЫ ОШИБОК

| Код | Значение | Пример |
|-----|----------|--------|
| 400 | Bad Request | Неправильные данные |
| 401 | Unauthorized | Нет токена или токен истёк |
| 403 | Forbidden | Недостаточно прав |
| 404 | Not Found | Блог не существует |
| 409 | Conflict | Email уже используется |
| 429 | Too Many Requests | Слишком много попыток логина |
| 500 | Server Error | Ошибка сервера |

---

## 💡 СОВЕТЫ

1. **Сохраняй токены** - они действуют 24 часа
2. **Используй Postman** - удобнее тестировать
3. **Проверь заголовки** - Authorization: Bearer обязателен
4. **MongoDB ID** - скопируй из ответа для PUT/DELETE
5. **Пароль минимум 6 символов** - при регистрации
