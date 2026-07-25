import type { Course } from "../../types/course";
import Icon from "../atooms/Icons";

interface CourseDetailInfoProps {
    course: Course;
}

function CourseDetailInfo({ course }: CourseDetailInfoProps) {
    const { title, category, instructor, thumbnail, price, rating, level,
        description, duration, studentsCount } = course
    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Cột trái: nội dung chính */}
            <div className="lg:col-span-3">
                <img src={thumbnail}
                    alt={title}
                    className="w-full rounded-[--radius-card] object-cover" />

                <div className="mt-6">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">
                        {category}
                    </span>
                    <h1 className="mt-3 text-2xl font-bold text-slate-800 sm:text-3xl">{title}</h1>

                    <div className="w-full mt-3 flex flex-wrap items-center gap-10 text-sm text-slate-500 justify-start`">
                        <span className="flex items-center gap-1">
                            <Icon name="user" /> {instructor}
                        </span>
                        <span className="flex items-center gap-1">
                            <Icon name='star' color="#FAD814" />
                            {rating.toFixed(1)}
                        </span>
                        <span className="flex items-center gap-1">
                            <Icon name="user-graduate" />
                            {studentsCount.toLocaleString('vi-VN')} Trainee
                        </span>
                        <span className="flex items-center gap-1">
                            <Icon name="duration" /> {duration}
                        </span>
                        <span className="rounded-full bg-slate-100 px-4 py-1 ">
                            {level}
                        </span>
                    </div>

                    <p className="mt-6 leading-relaxed text-slate-600">
                        {description}
                    </p>
                </div>
            </div>

            {/* Cột phải: sidebar giá + hành động, sticky trên desktop*/}
            <aside className="h-fit rounded-[--radius-card] bg-surface-2 p-6 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-20">
                <p className="text-3xl font-bold text-brand-600 text-center">${price.toLocaleString('en-US')}</p>
                <button className="mt-4 w-full rounded-lg bg-brand-500 py-3 font-semibold text-white hover:bg-brand-600">
                    Sign up now
                </button>

                <button className="flex mt-3 gap-2 w-full rounded-lg border border-slate-200 py-3 font-medium text-slate-600 hover:bg-slate-50">
                    <Icon name="heart" color="red" size={26} />Add to favorites
                </button>
            </aside>
        </div>
    );
}

export default CourseDetailInfo;