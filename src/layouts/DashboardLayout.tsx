import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "./Header";

export default function MainLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            <Header/>
            <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6">
                <Outlet />
            </main>
            </div>
        </div>
    )
}
