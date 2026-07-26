import { useAppSelector } from '../hooks/reduxHooks';
import CourseGrid from '../components/course/CourseGrid';

export default function HomePage() {
  const courses = useAppSelector((state) => state.courses.items)
  const ppopularCourses = courses.slice(0, 3);
  return (
    <div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      <section className='mb-10 text-center'>
        <h1 className='text-3xl font-bold text-slate-800 sm:text-4xl'>
          Learn and Grow with Our Courses
        </h1>
        <p className='mx-auto mt-3 max-w-xl text-slate-500'>
          Mini LMS Dashboard is a modern LMS platform designed to help 
          learners access hundreds of high-quality courses.
        </p>
      </section>

      <section>
        <h2 className='mb-4 text-xl font-bold'>
          Popular Courses
        </h2>
        <CourseGrid courses={ppopularCourses} />
      </section>
    </div>
  )
}