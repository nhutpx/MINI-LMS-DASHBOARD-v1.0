import { Link } from "react-router-dom";
import type { Course } from "../../types/course";
import Icon from "../atooms/Icons";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { toggleFavorite } from "../../features/courses/coursesSlice";

interface CourseCardProps {
    course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
    const { id, title, category, instructor,
        thumbnail, price, rating, level } = course;

    const dispatch = useAppDispatch()

    const isFavorite = useAppSelector((state) => state.courses.favoriteIds.includes(id))

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        dispatch(toggleFavorite(id))
    }

    return (
        <Link
            to={`/courses/${id}`}
            className='group flex flex-col overflow-hidden rounded-lg 
            bg-surface-200 shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-md'>

            <div className='relative aspect-video w-full overflow-hidden'>
                <img
                    src={thumbnail}
                    alt={title}
                    className='h-full w-full object-cover transition-transform 
                    group-hover:scale-105' />
                <span className='absolute top-3 left-3 rounded-full bg-white/90 
                px-2.5 py-1 text-xs font-semibold text-brand-600'>
                    {category}
                </span>

                <button
                    onClick={handleToggleFavorite}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center 
                    justify-center rounded-full bg-white/50 text-lg transition-all 
                    duration-200 hover:scale-110 hover:bg-white
                     hover:text-red-500 hover:shadow-lg active:scale-95"
                    aria-label="Toggle favorite">
                    <Icon name={isFavorite ? 'heart-fill' : 'heart'}
                        color={isFavorite ? 'red' : ''}
                    />
                </button>
            </div>

            <div className='flex flex-1 flex-col gap-2 p-4'>
                <h3 className='line-clamp-2 font-semibold text-slate-800'>
                    {title}
                </h3>


                <div className='mt-auto flex items-center justify-between pt-2'>
                    <div className='flex items-center gap-1 text-sm text-amber-500'>
                        <Icon name='star' color="#FAD814" />
                        <span className='font-semibold'>{rating.toFixed(1)}</span>
                    </div>
                    <span className='flex gap-1 items-center text-sm rounded-full
                     bg-slate-100 px-2 py-1 text-slate-600'>
                        <Icon name='tag' />
                        {level}
                    </span>
                </div>

                <div className='mt-auto flex items-center justify-between pt-2'>
                    <p className='text-sm text-slate-500'>{instructor}</p>
                    <p className="text-lg font-bold text-brand-600">
                        ${price.toLocaleString('en-US')}
                    </p>
                </div>

            </div>

        </Link >
    )
}