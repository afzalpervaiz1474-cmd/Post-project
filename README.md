# 🚀 Full Stack Docker Project

A complete Full Stack application built with:

- ⚛️ React (Frontend)
- 🟢 Node.js + Express.js (Backend)
- 🍃 MongoDB
- 🐳 Docker
- 🐳 Docker Compose

---

# 📂 Project Structure

```
My_Project/
│
├── Backend/
│   ├── Dockerfile
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── project-backend/
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── src/
│
├── docker-compose.yml
└── README.md
```

---

# 🛠 Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- ImageKit
- CORS
- dotenv
- Docker
- Docker Compose

---

# 🐳 Docker Setup

This project uses:

- Dockerfile (Frontend)
- Dockerfile (Backend)
- docker-compose.yml

Docker Compose automatically starts:

- MongoDB
- Backend
- Frontend

No need to install MongoDB manually.

---

# ⚙️ Installation

Clone the repository

```bash
git clone <repository-url>
```

Go inside project

```bash
cd My_Project
```

---

# ▶️ Run Project with Docker

Build and start everything

```bash
docker compose up --build
```

Run in background

```bash
docker compose up -d --build
```

Stop containers

```bash
docker compose down
```

View running containers

```bash
docker ps
```

---

# 🌐 Project URLs

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:3000
```

MongoDB

```
mongodb://mongo:27017
```

---

# 📦 Backend Packages

- express
- mongoose
- multer
- cors
- dotenv
- imagekit

These packages are installed automatically when Docker builds the Backend image.

---

# 🔐 Environment Variable

Backend uses:

```
Backend/.env
```

Example

```env
MONGO_URI=mongodb://mongo:27017/Afzal
PORT=3000
```

---

# 💻 Run Without Docker

Backend

```bash
cd Backend
npm install
npm start
```

Frontend

```bash
cd frontend/project-backend
npm install
npm run dev
```

---

# 📌 Useful Docker Commands

Build

```bash
docker compose build
```

Start

```bash
docker compose up
```

Stop

```bash
docker compose down
```

Logs

```bash
docker compose logs
```

Backend Logs

```bash
docker compose logs backend
```

Frontend Logs

```bash
docker compose logs frontend
```

MongoDB Logs

```bash
docker compose logs mongo
```

---

# 📖 Features

✅ Dockerized Frontend

✅ Dockerized Backend

✅ Dockerized MongoDB

✅ Automatic Dependency Installation

✅ Automatic MongoDB Setup

✅ Easy Project Setup

✅ One Command Deployment

---

# 👨‍💻 Developed By

**Afzal**

Full Stack Developer
