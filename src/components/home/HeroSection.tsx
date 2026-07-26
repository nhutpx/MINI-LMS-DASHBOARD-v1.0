import { Link } from "react-router-dom";
import Icon from "../atooms/Icons";

export default function HeroSection() {
    const features: string[] = ["Lifetime Access", "Expert Instructors", "Certificate of Completion"];

    return (
        <section className="flex flex-col items-center px-6 py-5 mb-5 text-center">
            {/* Badge nhỏ phía trên tiêu đề */}
            <span className="mb-6 inline-flex items-center gap-1 rounded-full
             bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                New courses available
            </span>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
                Unlock Your Potential with{" "}
                <span className="text-indigo-600">Expert-Led</span> Courses
            </h1>

            <p className="mt-5 max-w-2xl text-gray-600">
                Master the latest skills in coding, design, and business. Learn from industry
                experts and take your career to the next level.
            </p>

            {/* 2 nút CTA — nút chính (filled) và nút phụ (outline) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                    to="/courses"
                    className="inline-flex items-center justify-center gap-2 rounded-lg
                     bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
                >
                    Browse Courses
                    <Icon name="arrow-right" size={18} color="#ffffff" />
                </Link>
                <Link
                    to="/login"
                    className="inline-flex items-center justify-center rounded-lg border
                     border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    Start Free Trial
                </Link>
            </div>

            {/* 3 render bằng .map() vì đây là lặp lại */}
            <ul className="mt-8 flex flex-col gap-3 text-sm text-gray-600 sm:flex-row sm:gap-8">
                {features.map((feature) => (
                    <li key={feature} className="flex items-center justify-center gap-1.5">
                        <Icon name="check-circle" size={16} color="#22c55e" />
                        {feature}
                    </li>
                ))}
            </ul>
        </section>
    );
}
