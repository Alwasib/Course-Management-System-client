import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const LatestCourse = () => {
  const [latestCourses, setLatestCourses] = useState([]);

  useEffect(() => {
    fetch("https://assignment-eleven-server-psi.vercel.app/latest-courses")
      .then(res => res.json())
      .then(data => setLatestCourses(data));
  }, []);

  return (
    <div className="px-4 py-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Latest Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestCourses?.map(course => (
          <div key={course._id} className="border rounded-lg p-4 shadow-md">
            <img src={course.
imageUrl} alt={course.title} className="w-full h-48 object-cover rounded" />
            <h3 className="text-xl font-semibold mt-3">{course.title}</h3>
           <p className="text-sm text-gray-500 mt-1">
  Added on: {new Date(course.createdAt).toLocaleDateString()}
</p>
            {/* Add more fields if you want */}
            <Link
              to={`/course/${course._id}`}
              className="mt-4 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestCourse;
