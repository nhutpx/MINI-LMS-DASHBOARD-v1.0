import { coursesMock, enrolledCourseIds } from "../../data/coursesMock";
import CourseGrid from "../../components/course/CourseGrid";


export default function MyCoursesPage() {
  const myCourses=coursesMock.filter((course)=>
    enrolledCourseIds.includes(course.id))

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">My Courses</h1>
      <p className="mt-1 text-slate-500">List of enrolled courses</p>
      <div className="mt-6">
        <CourseGrid courses={myCourses} emptyMessage='No courses registered.'/>
      </div>
    </div>
  )
}