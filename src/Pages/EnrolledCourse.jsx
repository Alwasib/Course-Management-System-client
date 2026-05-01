import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { toast } from "react-toastify";
import { AuthContext } from "../AuthProvider/AuthProvider";
import useTitle from '../hooks/useTitle'

const EnrolledCourses = () => {
  useTitle("Enrolled Courses");
  const { user } = useContext(AuthContext);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  useEffect(() => {
    if (user) {
      axios
        .get("https://assignment-eleven-server-psi.vercel.app/enrollments?email=" + user.email)
        .then((res) => setEnrolledCourses(res.data))
        .catch(() => toast.error("Failed to fetch enrolled courses"));
    }
  }, [user]);

  const handleRemove = (id) => {
    axios
      .delete(`https://assignment-eleven-server-psi.vercel.app/enrollments/${id}`)
      .then((res) => {
        if (res.data.deletedCount > 0) {
          setEnrolledCourses((prev) => prev.filter((item) => item._id !== id));
          toast.success("Enrollment removed successfully");
        }
      })
      .catch(() => toast.error("Failed to remove enrollment"));
  };

  return (
    <div>
      <Navbar />
      <div className="px-4 py-8 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">My Enrolled Courses</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm md:text-base border rounded-lg shadow-md">
            <thead className="bg-slate-300 text-xs md:text-sm">
              <tr>
                <th className="px-2 md:px-4 py-2 border">Image</th>
                <th className="px-2 md:px-4 py-2 border">Title</th>
                <th className="px-2 md:px-4 py-2 border hidden sm:table-cell">Description</th>
                <th className="px-2 md:px-4 py-2 border">Duration</th>
                <th className="px-2 md:px-4 py-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {enrolledCourses.map((item) => (
                <tr key={item._id} className="text-center border-b">
                  <td className="border px-2 py-2">
                    <img
                      src={item.course?.imageUrl}
                      alt={item.course?.title}
                      className="w-16 h-10 md:w-20 md:h-12 object-cover rounded mx-auto"
                    />
                  </td>
                  <td className="border px-2 py-2">{item.course?.title}</td>
                  <td className="border px-2 py-2 hidden sm:table-cell">
                    {item.course?.description?.slice(0, 60)}...
                  </td>
                  <td className="border px-2 py-2">{item.course?.duration}</td>
                  <td className="border px-2 py-2">
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-xs md:text-sm rounded"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {enrolledCourses.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    You have not enrolled in any courses yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EnrolledCourses;
