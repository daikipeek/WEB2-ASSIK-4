# Быстрый Старт Проекта

## 🚀 Способ 1: Локальный запуск (требует MongoDB)

### Шаг 1: Установи зависимости
```bash
npm install
```

### Шаг 2: Убедись, что MongoDB запущена
- Если MongoDB установлена локально, запусти её
- Или используй MongoDB Compass
- Или используй Способ 2 ниже

### Шаг 3: Запусти сервер
```bash
npm start
```

Твой API готов: **http://localhost:3000**

---

## 🐳 Способ 2: Docker запуск (рекомендуется)

### Требует: Docker и Docker Compose установлены

```bash
# Запусти всё (API + MongoDB)
docker-compose up

# Останови (когда закончишь тестировать)
docker-compose down
```

Твой API готов: **http://localhost:3000**

---

## 🧪 Тестируй API

### Быстрый Тест в PowerShell (Windows)

**1. Регистрация**
```powershell
$body = @{
  email = "student@test.com"
  password = "secure123"
  name = "Test Student"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/auth/register" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

**2. Логин**
```powershell
$body = @{
  email = "student@test.com"
  password = "secure123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:3000/auth/login" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

$token = ($response.Content | ConvertFrom-Json).token
echo "Твой токен: $token"
```

**3. Получить профиль**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/me" `
  -Method Get `
  -Headers @{ Authorization = "Bearer $token" }
```

**4. Создать пост**
```powershell
$body = @{
  title = "Мой первый блог"
  body = "Это интересная статья о чём-то важном и полезном"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/blogs" `
  -Method Post `
  -ContentType "application/json" `
  -Headers @{ Authorization = "Bearer $token" } `
  -Body $body
```

**5. Получить все посты**
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/blogs" -Method Get
```

---

## 📋 Всё Работает? ✓

Если видишь JSON ответы - API РАБОТАЕТ!

Для полной документации смотри [README.md](README.md)

---

## ⚙️ Что Где?

- **API логика**: `src/controllers/`
- **Маршруты**: `src/routes/`
- **БД модели**: `src/models/`
- **Безопасность**: `src/middleware/`
- **Главное приложение**: `src/app.js`
- **Запуск сервера**: `src/server.js`

---

## 🆘 Проблемы?

**"MongoDB подключение ошибка"**
→ Используй Docker Compose

**"Порт 3000 уже занят"**
→ Измени PORT в .env или закрой другое приложение

**"npm install ошибка"**
→ Попробуй: `npm cache clean --force` потом `npm install` снова
