<div align="center">

# 🛡️ Aegis

### Secure User Authentication System

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

A full-stack enterprise-grade authentication system with secure login, registration, JWT session management, and role-based access control — built with React + TypeScript, Node.js + Express, and MySQL.

</div>

---

## ✨ Features

- 🔐 **Secure Registration** — Full name, email, username & password with bcrypt hashing (salt rounds: 10)
- 🔑 **JWT Authentication** — Signed tokens with configurable expiry, stored in localStorage
- 🛡️ **Protected Routes** — Frontend `PrivateRoute` component blocks unauthenticated access
- 👤 **Role-Based Access Control** — `admin` and `user` roles with middleware enforcement
- ✅ **Form Validation** — Client-side field validation with inline error messages
- 👁️ **Password Visibility Toggle** — Show/hide password on both Login and Register
- 🎨 **Custom Design System** — Work Sans font, primary `#4F46E5`, secondary `#0D9488`
- 📱 **Responsive Layout** — Split-panel Register, centered card Login

---

## 🖥️ Screenshots

| Login | Register |
|-------|----------|
| Centered card with username/password fields, remember me, SSO buttons | Split-panel with hero left panel and registration form |

---

## 🗂️ Project Structure

```
aegis/
├── backend/
│   ├── config/
│   │   └── db.js               # MySQL connection pool
│   ├── middleware/
│   │   └── verifyToken.js      # JWT auth + role middleware
│   ├── routes/
│   │   └── auth.js             # Register, Login, /me endpoints
│   ├── .env                    # Environment variables
│   ├── package.json
│   ├── schema.sql              # MySQL database schema
│   └── server.js               # Express app entry point
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── auth.ts         # Typed API helper functions
    │   ├── components/
    │   │   └── PrivateRoute.tsx # Route guard component
    │   ├── context/
    │   │   └── AuthContext.tsx  # Global auth state (React Context)
    │   ├── pages/
    │   │   ├── Login.tsx        # Login page
    │   │   ├── Register.tsx     # Register page
    │   │   └── Dashboard.tsx    # Protected dashboard
    │   ├── App.tsx              # Routes configuration
    │   └── main.tsx             # React entry point
    ├── index.html
    ├── vite.config.ts           # Vite + proxy config
    └── package.json
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Routing | React Router DOM v6 |
| Styling | Inline styles with custom design tokens |
| Backend | Node.js, Express.js |
| Database | MySQL 8 with `mysql2` |
| Auth | JWT (`jsonwebtoken`) + bcrypt (`bcryptjs`) |
| Dev Tool | Nodemon, Vite Proxy |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MySQL 8.0+
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/aegis.git
cd aegis
```

### 2. Set Up the Database

Open MySQL and run:

```sql
CREATE DATABASE aegis;
USE aegis;
source backend/schema.sql
```

Or paste the schema directly:

```sql
CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  full_name  VARCHAR(100)         NOT NULL,
  email      VARCHAR(150)         NOT NULL UNIQUE,
  username   VARCHAR(80)          NOT NULL UNIQUE,
  password   VARCHAR(255)         NOT NULL,
  role       ENUM('admin','user') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP            DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure Environment Variables

Open `backend/.env` and fill in your values:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=aegis
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

### 4. Start the Backend

```bash
cd backend
npm install
node server.js
```

You should see:
```
Aegis backend running on port 5000
```

### 5. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Create a new user account | ❌ |
| POST | `/api/auth/login` | Login and receive JWT token | ❌ |
| GET | `/api/auth/me` | Get current authenticated user | ✅ |
| GET | `/api/health` | Backend health check | ❌ |

### Request Examples

**Register**
```json
POST /api/auth/register
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "password": "secret123"
}
```

**Login**
```json
POST /api/auth/login
{
  "username": "johndoe",
  "password": "secret123"
}
```

**Response**
```json
{
  "message": "Login successful.",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "role": "user"
  }
}
```

---

## 🔒 Security Implementation

- Passwords hashed with **bcryptjs** (10 salt rounds) — never stored in plain text
- **JWT tokens** signed with a secret key and expire after 7 days
- `verifyToken` middleware protects all private routes on the backend
- `PrivateRoute` component on the frontend redirects unauthenticated users to `/login`
- Role-based middleware (`requireRole`) supports `admin` / `user` access levels
- CORS configured to only allow requests from `http://localhost:5173`

---

## 🛣️ Frontend Routes

| Path | Component | Protected |
|------|-----------|-----------|
| `/login` | `Login.tsx` | ❌ |
| `/register` | `Register.tsx` | ❌ |
| `/dashboard` | `Dashboard.tsx` | ✅ |
| `*` | Redirects to `/login` | — |

---

## 📌 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `yourpassword` |
| `DB_NAME` | Database name | `aegis` |
| `JWT_SECRET` | Secret key for signing tokens | `supersecretkey` |
| `JWT_EXPIRES_IN` | Token expiry duration | `7d` |

---

## 🧑‍💻 Author

**Naren** — Internship Project, 2026

---

<div align="center">
  <sub>Built with ❤️ using React, Node.js, and MySQL</sub>
</div>
