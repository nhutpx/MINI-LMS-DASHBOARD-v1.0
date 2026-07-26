import CourseFilters from '../components/course/CourseFilters';
import CourseGrid from '../components/course/CourseGrid';
import { useAppSelector } from '../hooks/reduxHooks';
import { useCourseFilters } from '../hooks/useCourseFilters';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';

export default function CoursesPage() {
  const courses = useAppSelector((state) => state.courses.items)
  const status = useAppSelector((state) => state.courses.status)
  const error = useAppSelector((state) => state.courses.error)

  const { searchTerm, setSearchTerm, selectedLevel, setSelectedLevel, filteredCourses } =
    useCourseFilters(courses)

  return (
    <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
      <h1 className='mb-6 text-2xl font-bold text-slate-800'>
        Courses
      </h1>

      {status === 'succeeded' && courses.length > 0 && (
        <CourseFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
        />
      )}

      {status === 'loading' && <LoadingSpinner />}

      {status === 'failed' && (
        <p className="rounded-lg bg-red-50 
        px-4 py-3 text-center text-red-600">{error}</p>)}

      {status === 'succeeded' && filteredCourses.length === 0 && (
        <EmptyState message="Hiện chưa có khóa học nào." />
      )}

      {status === 'succeeded' && filteredCourses.length > 0 && 
      <CourseGrid courses={filteredCourses} />}
    </div>
  )
}
