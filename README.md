### `README.md`

```markdown
# ✦ BlogSpace — Blog Platform with Comments

A full-stack blogging platform where users can register, write posts,
comment, and interact with content. Built with React (Vite) on the
frontend and Node.js + Express + MongoDB on the backend.

---

## 📁 Project Structure

```
blog-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── commentController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   └── commentRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── PostCard.jsx
│   │   │   ├── CommentBox.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── EditPost.jsx
│   │   │   └── PostDetail.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
│
└── README.md

```

---

## ⚙️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18, Vite, React Router v6   |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB, Mongoose ODM             |
| Auth       | JWT (JSON Web Tokens), bcryptjs   |
| HTTP       | Axios                             |
| Dev Tools  | Nodemon, dotenv                   |

---

## ✅ Features

- 🔐 User registration and login with JWT authentication
- 📝 Create, edit, and delete blog posts
- 🏷️ Tag posts with multiple categories
- 💬 Comment on posts (add and delete)
- ♡  Like / unlike posts
- 🔍 Search posts by title or content
- 🛡️ Protected routes (only logged-in users can write/edit)
- 👤 Author-only edit and delete permissions
- 📱 Responsive layout

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) running locally
  or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string
- npm (comes with Node.js)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/blog-platform.git
cd blog-platform
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogplatform
JWT_SECRET=your_super_secret_key_here
```

Start the backend server:

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create your `.env` file inside `frontend/`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend dev server:

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🌐 API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint    | Access  | Description          |
|--------|-------------|---------|----------------------|
| POST   | /register   | Public  | Register new user    |
| POST   | /login      | Public  | Login, returns token |
| GET    | /profile    | Private | Get logged-in user   |

---

### Post Routes — `/api/posts`

| Method | Endpoint       | Access  | Description          |
|--------|----------------|---------|----------------------|
| GET    | /              | Public  | Get all posts        |
| GET    | /:id           | Public  | Get single post      |
| POST   | /              | Private | Create new post      |
| PUT    | /:id           | Private | Update post          |
| DELETE | /:id           | Private | Delete post          |
| PUT    | /:id/like      | Private | Toggle like          |

---

### Comment Routes — `/api/comments`

| Method | Endpoint       | Access  | Description             |
|--------|----------------|---------|-------------------------|
| GET    | /:postId       | Public  | Get comments for a post |
| POST   | /:postId       | Private | Add a comment           |
| DELETE | /:id           | Private | Delete own comment      |

---

## 🔑 Auth Flow

1. User registers → password hashed with **bcryptjs** → saved to MongoDB
2. User logs in → server validates password → returns **JWT token**
3. Token stored in **localStorage**
4. Every protected request sends token in header:
   ```
   Authorization: Bearer <token>
   ```
5. Backend middleware verifies token on protected routes

---

## 🗄️ Database Models

### User
```
name       String   required
email      String   required, unique
password   String   hashed
bio        String   optional
timestamps createdAt, updatedAt
```

### Post
```
title      String         required
content    String         required
tags       [String]
author     ObjectId → User
likes      [ObjectId → User]
timestamps createdAt, updatedAt
```

### Comment
```
text       String         required
post       ObjectId → Post
author     ObjectId → User
timestamps createdAt, updatedAt
```

---

## 🖥️ Pages Overview

| Route          | Page         | Access  | Description                  |
|----------------|--------------|---------|------------------------------|
| /              | Home         | Public  | Feed with search & posts     |
| /register      | Register     | Public  | Create new account           |
| /login         | Login        | Public  | Sign in to account           |
| /posts/:id     | PostDetail   | Public  | Read post + comments         |
| /create        | CreatePost   | Private | Write and publish post       |
| /edit/:id      | EditPost     | Private | Edit your own post           |

---

## 🛠️ Scripts

### Backend

```bash
npm run dev     # Start with nodemon (auto-restart)
npm start       # Start with node
```

### Frontend

```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

---

## 🔒 Environment Variables

### Backend `backend/.env`

| Variable    | Description                        | Example                              |
|-------------|------------------------------------|--------------------------------------|
| PORT        | Server port                        | 5000                                 |
| MONGO_URI   | MongoDB connection string          | mongodb://localhost:27017/blogplatform |
| JWT_SECRET  | Secret key for signing JWT tokens  | mysecretkey123                       |

### Frontend `frontend/.env`

| Variable       | Description           | Example                      |
|----------------|-----------------------|------------------------------|
| VITE_API_URL   | Backend API base URL  | http://localhost:5000/api    |

---

## 🐛 Common Issues

**MongoDB not connecting**
```bash
# Make sure MongoDB is running
mongod
# Or start the service
sudo systemctl start mongod
```

**CORS error in browser**
Make sure the backend has `cors()` middleware enabled in `server.js`.
It is already included by default in this project.

**JWT token not working**
Check that `JWT_SECRET` in `backend/.env` is set and not empty.
Make sure the frontend is sending the token as `Bearer <token>`.

**Port already in use**
```bash
# Kill process on port 5000
npx kill-port 5000
# Kill process on port 5173
npx kill-port 5173
```

---

## 📦 Dependencies

### Backend
```
express       Web framework
mongoose      MongoDB ODM
bcryptjs      Password hashing
jsonwebtoken  JWT auth tokens
dotenv        Environment variables
cors          Cross-origin requests
nodemon       Dev auto-restart
```

### Frontend
```
react             UI library
react-dom         DOM rendering
react-router-dom  Client-side routing
axios             HTTP requests
vite              Build tool & dev server
```

---

## 📄 License

This project is open source and available under the
[MIT License](https://opensource.org/licenses/MIT).

---

## 🙌 Acknowledgements

Built as part of the **Thiranex Skill Development & Future Tech**
program — Task 4: Blog Platform with Comments.

> Developed with ❤️ using React, Node.js, Express, and MongoDB.
```

---

**What's covered in this README:**

- Full folder structure tree
- Tech stack table
- All features list
- Step-by-step setup for both backend and frontend
- All API endpoints with methods and access levels
- Auth flow explanation
- All 3 database model schemas
- Pages and routes overview
- npm scripts for both projects
- Environment variables reference table
- Common errors and fixes
- Full dependency list