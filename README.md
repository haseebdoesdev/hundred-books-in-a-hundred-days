# 100-Book Reading Challenge Tracker

> **✨ Vibecoded with passion** - I built this app for myself to track my personal 100-book reading journey. Every feature, every color, every interaction was crafted exactly how I wanted it. This is my reading companion, my progress tracker, my motivation keeper.

A beautiful, progressive MERN stack web application to track your journey through 100 books across 5 reading phases. Features public read-only access with admin authentication for updates.

## ✨ Features

- 📚 **100 Pre-loaded Books** - Curated collection across fiction, philosophy, psychology, history, and more
- 📅 **Calendar View** - Map all 100 books to 100 days
- 🎨 **Progressive Themes** - 5 distinct Solarized color schemes that evolve with your progress
- 🔐 **Admin Authentication** - Secure JWT-based login for editing
- 👁️ **Public Read-Only** - Anyone can view your progress
- 📊 **Progress Tracking** - Track status (Not Started, Reading, Completed)
- 🔄 **Drag-and-Drop** - Reorder books within phases (admin only)
- 📱 **Responsive Design** - Beautiful on all devices
- ⚡ **Real-time Updates** - Changes persist to MongoDB

## 🎨 Design Philosophy

The app features a calm, peaceful, minimalistic Solarized design with progressive themes:

- **Phase 1 (Books 1-20)**: Soft beige/cream - Foundation
- **Phase 2 (Books 21-40)**: Light blue/cyan - Expansion
- **Phase 3 (Books 41-60)**: Green/teal - Growth
- **Phase 4 (Books 61-80)**: Warm orange/amber - Mastery
- **Phase 5 (Books 81-100)**: Deep purple/violet - Transcendence

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- Vite
- React Router
- Axios
- @dnd-kit (drag-and-drop)
- date-fns

## 📁 Project Structure

```
hundred-books-in-a-hundred-days/
├── backend/
│   ├── models/
│   │   ├── Book.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── books.js
│   │   └── auth.js
│   ├── controllers/
│   │   ├── bookController.js
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── seedBooks.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AdminLogin.jsx
    │   │   └── BookCard.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── CalendarView.jsx
    │   │   └── PhaseView.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── ThemeContext.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── package.json
```

## 🚀 Local Development Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (free tier)
- Git

### 1. Clone the Repository

```bash
cd "c:\Users\ABDUL\OneDrive\Desktop\hundred books in a hundred days"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
ADMIN_PASSWORD=your_admin_password
PORT=5000
NODE_ENV=development
```

Seed the database:
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser!

## 🔐 Admin Access

1. Click the floating lock icon (🔐) in the bottom-right corner
2. Enter your admin password (set in backend `.env`)
3. You can now:
   - Click book status badges to cycle through states
   - Drag and drop books to reorder within phases
   - View admin-only features

## 📦 Production Build

### Frontend
```bash
cd frontend
npm run build
```

The `dist/` folder contains your production-ready static files.

### Backend
```bash
cd backend
npm start
```

## 🌐 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- MongoDB Atlas setup
- Hostinger deployment
- Alternative hosting (Railway, Render, Vercel)

## 📖 API Endpoints

### Public Endpoints
- `GET /api/books` - Fetch all books

### Protected Endpoints (Admin Only)
- `PUT /api/books/:id` - Update book status
- `PUT /api/books/reorder/phase` - Reorder books within phase

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token

## 🎯 Usage

### For Readers (Public View)
- Browse all 100 books across 5 phases
- View progress on the calendar
- See which books are completed, in progress, or upcoming
- Experience progressive theme changes

### For Admin (You)
- Log in with your password
- Update book status by clicking badges
- Reorder books within phases via drag-and-drop
- Track your reading journey

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your own reading challenge!

## 📄 License

MIT

## 🙏 Acknowledgments

- **Vibecoded by me, for me** - This entire app was built from scratch to match my exact vision
- Solarized color scheme by Ethan Schoonover - for the calm, peaceful aesthetic
- Book list personally curated for progressive difficulty and meaningful growth
- Built with modern web technologies and a lot of late-night coding sessions ☕

---

**Happy Reading! 📚✨**
