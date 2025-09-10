import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-indigo-600">
        Online Courses
      </Link>
      <div className="space-x-6">
        <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
        <Link to="/courses" className="text-gray-700 hover:text-indigo-600">Courses</Link>
        <Link to="/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
      </div>
    </nav>
  );
}
