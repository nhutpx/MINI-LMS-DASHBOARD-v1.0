import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import HomePage from "../pages/HomePage";
import CoursesPage from "../pages/CoursesPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import CourseDetailPage from "../pages/CourseDetailPage";
import MyCoursesPage from "../pages/dashboard/MyCoursesPage";
import PrivateRoute from "../common/PrivateRoute";
import FavoritePage from "../pages/FavoritePage";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="courses" element={<CoursesPage />} />
                <Route path="courses/:id" element={<CourseDetailPage />} />
                <Route path="login" element={<LoginPage />} />
            </Route>

            <Route element={<PrivateRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="my-courses" element={<MyCoursesPage />} />
                    <Route path="favorites" element={<FavoritePage/>}/>
                </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}
