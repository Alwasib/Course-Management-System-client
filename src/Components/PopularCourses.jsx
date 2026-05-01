import { useEffect, useState } from "react";
import { Link } from "react-router";

const PopularCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch('https://assignment-eleven-server-psi.vercel.app/popular-courses')
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <section className="px-4 py-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">🔥 Popular Courses</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {courses?.map(course => (
          <div key={course._id} className="bg-white shadow-lg rounded-xl overflow-hidden p-4">
            <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover rounded" />
            <h3 className="mt-3 text-xl font-semibold">{course.title}</h3>
            <p className="text-gray-600 text-sm mt-1">Enrollments: {course.enrollCount}</p>
            <Link to={`/course/${course._id}`} className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularCourses;
