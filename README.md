# 🎓 Online Learning & Course Recommendation Platform

A full-stack EdTech platform where learners browse courses, enroll, watch lessons, take quizzes, and receive personalized course recommendations powered by a hybrid content-based and collaborative filtering engine.

---

## 🚀 Live Demo

> 🔗 https://www.loom.com/share/7da803a1594c4c05bfc7d74faa75e387
---

## 📸 Screenshots


<img width="1920" height="1080" alt="Screenshot (1098)" src="https://github.com/user-attachments/assets/9d04b0c0-48fc-4e57-9165-a3c5d7546006" />
<img width="1920" height="1080" alt="Screenshot (1100)" src="https://github.com/user-attachments/assets/ce4220ee-c301-432e-930a-04081fd08a16" />
<img width="1920" height="1080" alt="Screenshot (1108)" src="https://github.com/user-attachments/assets/2378b3f1-a9f2-4da2-9b05-3dcb190f1c8f" />
<img width="1920" height="1080" alt="Screenshot (1109)" src="https://github.com/user-attachments/assets/21618247-8677-49ee-97dc-618ef68896a8" />
<img width="1920" height="1080" alt="Screenshot (1110)" src="https://github.com/user-attachments/assets/7f299379-e02a-4d50-9df3-43819d18b801" />

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure register/login with role-based access (Student / Instructor)
- 📚 **Course Browsing** — Browse courses by category, difficulty, and rating
- ✅ **Enrollment System** — One-click enroll with progress initialization
- 🧠 **Recommendation Engine** — Personalized suggestions based on interests, enrolled categories, and skill gaps
- 📈 **Progress Tracking** — Lesson-by-lesson completion tracking with progress bar
- 🎯 **Quiz System** — End-of-course quizzes with automated scoring
- 🔎 **Smart Search** — Full-text search across courses, topics, and instructors
- 🏆 **Skill Gap Analysis** — Suggests courses based on missing skills in your profile
- 📱 **Responsive Design** — Fully mobile-friendly UI with Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose ODM |
| Authentication | JWT, bcrypt.js |
| Recommendation Logic | Tag-based filtering + collaborative filtering |
| Deployment | Vercel (Frontend), Render (Backend) |

---

## 📁 Folder Structure

```
online-learning-platform/
│
├── client/                         # React frontend
│   ├── public/
│   └── src/
│       ├── components/             # Reusable components
│       │   ├── Navbar.jsx
│       │   ├── CourseCard.jsx
│       │   ├── ProgressBar.jsx
│       │   ├── QuizModal.jsx
│       │   └── RecommendationFeed.jsx
│       ├── pages/                  # Route-level pages
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Home.jsx
│       │   ├── Courses.jsx
│       │   ├── CourseDetail.jsx
│       │   ├── Dashboard.jsx
│       │   ├── EnrolledCourses.jsx
│       │   └── Profile.jsx
│       ├── context/                # Auth context
│       ├── hooks/                  # Custom hooks
│       ├── utils/                  # API helpers
│       └── App.jsx
│
├── server/                         # Node.js + Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── enrollmentController.js
│   │   ├── progressController.js
│   │   └── recommendationController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Enrollment.js
│   │   └── Progress.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── enrollmentRoutes.js
│   │   ├── progressRoutes.js
│   │   └── recommendationRoutes.js
│   └── server.js
│
├── docs/
│   └── screenshots/
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js v18+
- MongoDB (local) or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/online-learning-platform.git
cd online-learning-platform
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

```bash
cd ../client
npm install
```

Create a `.env` file inside `client/`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React app:

```bash
npm start
```

### 4. Open in browser

```
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

---

## 📡 API Endpoints

### Auth Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user with skills/interests |
| POST | `/api/auth/login` | Login and get JWT |
| GET | `/api/auth/me` | Get profile with skill tags |

### Course Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses (with filters) |
| GET | `/api/courses/:id` | Get course details + lessons |
| POST | `/api/courses` | Create course (instructor only) |
| PUT | `/api/courses/:id` | Update course |

### Enrollment & Progress Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/enrollments` | Enroll in a course |
| GET | `/api/enrollments/me` | Get my enrolled courses |
| PUT | `/api/progress/:courseId` | Update lesson progress |
| GET | `/api/progress/:courseId` | Get progress for a course |

### Recommendation Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recommendations` | Get personalized recommendations |
| GET | `/api/recommendations/similar/:courseId` | "Because you watched…" suggestions |

---

## 🗃️ Database Schema

### User Model
```js
{
  name: String,
  email: { type: String, unique: true },
  password: String (hashed),
  role: Enum ['student', 'instructor'],
  interests: [String],
  skills: [String],
  createdAt: Date
}
```

### Course Model
```js
{
  title: String,
  description: String,
  instructor: ObjectId (ref: User),
  category: String,
  tags: [String],
  difficulty: Enum ['beginner', 'intermediate', 'advanced'],
  lessons: [{ title: String, videoUrl: String, duration: Number }],
  quiz: [{ question: String, options: [String], answer: String }],
  rating: Number,
  enrolledCount: Number,
  createdAt: Date
}
```

### Enrollment Model
```js
{
  userId: ObjectId (ref: User),
  courseId: ObjectId (ref: Course),
  enrolledAt: Date,
  completed: Boolean
}
```

### Progress Model
```js
{
  userId: ObjectId (ref: User),
  courseId: ObjectId (ref: Course),
  completedLessons: [Number],
  quizScore: Number,
  lastUpdated: Date
}
```

---

## 🧠 Recommendation Engine Logic

```
1. Fetch user's interests and enrolled course categories
2. Query courses matching those tags (content-based filtering)
3. Find users with similar enrollments (collaborative filtering)
4. Score and rank courses by tag overlap + popularity
5. Exclude already-enrolled courses
6. Return top N recommendations
```

---

## 🔄 User Workflow

```
Register → Select interests & skills
        ↓
Browse courses or view recommendations
        ↓
Enroll in a course
        ↓
Complete lessons → progress auto-saved
        ↓
Take end-of-course quiz
        ↓
Dashboard shows progress + new recommendations
```

---

## 🚢 Deployment

### Frontend → Vercel

```bash
cd client && npm run build
# Connect GitHub repo on vercel.com
```

### Backend → Render

1. Push to GitHub
2. New Web Service on [render.com](https://render.com)
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add environment variables in Render dashboard

---

## 🤝 Contributing

```bash
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

---

## 👨‍💻 Author

- GitHub: https://github.com/Vasundhara475
- LinkedIn: www.linkedin.com/in/vasundhara-suryawanshi

---

> ⭐ If you found this project helpful, please give it a star on GitHub!
