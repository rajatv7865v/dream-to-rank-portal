import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { Link } from 'react-router-dom';

export const Progress = () => {
  const { user } = useAuth();
  const { courses, enrollments } = useCourses();

  const userEnrollments = user
    ? enrollments.filter(e => e.userId === user.id)
    : [];

  const enrolledCourses = userEnrollments.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.courseId);
    return course ? { course, enrollment } : null;
  }).filter(Boolean) as Array<{ course: typeof courses[0]; enrollment: typeof enrollments[0] }>;

  const totalProgress = enrolledCourses.length > 0
    ? Math.round(enrolledCourses.reduce((sum, ec) => sum + ec.enrollment.progress, 0) / enrolledCourses.length)
    : 0;

  const completedCourses = enrolledCourses.filter(ec => ec.enrollment.progress === 100).length;
  const inProgressCourses = enrolledCourses.filter(ec => ec.enrollment.progress > 0 && ec.enrollment.progress < 100).length;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Progress</h1>
        <p className="text-gray-600">Track your learning journey and achievements</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Overall Progress</p>
              <p className="text-3xl font-bold text-indigo-600">{totalProgress}%</p>
            </div>
            <div className="bg-indigo-100 rounded-full p-3">
              <svg className="h-8 w-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedCourses}</p>
            </div>
            <div className="bg-green-100 rounded-full p-3">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">In Progress</p>
              <p className="text-3xl font-bold text-yellow-600">{inProgressCourses}</p>
            </div>
            <div className="bg-yellow-100 rounded-full p-3">
              <svg className="h-8 w-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Course Progress List */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Course Progress</h2>
        {enrolledCourses.length > 0 ? (
          <div className="space-y-4">
            {enrolledCourses.map(({ course, enrollment }) => (
              <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <Link to={`/courses/${course.id}`} className="text-lg font-semibold text-gray-900 hover:text-indigo-600">
                      {course.title}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">{course.category}</p>
                  </div>
                  <span className="text-lg font-bold text-indigo-600">{enrollment.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${enrollment.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{enrollment.completedLessons.length} of {course.lessons.length} lessons completed</span>
                  <Link to={`/courses/${course.id}`} className="text-indigo-600 hover:text-indigo-700 font-medium">
                    Continue →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No courses enrolled yet. Start learning to see your progress here.</p>
          </div>
        )}
      </div>
    </div>
  );
};



