import React from "react";
import CourseCard from "../components/CourseCard";
import useFetchCourses from "../hooks/useFetchCourses";

const Courses = () => {
  const { courses, loading } = useFetchCourses();

  if (loading)
    return <p className="text-center mt-20 text-gray-500 text-xl">Loading courses...</p>;

  return (
    <div className="container mx-auto p-8 pt-24">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-10">
        Available Courses 🎓
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
