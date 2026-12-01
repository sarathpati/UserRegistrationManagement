# User Registration Management System

## Project Overview
A full-stack User Registration Management System developed using React.js, Node.js, Express.js, and MongoDB.

The application allows users to register, view, update, and manage registered user information.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT-ready architecture (if authentication is added)
- bcryptjs
- Multer
- Express Validator

## Features
- User registration with form validation
- Duplicate email prevention
- Password hashing
- Profile picture upload
- View all registered users
- View individual user details
- Edit and update user information
- Delete users
- Activate and deactivate users
- Search by name, email, and mobile number
- Filter users by status
- Responsive user management dashboard
- MongoDB database integration

## Project Structure

```text
UserRegistrationManagement/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database
MongoDB Atlas is used to store registered user information.

## Author
Full Stack Developer Project
