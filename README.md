# 📝 CRUD Application with MERN Stack

![MERN Banner](https://via.placeholder.com/1200x300?text=MERN+Stack+CRUD+App)

A **full-stack CRUD (Create, Read, Update, Delete)** application built using the **MERN stack** with a responsive and modern UI powered by **Tailwind CSS**.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)  
[![React](https://img.shields.io/badge/React-18.x-blue?logo=react)]()  
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)]()  
[![MongoDB](https://img.shields.io/badge/MongoDB-v6.x-green?logo=mongodb)]()  

---

## 🚀 Features

- ✨ Create new text entries  
- 📖 Read existing entries  
- ✏️ Update text entries  
- ❌ Delete entries  
- ⚡ Real-time updates  
- 🖥 Responsive UI with **Tailwind CSS**  
- 🌐 RESTful API endpoints  

---

## 🏗️ Technology Stack

### Frontend
- ⚛️ **React.js**  
- 🔌 **Axios** for API calls  
- 🎨 **Tailwind CSS** for styling  
- ⚡ **Vite** as build tool  

### Backend
- 🟢 **Node.js** & **Express.js**  
- 🍃 **MongoDB** with **Mongoose**  
- 🌍 **CORS** enabled  
- 🔑 Environment configuration with **dotenv**  

---


├── frontend/ # React frontend application
│ ├── src/
│ │ ├── App.jsx # Main App component
│ │ ├── Crud.jsx # CRUD operations component
│ │ ├── main.jsx # Entry point
│ │ └── index.css # Global styles
│ ├── package.json # Frontend dependencies
│ └── vite.config.js # Vite configuration
└── server.js # Express backend server



---

## 🔌 API Endpoints

| Method | Endpoint          | Description                  |
|--------|-----------------|------------------------------|
| GET    | `/api/text`      | Fetch all text entries       |
| POST   | `/api/text`      | Create a new text entry      |
| PUT    | `/api/text/:id`  | Update an existing entry     |
| DELETE | `/api/text/:id`  | Delete a text entry          |

---

## 🖥️ Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd <project-directory>


2. Install dependencies

Backend

npm install


Frontend

cd frontend
npm install

3. Configure environment variables

Create a .env file in the root directory:

PORT=4000
MONGO_DB=your_mongodb_connection_string

4. Run the application

Backend

npm start


Frontend

cd frontend
npm run dev

5. Access the app

🌐 Frontend: http://localhost:5173

🔌 Backend API: http://localhost:4000

⚡ Development Scripts
Frontend
Script	Description
npm run dev	Start development server
npm run build	Build for production
npm run lint	Run ESLint
npm run preview	Preview production build
Backend

Server runs on port 4000 by default (configurable via .env)

MongoDB connection required

⚠️ Error Handling

The application includes error handling for:

❌ Invalid MongoDB IDs

📝 Missing text input

🛢 Database connection errors

🌐 API request failures

🤝 Contributing

Contributions, issues, and feature requests are welcome!

📄 License

This project is licensed under the MIT License – see the LICENSE
 file for details.
## 📂 Project Structure

