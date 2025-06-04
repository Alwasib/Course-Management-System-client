import React, { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../AuthProvider/AuthProvider";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const CourseDetails = () => {
  const course = useLoaderData();
  const { user } = useContext(AuthContext);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:3000/enroll/status?email=${user.email}&courseId=${course._id}`)
        .then(res => {
          setEnrolled(res.data.enrolled);
        });
    }
  }, [user, course._id]);

  const handleEnroll = () => {
    if (!user) return;

    axios.post('http://localhost:3000/enroll', {
      email: user.email,
      courseId: course._id
    }).then(() => {
      setEnrolled(true);
    });
  };

  return (
   <div>
    <Navbar></Navbar>
    <div className="my-4"><h2 className="font-extrabold text-4xl text-center">Details page</h2></div>
   <div className="max-w-4xl lg:my-8 mx-auto px-4 py-10 bg-gradient-to-b from-white to-slate-100 shadow-2xl rounded-3xl">
  <div className="overflow-hidden rounded-3xl shadow-md">
    <img
      src={course.imageUrl}
      alt={course.title}
      className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
    />
  </div>

  <div className="mt-6">
    <h2 className="text-4xl font-extrabold text-gray-800 mb-4">{course.title}</h2>
    <p className="text-gray-700 leading-relaxed text-base mb-4">
      {course.description || "No description available."}
    </p>
    <p className="text-lg font-medium text-indigo-700">📅 Duration: {course.duration}</p>
  </div>

  <div className="mt-8">
    <button
      className={`w-full md:w-auto px-6 py-3 rounded-full text-white font-semibold shadow-md transition-all duration-300 ${
        enrolled
          ? "bg-green-600 cursor-default"
          : user
          ? "bg-blue-600 hover:bg-blue-700"
          : "bg-gray-400 cursor-not-allowed"
      }`}
      onClick={handleEnroll}
      disabled={!user || enrolled}
    >
      {enrolled ? "✅ Enrolled" : user ? "🎓 Enroll Now" : "🔒 Login to Enroll"}
    </button>
  </div>
</div>

    <Footer></Footer>
   </div>
  );
};

export default CourseDetails;
