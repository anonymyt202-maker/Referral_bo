# Grand School — Ta'lim boshqaruv tizimi

Monorepo: React (Vite) + Express + MySQL. Bitta Railway service ichida ishlaydi
(Express production'da `client/dist`ni serve qiladi). Telegram bot faqat kirish
nuqtasi — webapp linkni yuboradi, barcha logika webappda ishlaydi.

## 1) Papka tuzilishi

```
grand-school/
├── server/       # Express backend
├── client/       # React (Vite) frontend
├── Dockerfile
└── railway.json
```

## 2) Environment o'zgaruvchilari (Railway → Variables)

**MUHIM: Barchasi bitta Railway loyihasi (bitta environment) ichida bo'ladi.**
Railway'da "MySQL" plugin qo'shsang, u alohida environment emas — xuddi shu
loyiha ichida qo'shimcha service sifatida qo'shiladi va o'zi avtomatik ravishda
quyidagi variable'larni beradi:

```
MYSQLHOST, MYSQLPORT, MYSQLUSER, MYSQLPASSWORD, MYSQLDATABASE
```

Kod shu nomlarni **avtomatik o'zi topib ishlatadi** (`server/src/config/db.js`),
hech narsa qo'lda o'zgartirish shart emas. Agar Railway MySQL o'rniga
`MYSQL_URL` yoki `DATABASE_URL` (to'liq connection string) bersa, ular ham
avtomatik qo'llab-quvvatlanadi.

Backend service uchun qo'shimcha kiritishing kerak bo'lgan variable'lar:

```
JWT_SECRET=uzun-tasodifiy-maxfiy-kalit
BOT_TOKEN=BotFather'dan olingan token
WEBAPP_URL=https://sizning-domen.up.railway.app
SEED_ADMIN_LOGIN=admin
SEED_ADMIN_PASSWORD=admin123
TZ=Asia/Tashkent
```

`PORT` ni odatda Railway o'zi avtomatik beradi — qo'lda kiritish shart emas.

## 3) GitHub push qadamlari

```bash
cd grand-school
git init
git add .
git commit -m "Grand School: initial full project"
git branch -M main
git remote add origin https://github.com/<username>/grand-school.git
git push -u origin main
```

## 4) Railway deployment qadamlari

1. Railway'da **New Project → Deploy from GitHub repo** tanlang, shu repo'ni bog'lang.
2. Xuddi shu loyiha ichida **+ New → Database → MySQL** qo'shing
   (bu alohida environment emas — bitta loyiha ichidagi qo'shimcha service).
   Backend service'ning Variables bo'limida MySQL o'zgaruvchilarini
   **Reference** orqali ulang (masalan `${{MySQL.MYSQLHOST}}` va h.k.),
   yoki Railway ba'zida buni avtomatik taklif qiladi.
3. Backend service'ga qolgan environment variable'larni kiriting
   (`JWT_SECRET`, `BOT_TOKEN`, `WEBAPP_URL`, va h.k. — yuqoridagi ro'yxatga qarang).
4. Deploy qiling. **Jadvallar va admin foydalanuvchi avtomatik yaratiladi** —
   server ishga tushganda o'zi tekshirib, yo'q bo'lsa yaratadi
   (`server/src/utils/autoMigrate.js`). Qo'lda `npm run seed` ishga
   tushirish shart emas.
5. Railway avtomatik domen beradi (masalan `grand-school.up.railway.app`).
   Shu domenni `WEBAPP_URL` ga yozing va qayta deploy qiling.
6. @BotFather'da botingizga **Menu Button** yoki `/setmenubutton` orqali
   shu WEBAPP_URL'ni bog'lang (ixtiyoriy, chunki bot ichida ham webApp tugma yuboriladi).
7. Deploy loglarida `[auto-migrate] Admin yaratildi -> login: admin / parol: admin123`
   qatorini ko'rasan — shu login/parol bilan birinchi marta kirasan.

## 5) Ishga tushirish (lokal test uchun)

```bash
npm run install:all
cp server/.env.example server/.env   # va qiymatlarni to'ldiring
npm run seed
npm run dev:server     # backend :5000
npm run dev:client     # frontend :5173 (proxy orqali /api ni :5000 ga yo'naltiradi)
```

## 6) API endpointlar ro'yxati (qisqacha)

```
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/change-password

POST   /api/admin/users              (admin)
GET    /api/admin/users?role=...     (admin)
PUT    /api/admin/users/:id          (admin)
DELETE /api/admin/users/:id          (admin)
POST   /api/admin/users/:id/reset-password (admin)
POST   /api/admin/users/link-parent  (admin)

GET    /api/students                 (admin)
GET    /api/students/mine            (teacher)
GET    /api/students/me              (student)
GET    /api/students/:id             (admin/teacher/parent/student - ownership tekshiriladi)
GET    /api/students/:id/overview    (admin/teacher/parent/student)
PUT    /api/students/:id             (admin)
POST   /api/students/:id/points      (admin/teacher)

GET    /api/groups                   (admin)
GET    /api/groups/mine              (teacher)
POST   /api/groups                   (admin)
PUT    /api/groups/:id               (admin)
DELETE /api/groups/:id               (admin)
GET    /api/groups/:id/students      (admin/teacher)
GET    /api/groups/subjects/all
POST   /api/groups/subjects          (admin)
POST   /api/groups/teacher-subject   (admin)

POST   /api/attendance               (teacher/admin)
POST   /api/attendance/bulk          (teacher/admin)
GET    /api/attendance/group?group_id=&date=
GET    /api/attendance/student/:studentId

POST   /api/payments                 (admin)
POST   /api/payments/:id/mark-paid   (admin)
GET    /api/payments                 (admin)
GET    /api/payments/student/:studentId

POST   /api/homework                 (teacher/admin)
GET    /api/homework/group/:groupId
GET    /api/homework/student/:studentId
PUT    /api/homework/submission/:submissionId

POST   /api/exams                    (teacher/admin)
GET    /api/exams/group/:groupId
POST   /api/exams/:examId/result
GET    /api/exams/:examId/results
GET    /api/exams/student/:studentId

POST   /api/misc/announcements       (admin)
GET    /api/misc/announcements
POST   /api/misc/comments            (teacher)
GET    /api/misc/comments/:studentId
POST   /api/misc/leads               (admin)
GET    /api/misc/leads               (admin)
PUT    /api/misc/leads/:id/status    (admin)
POST   /api/misc/materials           (teacher/admin)
GET    /api/misc/materials/:groupId
GET    /api/misc/notifications
PUT    /api/misc/notifications/:id/read
GET    /api/misc/leaderboard
GET    /api/misc/my-children         (parent)

GET    /api/reports/overview         (admin)
```

## 7) Rol permission matritsasi (qisqacha)

| Modul | Admin | Teacher | Parent | Student |
|---|---|---|---|---|
| Foydalanuvchi yaratish | ✅ | ❌ | ❌ | ❌ |
| O'quvchilar ro'yxati (hammasi) | ✅ | faqat o'ziniki | faqat farzandi | faqat o'zi |
| Davomat belgilash | ✅ | ✅ (o'z guruhi) | ❌ | ❌ |
| Ball berish | ✅ | ✅ (o'z o'quvchisi) | ❌ | ❌ |
| To'lov yaratish/tasdiqlash | ✅ | ❌ | ko'rish | ko'rish |
| E'lon yaratish | ✅ | ❌ | ko'rish | ko'rish |
| Lead CRM | ✅ | ❌ | ❌ | ❌ |
| Hisobotlar | ✅ | ❌ | ❌ | ❌ |

## 8) Login xatti-harakati

- Login topilmasa yoki parol noto'g'ri bo'lsa: har doim bitta xabar —
  **"Login yoki parol xato"** (qaysi qismi xato ekani oshkor qilinmaydi).
- Har bir himoyalangan endpoint JWT + rol + (student uchun) egalik
  tekshiruvidan o'tadi (`middleware/ownership.js`).

## 9) Telegram bot oqimi

- `/start` yoki `/login` → bot foydalanuvchiga **webApp tugma** yuboradi
  (`Markup.button.webApp`), bu `WEBAPP_URL`ni ochadi.
- Webapp ichida `Telegram.WebApp.ready()/expand()` chaqiriladi (App.jsx).
- Webapp login sahifasi barcha holatda bir xil — login/parol so'raydi
  (Telegram initData orqali avtomatik login qilish talab qilinmagan, chunki
  talabda "login/parol admin beradi" deyilgan; xohlasangiz keyingi bosqichda
  Telegram initData orqali avtomatik bog'lash qo'shish mumkin).
- Brauzerda to'g'ridan-to'g'ri domenga kirilsa — xuddi shu login sahifasi ochiladi.

## 10) Keyingi qo'shilishi mumkin bo'lgan narsalar

- SMS integratsiyasi (Eskiz.uz yoki shunga o'xshash) — hozircha struktura
  `notifications` jadvali va `notification.service.js` orqali tayyor,
  faqat SMS provayder qo'shish kerak.
- Fayl/rasm yuklash uchun real storage (hozircha `materials.file_url`
  string sifatida saqlanadi — S3/Railway volume yoki boshqa storage
  ulash mumkin).
