import CourseCard from "./CourseCard";
import type { Course } from "../../types/course";

interface CourseGridProps {
    courses: Course[];
    emptyMessage?:string
}

export default function CourseGrid({ courses, emptyMessage }: CourseGridProps) {
    if (courses.length === 0) {
        return (
            <p className="py-6 text-center text-slate-500">{emptyMessage='No courses registered.'}</p>
        );

    }
    return (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
    )
}
