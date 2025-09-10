import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  const { user, enroll } = useContext(UserContext);
  const isEnrolled = user.enrolledCourses.includes(course.id);

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition duration-300">
      <img
        src={course.image || "https://source.unsplash.com/400x200/?online-course"}
        alt={course.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">{course.title}</h2>
        <p className="text-sm text-gray-500 mt-1">By {course.instructor || "Unknown"}</p>
        <p className="mt-3 text-lg font-semibold text-green-600">${course.price}</p>

        {!isEnrolled ? (
          <button
            onClick={() => enroll(course.id)}
            className="mt-4 w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow hover:opacity-90 transition"
          >
            Enroll Now
          </button>
        ) : (
          <span className="mt-4 block text-center text-sm bg-green-100 text-green-700 py-1 rounded">
            ✅ Enrolled
          </span>
        )}

        <Link
          to={`/courses/${course.id}`}
          className="block mt-3 text-center text-blue-600 hover:underline"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
