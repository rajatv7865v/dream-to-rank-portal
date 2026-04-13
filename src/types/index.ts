export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor';
  avatar?: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: {
    id: string;
    name: string;
    avatar?: string;
  };
  thumbnail: string;
  price: number;
  rating: number;
  studentsCount: number;
  lessons: Lesson[];
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in hours
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number; // in minutes
  order: number;
  completed?: boolean;
};

export type Enrollment = {
  id: string;
  courseId: string;
  userId: string;
  progress: number; // percentage
  completedLessons: string[];
  enrolledAt: string;
};

