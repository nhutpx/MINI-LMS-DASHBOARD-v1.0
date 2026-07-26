import { NavLink } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { logout } from '../features/auth/authSlice';

const navItemClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:text-brand-600'
  }`

export default function Header() {
  const user = useAppSelector((state) => state.auth.user)
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggeIn)

  const dispatch = useAppDispatch()
  const navigate = useNavigate()


  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-surface-2/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-lg font-bold text-brand-600">
          LMS<span className="text-slate-800">Dashboard</span>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={navItemClass}>Home</NavLink>
          <NavLink to="/courses" className={navItemClass}>Courses</NavLink>
          <NavLink to="/dashboard" className={navItemClass}>Dashboard</NavLink>
          <NavLink to="/dashboard/favorites" className={navItemClass}>Favorites</NavLink>
        </nav>

        {isLoggedIn ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Hi, {user?.name}</span>
            <button
              onClick={() => { dispatch(logout()); navigate('/') }}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 
              text-left text-sm font-medium text-red-500 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/login" 
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm 
          font-semibold text-white hover:bg-brand-600">
            Login</NavLink>
        )}
      </div>
    </header>
  )
}