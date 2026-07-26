import { coursesMock,enrolledCourseIds } from "../../data/coursesMock"
import { useAuth } from "../../context/AuthContext"


export default function DashboardPage() {
  const { user } = useAuth()
  const myCourses = coursesMock.filter((course) => enrolledCourseIds.includes(course.id))

  const totalCourse = myCourses.length

  const avgRating = myCourses.length
    ? (myCourses.reduce((sum, course) => sum + course.rating, 0) / myCourses.length).toFixed(1)
    : '0.0'

  const stats = [
    { label: 'registered course', value: totalCourse },
    { label: 'Average rating', value: avgRating },
    { label: 'Currently studying', value: totalCourse },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.name}!</h1>
      <p className="mt-1 text-slate-500">
        This is an overview of your learning process.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s)=>(
          <div key={s.label} className="rounded bg-surface-2 p-5 
          shadow-sm ring-1 ring-slate-100">
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="text-3xl mt-2 font-bold text-brand-600">{s.value}</p>
          </div>
        ))}
      </div>

    </div>
  )
}