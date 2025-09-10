import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const mockCourse = {
  id: 1,
  title: "React for Beginners",
  instructor: "John Doe",
  description:
    "Learn React from scratch with hands-on projects and modern best practices.",
  price: 49.99,
  lessons: [
    { id: 1, title: "Introduction to React" },
    { id: 2, title: "Components & Props" },
    { id: 3, title: "State & Lifecycle" },
    { id: 4, title: "Hooks Deep Dive" },
    { id: 5, title: "Project: Course Platform" },
  ],
};

const CourseDetails = () => {
  const { courseId } = useParams();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.title = `Course: ${mockCourse.title}`;
  }, []);

  const handleLessonComplete = () => {
    setProgress((prev) => Math.min(prev + 20, 100)); // 5 lessons = 20% each
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 pt-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-gray-800 rounded-2xl p-8 shadow-xl">
          <h1 className="text-4xl font-bold">{mockCourse.title}</h1>
          <p className="mt-2 text-gray-400">Instructor: {mockCourse.instructor}</p>
          <p className="mt-4 text-lg text-gray-300">{mockCourse.description}</p>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-2xl font-semibold text-green-400">
              ${mockCourse.price}
            </p>
            <Link
              to="/courses"
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow hover:opacity-90 transition"
            >
              Back to Courses
            </Link>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold">Your Progress</h2>
          <div className="w-full bg-gray-700 rounded-full h-4 mt-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-400">{progress}% completed</p>
        </div>

        {/* Lessons */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold">Lessons</h2>
          <ul className="mt-4 space-y-4">
            {mockCourse.lessons.map((lesson) => (
              <li
                key={lesson.id}
                className="flex justify-between items-center bg-gray-800 p-4 rounded-xl shadow hover:bg-gray-700 transition"
              >
                <span>{lesson.title}</span>
                <button
                  onClick={handleLessonComplete}
                  className="px-4 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Mark Complete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
