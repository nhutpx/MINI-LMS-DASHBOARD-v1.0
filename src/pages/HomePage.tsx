import { useAppSelector } from '../hooks/reduxHooks';
import CourseGrid from '../components/course/CourseGrid';
import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import CtaBanner from '../components/home/CtaBanner';
import { NavLink } from 'react-router-dom';

export default function HomePage() {
  const courses = useAppSelector((state) => state.courses.items)
  const ppopularCourses = courses.slice(0, 3);
  return (
    <div>
      <HeroSection />
      <StatsSection />

      <section>
        <div className='flex justify-between'>
          <h2 className='my-10 text-3xl font-bold text-brand-500'>
            Popular Courses
          </h2>
          <NavLink
            to="/courses"
            className="inline-flex items-center text-md font-medium
             text-brand-500 transition hover:text-brand-700">
            View All
          </NavLink>
        </div>

        <CourseGrid courses={ppopularCourses} />
      </section>
      <CtaBanner />
    </div>
  )
}