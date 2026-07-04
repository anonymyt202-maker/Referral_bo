FROM node:20-alpine

WORKDIR /app

# Root, server, client package fayllarini nusxalash (cache uchun)
COPY package.json ./
COPY server/package.json ./server/
COPY client/package.json ./client/

RUN npm install --prefix server
RUN npm install --prefix client

# Qolgan barcha fayllarni nusxalash
COPY . .

# Frontend build
RUN npm run build --prefix client

ENV NODE_ENV=production
ENV TZ=Asia/Tashkent

EXPOSE 5000

CMD ["node", "server/src/server.js"]
