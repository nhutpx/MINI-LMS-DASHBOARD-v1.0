import CourseGrid from '../components/course/CourseGrid';
import { useAppSelector } from '../hooks/reduxHooks';

export default function CoursesPage() {
  const courses = useAppSelector((state) => state.courses.items)
  return (
    <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
      <h1 className='mb-6 text-2xl font-bold text-slate-800'>
        Courses
      </h1>
      <CourseGrid courses={courses} />
    </div>
  )
}