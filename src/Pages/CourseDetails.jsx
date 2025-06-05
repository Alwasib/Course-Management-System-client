import React, { useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../AuthProvider/AuthProvider";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import useTitle from '../hooks/useTitle'
const CourseDetails = () => {
    useTitle("Course Details");
  const course = useLoaderData();
  const { user } = useContext(AuthContext);
  const [enrolled, setEnrolled] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");

  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:3000/enroll/status?email=${user.email}&courseId=${course._id}`)
        .then((res) => {
          setEnrolled(res.data.enrolled);
        });
    }
  }, [user, course._id]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/reviews?courseId=${course._id}`)
      .then((res) => setReviews(res.data));
  }, [course._id]);

  const handleEnroll = () => {
    if (!user) return;

    axios
      .post("http://localhost:3000/enroll", {
        email: user.email,
        courseId: course._id,
      })
      .then(() => {
        setEnrolled(true);
      });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user || !newReview.trim()) return;

    axios
      .post("http://localhost:3000/reviews", {
        courseId: course._id,
        email: user.email,
        comment: newReview,
      })
      .then((res) => {
        setReviews([...reviews, res.data]);
        setNewReview("");
      });
  };

  return (
    <div>
      <Navbar />
      <div className="my-4">
        <h2 className="font-extrabold text-4xl text-center">Course Details</h2>
      </div>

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

        {/* Review Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">💬 Reviews</h3>

          {reviews.length > 0 ? (
            <ul className="space-y-4 mb-6">
              {reviews.map((r, index) => (
                <li key={index} className="bg-white p-4 rounded-lg shadow">
                  <p className="text-sm text-gray-600">👤 {r.email}</p>
                  <p className="mt-1">{r.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 mb-4">No reviews yet.</p>
          )}

          {user && (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
              <textarea
                className="p-3 border rounded-lg focus:outline-blue-400"
                rows="3"
                placeholder="Write your review..."
                value={newReview}
                onChange={(e) => setNewReview(e.target.value)}
              />
              <button
                type="submit"
                className="self-start px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CourseDetails;
