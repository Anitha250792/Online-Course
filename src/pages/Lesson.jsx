import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const mockLessons = [
  {
    id: 1,
    title: "Introduction to React",
    videoUrl: "https://www.youtube.com/embed/dGcsHMXbSOA",
    content:
      "In this lesson, we’ll explore the basics of React and why it’s so powerful for building modern web applications.",
  },
  {
    id: 2,
    title: "Components & Props",
    videoUrl: "https://www.youtube.com/embed/MhkGQAoc7bc",
    content:
      "Learn how to build reusable components and pass data using props.",
  },
  {
    id: 3,
    title: "State & Lifecycle",
    videoUrl: "https://www.youtube.com/embed/35lXWvCuM8o",
    content:
      "Understand how React manages state and lifecycle methods.",
  },
];

const Lesson = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const foundLesson = mockLessons.find((l) => l.id === parseInt(lessonId));
    setLesson(foundLesson || null);
    setCompleted(false);
    if (foundLesson) {
      document.title = `Lesson: ${foundLesson.title}`;
    }
  }, [lessonId]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100">
        <h1 className="text-2xl font-bold">Lesson not found</h1>
      </div>
    );
  }

  const handleNavigation = (direction) => {
    const currentIndex = mockLessons.findIndex((l) => l.id === lesson.id);
    if (direction === "prev" && currentIndex > 0) {
      navigate(`/courses/1/lessons/${mockLessons[currentIndex - 1].id}`);
    }
    if (direction === "next" && currentIndex < mockLessons.length - 1) {
      navigate(`/courses/1/lessons/${mockLessons[currentIndex + 1].id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100 pt-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Video Section */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
          <iframe
            width="100%"
            height="480"
            src={lesson.videoUrl}
            title={lesson.title}
            frameBorder="0"
            allowFullScreen
            className="rounded-t-2xl"
          ></iframe>
          <div className="p-6">
            <h1 className="text-3xl font-bold text-white">{lesson.title}</h1>
            <p className="mt-4 text-gray-300 leading-relaxed">
              {lesson.content}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => handleNavigation("prev")}
            className="px-5 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition"
          >
            ⏮ Prev
          </button>

          <button
            onClick={() => setCompleted(true)}
            className={`px-5 py-2 rounded-lg transition ${
              completed
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {completed ? "✅ Completed" : "Mark Complete"}
          </button>

          <button
            onClick={() => handleNavigation("next")}
            className="px-5 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition"
          >
            Next ⏭
          </button>
        </div>

        {/* Back to Course */}
        <div className="text-center mt-10">
          <Link
            to="/courses/1"
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:opacity-90 transition"
          >
            ⬅ Back to Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
