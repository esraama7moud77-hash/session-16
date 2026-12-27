import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="shadow-md bg-white">
      <div className="container mx-auto p-5 flex justify-between items-center">
        <Link to="/" className="text-4xl font-bold text-red-500">
          Portfolio
        </Link>

        <ul className="flex gap-5">
          <li>
            <Link
              className="text-xl font-bold hover:text-red-500 transition"
              to="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="text-xl font-bold hover:text-red-500 transition"
              to="/food"
            >
              Food
            </Link>
          </li>
          <li>
            <Link
              className="text-xl font-bold hover:text-red-500 transition"
              to="/drinks"
            >
              Drinks
            </Link>
          </li>
          <li>
            <Link
              className="text-xl font-bold hover:text-red-500 transition"
              to="/login"
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
