import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-5 text-center relative overflow-hidden">
      {/* Decorative Animated Background Circles */}
      <div className="absolute w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse -top-10 -left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse -bottom-10 -right-10"></div>

      {/* Animated 404 Heading */}
      <div className="relative z-10 flex items-center justify-center gap-2 select-none">
        <span className="text-8xl md:text-9xl font-extrabold text-gray-800">
          4
        </span>
        <span className="text-8xl md:text-9xl font-extrabold text-red-500 inline-block animate-bounce">
          0
        </span>
        <span className="text-8xl md:text-9xl font-extrabold text-gray-800">
          4
        </span>
      </div>

      {/* Message */}
      <h2 className="relative z-10 text-2xl md:text-4xl font-bold text-gray-800 mt-4">
        Oops! Page Not Found
      </h2>
      <p className="relative z-10 text-gray-600 max-w-md mt-2 mb-8 text-base md:text-lg">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      {/* Animated Action Button */}
      <Link
        to="/"
        className="relative z-10 inline-flex items-center gap-2 bg-black text-white font-bold text-lg px-8 py-3 rounded-lg shadow-lg hover:bg-red-500 hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
      >
        <span>←</span>
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
