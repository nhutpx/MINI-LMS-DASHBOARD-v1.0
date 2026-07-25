import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <aside className="w-56 border-r border-gray-200 bg-white p-5">Sidebar placeholder</aside>
            <section className="flex-1 p-6">
                <Outlet />
            </section>
        </div>
    )
}
