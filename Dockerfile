# File: Dockerfile
# Docker образ для Node.js API приложения

FROM node:18-alpine

# Рабочая директория в контейнере
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Установим зависимости
RUN npm install

# Копируем весь код приложения
COPY src ./src

# Экспортируем порт
EXPOSE 3000

# Команда запуска приложения
CMD ["npm", "start"]
