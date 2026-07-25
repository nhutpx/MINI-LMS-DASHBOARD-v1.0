import {Outlet} from "react-router-dom";
import  Headers from "./Header";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
        <Headers/>
        <main className="mx-auto max-w-6xl px-6 py-8">
            <Outlet />
        </main>
        <footer className="bg-gray-800 text-white p-4 text-center">
            &copy; 2026 LMS Dashboard. All rights reserved.
        </footer>
    </div>
  );
}
