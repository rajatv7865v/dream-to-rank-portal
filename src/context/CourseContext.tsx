import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Course, Enrollment } from '../types';
import { mockCourses, mockEnrollments } from '../data/mockData';

interface CourseContextType {
  courses: Course[];
  enrollments: Enrollment[];
  enrollInCourse: (courseId: string, userId: string) => void;
  updateProgress: (enrollmentId: string, lessonId: string) => void;
  getEnrollment: (courseId: string, userId: string) => Enrollment | undefined;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider = ({ children }: { children: ReactNode }) => {
  const [courses] = useState<Course[]>(mockCourses);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => {
    const saved = localStorage.getItem('enrollments');
    return saved ? JSON.parse(saved) : mockEnrollments;
  });

  const enrollInCourse = (courseId: string, userId: string) => {
    const existing = enrollments.find(e => e.courseId === courseId && e.userId === userId);
    if (existing) return;

    const newEnrollment: Enrollment = {
      id: `e${Date.now()}`,
      courseId,
      userId,
      progress: 0,
      completedLessons: [],
      enrolledAt: new Date().toISOString(),
    };

    const updated = [...enrollments, newEnrollment];
    setEnrollments(updated);
    localStorage.setItem('enrollments', JSON.stringify(updated));
  };

  const updateProgress = (enrollmentId: string, lessonId: string) => {
    const enrollment = enrollments.find(e => e.id === enrollmentId);
    if (!enrollment) return;

    const course = courses.find(c => c.id === enrollment.courseId);
    if (!course) return;

    const completedLessons = [...enrollment.completedLessons];
    if (!completedLessons.includes(lessonId)) {
      completedLessons.push(lessonId);
    }

    const progress = (completedLessons.length / course.lessons.length) * 100;

    const updated = enrollments.map(e =>
      e.id === enrollmentId
        ? { ...e, completedLessons, progress: Math.round(progress) }
        : e
    );

    setEnrollments(updated);
    localStorage.setItem('enrollments', JSON.stringify(updated));
  };

  const getEnrollment = (courseId: string, userId: string) => {
    return enrollments.find(e => e.courseId === courseId && e.userId === userId);
  };

  return (
    <CourseContext.Provider value={{ courses, enrollments, enrollInCourse, updateProgress, getEnrollment }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (context === undefined) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};

