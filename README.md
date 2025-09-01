# CRUD Application with MERN Stack

This is a full-stack CRUD (Create, Read, Update, Delete) application built using the MERN stack (MongoDB, Express.js, React, Node.js).

## Project Structure

```
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main App component
│   │   ├── Crud.jsx         # CRUD operations component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
└── server.js                # Express backend server
```

## Features

- Create new text entries
- Read existing entries
- Update text entries
- Delete entries
- Real-time updates
- Responsive UI with Tailwind CSS
- RESTful API endpoints

## Technology Stack

### Frontend
- React.js
- Axios for API calls
- Tailwind CSS for styling
- Vite as build tool

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled
- Environment variables with dotenv

## API Endpoints

- GET `/api/text` - Fetch all text entries
- POST `/api/text` - Create a new text entry
- PUT `/api/text/:id` - Update an existing text entry
- DELETE `/api/text/:id` - Delete a text entry

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   # Install backend dependencies
   npm install

   # Install frontend dependencies
   cd frontend
   npm install
   ```

3. Create a `.env` file in the root directory and add:
   ```
   PORT=4000
   MOGO_DB=your_mongodb_connection_string
   ```

4. Run the application:
   ```bash
   # Run backend (from root directory)
   npm start

   # Run frontend (from frontend directory)
   npm run dev
   ```

5. Open your browser and navigate to:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000

## Development Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend
- Server runs on port 4000 by default (configurable via .env)
- MongoDB connection required (configure via .env)

## Error Handling

The application includes error handling for:
- Invalid MongoDB IDs
- Missing text input
- Database connection errors
- API request failures

## Contributing

Feel free to submit issues and enhancement requests.

## License

This project is open source and available under the [MIT License](LICENSE).
