# CodePen Clone

![React](https://img.shields.io/badge/React-2026-blue?logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
![Vite](https://img.shields.io/badge/Vite-Fast%20Build-646CFF?logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-green?logo=nodedotjs)
![Express.js](https://img.shields.io/badge/Express.js-Backend-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3)
![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)

A web-based code playground inspired by CodePen that allows users to write and experiment with HTML, CSS, and JavaScript in one place and see the output instantly through a live preview.

## 🚀 Live Demo

[View Live Project](https://codepen-clone-yur8.vercel.app/)

## ✨ Features

- **HTML Editor:** Write and edit HTML code.
- **CSS Editor:** Add custom styles to your web pages.
- **JavaScript Editor:** Write JavaScript to add interactivity.
- **Live Preview:** See the output instantly while editing code.
- **Local Storage:** Automatically persist code in the browser so your work remains available after refreshing the page.
- **Responsive Interface:** Simple and user-friendly coding environment.

## 🛠️ Tech Stack

**Frontend:**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools & Deployment:**
- Git & GitHub
- VS Code
- Vercel
- MongoDB Atlas

## 📂 Project Structure

```text
CodePen-Clone/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/prkrt54/Codepen-Clone
cd CodePen-Clone
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure your environment variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

## 💡 How It Works

1. Users write HTML, CSS, and JavaScript in their respective editors.
2. The application combines the code and renders the result in a live preview.
3. Changes are reflected in the preview as users edit their code.
4. Code is stored in the browser's Local Storage to preserve work across page refreshes.

## 🎯 Project Objective

The main objective of this project is to build an interactive coding environment where developers can write, test, and preview frontend code without needing to create separate HTML, CSS, and JavaScript files.

## 👩‍💻 Author

**Phool Kumari**

- GitHub: [@prkrt54](https://github.com/prkrt54)
- LinkedIn: [Connect with me](https://linkedin.com/in/phool-60b0762bb/)