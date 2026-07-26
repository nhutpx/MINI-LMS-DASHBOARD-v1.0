import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { logout } from "../../features/auth/authSlice";
import Icon from "../atooms/Icons";

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors 
        ${isActive ? 'bg-brand-50 text-brand-600'
        : 'text-slate-600 hover:bg-slate-50'
    }`

export default function Sidebar() {
    const user = useAppSelector((state) => state.auth.user)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const handlelogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <aside className="flex w-64 shrink-0 flex-col justify-between
        border-r border-slate-200 bg-surface-2 p-4">
            <div>
                <div className="mb-6 px-2">
                    <div className="flex gap-2 justify-between">
                        <p className="text-lg font-bold text-brand-600">LMS</p>
                        <button
                            onClick={handlelogout}
                            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-500 hover:bg-red-50">
                            <Icon name="logout" /> Logout
                        </button>
                    </div>
                    {user && (
                        <p className="mt-1 text-xs text-slate-400">
                            Hello, {user.name}
                        </p>
                    )}
                </div>

                <nav className="flex flex-col gap-1">
                    <NavLink to='/dashboard' end className={linkClass}>
                        <Icon name="dashboard" />Dashboard
                    </NavLink>
                    <NavLink to='/dashboard/my-courses'
                        className={linkClass}>
                        <Icon name="user-graduate" />My Courses
                    </NavLink>

                    <NavLink to='/dashboard/favorites' className={linkClass}>
                        <Icon name="heart" color="red" size={20} />Favorites
                    </NavLink>
                </nav>
            </div>
        </aside>
    )
}