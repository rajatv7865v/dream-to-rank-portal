import { useParams, useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';

export const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { courses, enrollInCourse, getEnrollment, updateProgress } = useCourses();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const course = courses.find(c => c.id === id);
  const enrollment = user ? getEnrollment(id || '', user.id) : undefined;

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Course not found</h2>
      </div>
    );
  }

  const handleEnroll = () => {
    if (!isAuthenticated || !user) {
      navigate('/login');
      return;
    }
    enrollInCourse(course.id, user.id);
  };

  const handleLessonComplete = (lessonId: string) => {
    if (enrollment && user) {
      updateProgress(enrollment.id, lessonId);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
            <p className="text-gray-600 text-lg mb-6">{course.description}</p>

            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center">
                <img
                  src={course.instructor.avatar || `https://ui-avatars.com/api/?name=${course.instructor.name}`}
                  alt={course.instructor.name}
                  className="w-10 h-10 rounded-full mr-2"
                />
                <span className="text-gray-700">{course.instructor.name}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-1 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {course.rating}
              </div>
              <span className="text-gray-600">{course.studentsCount} students</span>
            </div>

            {enrollment && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-indigo-900">Your Progress</span>
                  <span className="text-sm font-semibold text-indigo-600">{enrollment.progress}%</span>
                </div>
                <div className="w-full bg-indigo-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${enrollment.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Lessons */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Content</h2>
            <div className="space-y-3">
              {course.lessons.map((lesson, index) => {
                const isCompleted = enrollment?.completedLessons.includes(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                          <span className="text-indigo-600 font-semibold">{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                          <p className="text-sm text-gray-600">{lesson.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{lesson.duration} minutes</p>
                        </div>
                      </div>
                      {enrollment && (
                        <button
                          onClick={() => handleLessonComplete(lesson.id)}
                          className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                            isCompleted
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {isCompleted ? '✓ Completed' : 'Mark Complete'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
            <div className="text-center mb-6">
              <span className="text-4xl font-bold text-green-600">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </span>
            </div>

            {enrollment ? (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <p className="text-green-800 font-semibold">✓ Enrolled</p>
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                  Continue Learning
                </button>
              </div>
            ) : (
              <button
                onClick={handleEnroll}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition mb-4"
              >
                {isAuthenticated ? 'Enroll Now' : 'Sign In to Enroll'}
              </button>
            )}

            <div className="border-t border-gray-200 pt-6 mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Level:</span>
                <span className="font-medium capitalize">{course.level}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{course.duration} hours</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Lessons:</span>
                <span className="font-medium">{course.lessons.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Category:</span>
                <span className="font-medium">{course.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

