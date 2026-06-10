# 📋 TaskFlow - Personal Task Command Center


## ✨ Preview
!TaskFlow Dashboard  
<img width="1883" height="886" alt="image" src="https://github.com/user-attachments/assets/3ce849d0-643c-49c2-97b7-12b94d796662" />


### Dashboard Features

- 📊 Task Statistics
- 🔐 Secure Authentication
- ✅ Create, Update & Delete Tasks
- 🚀 Task Status Management
- 🎨 Modern Responsive UI

### Task Workflow

```text
Pending → Active → Completed
```

A full-stack MERN Task Management Application that allows users to register, log in securely, and manage their personal tasks efficiently.

The application provides a clean dashboard where users can create, update, track, and organize tasks based on their progress status.
---

## 🚀 Features

### 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Secure Password Handling
- Logout Functionality
- Refresh Token Support
- Get Current User Profile
- Delete Account

### ✅ Task Management

- Create Tasks
- View Personal Tasks
- Edit Tasks
- Delete Tasks
- Update Task Status

### 📊 Dashboard Statistics

- Total Tasks
- Pending Tasks
- Active Tasks
- Completed Tasks

### 🎨 Modern UI

- Responsive Design
- Dark Theme Interface
- Task Status Cards
- Dashboard Analytics
- User Profile Section

---

## 🏗️ Tech Stack

### Frontend

- React.js
- Vite
- Context API
- Fetch
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

# 📁 Project Structure

## Backend

```bash
backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── config.js
│   │   └── database.js
│   │
│   ├── Controller/
│   │   ├── task.controller.js
│   │   └── user.controller.js
│   │
│   ├── Middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   └── notFound.middleware.js
│   │
│   ├── Models/
│   │   ├── task.model.js
│   │   └── user.model.js
│   │
│   ├── Routes/
│   │   ├── task.routes.js
│   │   └── user.routes.js
│   │
│   └── app.js
│
├── .env
├── server.js
├── package.json
└── package-lock.json
```

---

## Frontend

```bash
frontend/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── features/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   │   └── apiClient.js
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
├── package.json
└── package-lock.json
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder.

```env
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

### Example

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow

JWT_SECRET=mySuperSecretJWTSecret
```

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/your-username/taskflow.git
```

```bash
cd taskflow
```

---

# 🔧 Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run backend server:

```bash
npm run dev
```

Backend will start on:

```bash
http://localhost:5000
```

---

# 🎨 Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

No environment variables are required for the frontend.

Run frontend:

```bash
npm run dev
```

Frontend will start on:

```bash
http://localhost:5173
```

---

# 📡 API Overview

## Base URL

```http
http://localhost:5000/api
```

---

# 🔐 Authentication Routes

## Register User

```http
POST /auth/register
```

### Request Body

```json
{
  "username": "john",
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

## Login User

```http
POST /auth/login
```

### Request Body

```json
{
  "email": "john@gmail.com",
  "password": "123456"
}
```

---

## Logout User

```http
POST /auth/logout
```

---

## Refresh Access Token

```http
POST /auth/refresh-token
```

---

## Get Current User

```http
GET /auth/get-me
```

### Headers

```http
Authorization: Bearer <token>
```

---

## Delete Current User

```http
DELETE /auth/delete-me
```

### Headers

```http
Authorization: Bearer <token>
```

---

# ✅ Task Routes

All task routes require authentication.

### Headers

```http
Authorization: Bearer <token>
```

---

## Create Task

```http
POST /tasks/
```

### Request Body

```json
{
  "title": "Build Frontend Dashboard",
  "description": "Create dashboard UI"
}
```

---

## Get My Tasks

```http
GET /tasks/my-tasks
```

---

## Update Task

```http
PATCH /tasks/:taskId
```

### Example

```http
PATCH /tasks/685e7a6bc1f9c4d9f1234567
```

### Request Body

```json
{
  "title": "Updated Task Title",
  "description": "Updated Description"
}
```

---

## Update Task Status

```http
PATCH /tasks/:taskId/status
```

### Request Body

```json
{
  "status": "active"
}
```

### Available Status Values

```text
pending
active
completed
```

---

## Delete Task

```http
DELETE /tasks/:taskId
```

### Example

```http
DELETE /tasks/685e7a6bc1f9c4d9f1234567
```

---

# 🔄 Application Workflow

### Authentication Flow

```text
User
 │
 ▼
Register
 │
 ▼
Login
 │
 ▼
JWT Token Generated
 │
 ▼
Access Protected Routes
```

---

### Task Lifecycle

```text
Create Task
     │
     ▼
 Pending
     │
     ▼
 Active
     │
     ▼
Completed
```

---

# 💻 Available Scripts

## Backend

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

## Frontend

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

# 🎯 Future Enhancements

- Task Categories
- Due Dates
- Search Functionality
- Filtering & Sorting
- Drag and Drop Tasks
- Email Notifications
- User Profile Settings
- Light/Dark Theme Toggle

---

# 👨‍💻 Author

### Grey Ninja

Full Stack Developer

### Skills

- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- MERN Stack Development

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is licensed under the MIT License.
