import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className='flex min-h-[70vh] flex-col items-center 
    justify-center gap-4 text-center'>
      <p className='text-6xl font-bold text-brand-500'>404</p>
      <h1 className='text-2xl font-bold text-gray-700'>Page Not Found</h1>
      <p className='text-gray-500'>The page you are looking for does not exist.</p>
      <Link to='/' className="rounded-lg bg-brand-500 px-5 py-2.5 
      font-semibold text-white hover:bg-brand-600">
        Go back home
      </Link>
    </div>

  )
}