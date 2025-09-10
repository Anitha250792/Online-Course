export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-50 flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl font-extrabold text-indigo-900 mb-4">
          Learn Anytime, Anywhere 🚀
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mb-6">
          Join thousands of learners and boost your skills with expert-led online courses.
        </p>
        <a
          href="/courses"
          className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition"
        >
          Browse Courses
        </a>
      </div>
    </div>
  );
}
