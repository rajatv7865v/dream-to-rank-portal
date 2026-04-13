import { useParams } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { CourseCard } from '../components/CourseCard';

export const CategoryCourses = () => {
  const { category } = useParams<{ category: string }>();
  const { courses } = useCourses();

  const categoryName = category === 'prelims' ? 'Prelims' : category === 'mains' ? 'Mains' : 'Current Affairs';
  const filteredCourses = courses.filter(c => {
    if (category === 'prelims') return c.category === 'Prelims';
    if (category === 'mains') return c.category === 'Mains';
    if (category === 'current-affairs') return c.category === 'Current Affairs';
    return false;
  });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">UPSC {categoryName} Courses</h1>
        <p className="text-gray-600">Explore all {categoryName.toLowerCase()} courses</p>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg">No courses found in this category.</p>
        </div>
      )}
    </div>
  );
};



