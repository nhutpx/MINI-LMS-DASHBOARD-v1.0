import { useAppSelector } from "../hooks/reduxHooks";
import CourseGrid from "../components/course/CourseGrid";

export default function FavoritePage() {
  const items = useAppSelector((state)=>state.courses.items)
  const favoriteIds= useAppSelector((state)=>state.courses.favoriteIds)
const favoriteCourse = items.filter((course)=>favoriteIds.includes(course.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-700">My favorite course</h1>
      <CourseGrid courses={favoriteCourse} 
      emptyMessage="You haven't found a course you like yet. 
      Explore and click 'heart' to save!"/>
    </div>
  )
}