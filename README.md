# Dream to Rank - UPSC Learning Management System

A modern, full-featured Learning Management System (LMS) for UPSC exam preparation, built with React, TypeScript, and Tailwind CSS.

## Features

### For Students
- 🎓 Browse and search courses
- 📚 Enroll in courses
- 📊 Track learning progress
- ✅ Mark lessons as complete
- 🏠 Personalized dashboard

### For Instructors
- 👨‍🏫 Create and manage courses
- 📈 View course analytics
- 👥 Track student enrollment
- ⭐ Monitor course ratings

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Demo Credentials

### Student Account
- Email: `student@example.com`
- Password: `password`

### Instructor Account
- Email: `instructor@example.com`
- Password: `password`

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── CourseCard.tsx
│   └── ProtectedRoute.tsx
├── context/          # React Context providers
│   ├── AuthContext.tsx
│   └── CourseContext.tsx
├── pages/            # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Courses.tsx
│   ├── CourseDetail.tsx
│   ├── Dashboard.tsx
│   └── InstructorDashboard.tsx
├── types/            # TypeScript type definitions
│   └── index.ts
└── data/             # Mock data
    └── mockData.ts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Authentication
- User registration with role selection (Student/Instructor)
- Login/logout functionality
- Protected routes based on authentication and role

### Course Management
- Course listing with search and filters
- Course detail pages with lesson content
- Enrollment system
- Progress tracking

### Dashboard
- Student dashboard showing enrolled courses and progress
- Instructor dashboard with course statistics and management

## Future Enhancements

- [ ] Video player integration
- [ ] Quiz and assessment system
- [ ] Discussion forums
- [ ] Certificate generation
- [ ] Payment integration
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Mobile app

## License

MIT
