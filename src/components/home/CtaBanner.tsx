import { Link } from "react-router-dom";

function CtaBanner() {
    return (
        <section className="py-5 w-full">
            <div className="mx-auto max-w-7xl 
                    rounded-2xl bg-linear-to-br from-indigo-600
                 to-blue-500 px-8 py-14 text-center">

                <h2 className="text-2xl font-bold
                     text-white sm:text-3xl">
                    Ready to start learning?
                </h2>
                <p className="mt-3 text-indigo-100">
                    Join thousands of students and start your journey
                    to success today.
                </p>
                <Link
                    to="/courses"
                    className="mt-6 inline-block rounded-lg bg-white 
                         px-6 py-3 font-semibold text-indigo-600 transition
                         hover:bg-gray-100"
                >
                    Get Started for Free
                </Link>
            </div>
        </section>
    );
}

export default CtaBanner;