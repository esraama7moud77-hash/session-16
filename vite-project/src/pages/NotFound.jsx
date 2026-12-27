import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold text-red-500">404 - Page Not Found</h1>
      <Link to="/" className="bg-black text-white px-5 py-2 rounded font-bold">
        Back to Home
      </Link>
    </div>
  );
}
