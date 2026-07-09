# 🚀 NCERT Made Easy (Gamified Learning Platform)

**NCERT Made Easy** is a full-stack, highly interactive educational platform designed to make learning Math and Science concepts fun, engaging, and rewarding. Built with modern web technologies, it features role-based access, interactive mini-games, an experience points (XP) system, and a community forum.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MySQL](https://img.shields.io/badge/MySQL-Sequelize-orange)

## 🌟 Key Features

### 👨‍🎓 For Students
*   **Gamified Learning Map**: A beautiful, interactive map where students progress through topics and activities.
*   **Mini-Games**: 
    *   🧩 **Drag & Drop**: Fill in the blanks with correct scientific terms.
    *   🔗 **Match the Following**: Auto-shuffling interactive pairs.
    *   ❓ **Interactive Quizzes**: Test your knowledge with immediate feedback.
*   **Reward System**: Earn XP and Coins by completing activities. Unlock badges and track progress.
*   **Community Forum**: Ask questions, answer peers, and participate in subject-specific discussions.
*   **Sleek Animations**: Powered by Framer Motion and premium UI design.

### 👩‍🏫 For Teachers
*   **Content Management**: Create, edit, and organize topics and activities dynamically.
*   **Student Analytics**: Track student progress and performance.

### 🔒 Security & Authentication
*   **JWT Authentication**: Secure login, registration, and session management.
*   **Zod Validation**: Robust frontend and backend data validation.
*   **OTP Password Reset**: Secure password recovery via OTP.

---

## 🛠️ Technology Stack

### Frontend (Client)
*   **Framework**: React (Vite)
*   **Styling**: Vanilla CSS, Bootstrap 5, SCSS
*   **Animations**: Framer Motion
*   **Icons**: Lucide React
*   **Routing**: React Router DOM v6
*   **State & Fetching**: React Query, Axios
*   **Validation**: Zod

### Backend (Server)
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MySQL
*   **ORM**: Sequelize
*   **Security**: Bcrypt (Password Hashing), JSON Web Tokens (JWT)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites
*   Node.js (v16+)
*   MySQL Server installed and running

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ncert-made-easy.git
cd ncert-made-easy
```

### 2. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench, XAMPP, or Terminal).
2. Create a new database named `gamified_learning`.
   ```sql
   CREATE DATABASE gamified_learning;
   ```

### 3. Backend Setup
```bash
cd server
npm install
```
*   Create a `.env` file in the `server` directory and configure your environment variables:
    ```env
    PORT=8005
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_mysql_password
    DB_NAME=gamified_learning
    JWT_SECRET=your_super_secret_key
    ```
*   Run the database seeder to populate sample NCERT Science and Math topics:
    ```bash
    node src/database/seeders/game-seeder.js
    ```
*   Start the server:
    ```bash
    npm run dev
    ```

### 4. Frontend Setup
```bash
# Open a new terminal window
cd client
npm install
npm run dev
```

### 5. Access the Platform
Open your browser and navigate to: `http://localhost:5173`

---

## 📁 Folder Structure

```
ncert-made-easy/
│
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── api/            # Axios configurations
│   │   ├── components/     # Reusable UI components
│   │   ├── modules/        # Feature-based architecture (auth, student, teachers, forum)
│   │   ├── context/        # React Context providers (Auth, Theme)
│   │   └── styles/         # Global styles and Bootstrap overrides
│
├── server/                 # Node.js Express Backend
│   ├── src/
│   │   ├── config/         # Database and Environment config
│   │   ├── database/       # Sequelize Models, Migrations, and Seeders
│   │   ├── modules/        # Controllers, Routes, and Services
│   │   └── common/         # Middlewares (Auth, Error Handling)
│   └── .env                # Server Environment Variables
│
└── setup.js                # Initial project scaffolding script
```

---

## 🎨 Theme & UI Design
The platform utilizes a highly modern, "glassmorphism" design aesthetic. It includes custom CSS micro-animations, animated gradients, and a rich user experience that breaks away from traditional, boring educational platforms.

## 📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

---
*Built with ❤️ to make education accessible and fun!*
