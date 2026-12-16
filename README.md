# Smart Garden IoT Backend

Hệ thống backend IoT quản lý khu vườn thông minh xây dựng bằng **NestJS**, **PostgreSQL + Prisma**, **Passport JWT + RBAC**, **MQTT**, **WebSocket (Socket.IO)** và **Swagger**.

## Cài đặt nhanh

```powershell
# 1. Cài đặt thư viện
npm install

# 2. Tạo file .env từ mẫu
Copy-Item .env.example .env

# 3. Khởi động PostgreSQL bằng Docker (cổng 5433)
docker compose up -d

# 4. Chạy Prisma Migration
npx prisma migrate dev

# 5. Chạy server ở chế độ dev
npm run start:dev
```
