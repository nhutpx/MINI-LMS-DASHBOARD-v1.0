import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAppSelector } from '../hooks/reduxHooks';
import CourseDetailInfo from "../components/course/CourseDetailInfo";

export default function CourseDetailPage() {
  const courses = useAppSelector((state) => state.courses.items)
  const { id } = useParams<{ id: string }>();
  const course = courses.find(course => course.id === id);
  if (!course) {
    return (
      <div className='flex min-h-[70vh] flex-col items-center 
                    justify-center gap-4 text-center'>
        <h2 text-6xl font-bold text-brand-500>
          Course not found
        </h2>
        <p className='text-gray-500'>
          Course with id "{id}" not found or has been removed.
        </p>
        <Link to="/courses" className="rounded-lg bg-brand-500 px-5 py-2.5 
                    font-semibold text-white hover:bg-brand-600">
          Back to courses
        </Link>
      </div>
    )
  }
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link to="/courses" 
      className="my-6 inline-block rounded-lg bg-brand-500 px-5 py-2.5 font-semibold text-white hover:bg-brand-600">
        &larr; Back to courses
      </Link>

      <CourseDetailInfo course={course} />
    </div>

  )
}