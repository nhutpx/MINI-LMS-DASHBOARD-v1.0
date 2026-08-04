import { Link } from "react-router-dom"
import { coursesMock, enrolledCourseIds, enrolledProgress } from "../../data/coursesMock"
import Icon from "../../components/atooms/Icons"

export default function DashboardPage() {
  const myCourses = coursesMock.filter((c) => enrolledCourseIds.includes(c.id))
  const recommended = coursesMock.filter((c) => !enrolledCourseIds.includes(c.id)).slice(0, 2)

  const hoursLearned = myCourses.reduce((sum, c) => sum + (enrolledProgress[c.id]?.hoursSpent ?? 0), 0)
  const completed = myCourses.filter((c) => enrolledProgress[c.id]?.progress === 100).length
  const avgScore = myCourses.length
    ? Math.round(myCourses.reduce((sum, c) => sum + (enrolledProgress[c.id]?.score ?? 0), 0) / myCourses.length)
    : 0

  const stats = [
    { label: 'Enrolled Courses', value: myCourses.length, icon: 'user-graduate' as const },
    { label: 'Hours Learned', value: hoursLearned, icon: 'duration' as const },
    { label: 'Completed', value: completed, icon: 'check-circle' as const },
    { label: 'Average Score', value: `${avgScore}%`, icon: 'zap' as const },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Welcome back, you!</h1>
      <p className="mt-1 text-slate-500">Here's what's happening with your learning journey today.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center justify-between rounded-lg bg-surface-2 p-5 shadow-sm ring-1 ring-slate-100">
            <div>
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-800">{s.value}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Icon name={s.icon} size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-surface-2 p-5 shadow-sm ring-1 ring-slate-100">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Continue Learning</h2>
            <Link to="/dashboard/my-courses" className="text-sm font-medium text-brand-600">View All</Link>
          </div>
          <div className="flex flex-col gap-4">
            {myCourses.map((c) => {
              const p = enrolledProgress[c.id]
              return (
                <div key={c.id} className="flex gap-3">
                  <img src={c.thumbnail} alt={c.title} className="h-16 w-24 rounded-md object-cover" />
                  <div className="flex-1">
                    <p className="line-clamp-1 font-semibold text-slate-800">{c.title}</p>
                    <p className="text-xs text-slate-500">{p?.currentModule}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                      <span>{p?.progress}% Complete</span>
                      <span>{p?.hoursLeft}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                      <div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${p?.progress ?? 0}%` }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-lg bg-surface-2 p-5 shadow-sm ring-1 ring-slate-100">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Recommended for You</h2>
            <Link to="/courses" className="text-sm font-medium text-brand-600">Browse</Link>
          </div>
          <div className="flex flex-col gap-4">
            {recommended.map((c) => (
              <div key={c.id} className="rounded-lg bg-brand-50 p-4">
                <p className="font-semibold text-slate-800">{c.title}</p>
                <p className="mt-1 text-sm text-slate-500 line-clamp-2">{c.description}</p>
                <Link to={`/courses/${c.id}`} className="mt-3 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
                  View Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}