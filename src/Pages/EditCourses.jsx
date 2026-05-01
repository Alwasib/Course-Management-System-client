import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { toast } from "react-toastify";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { AuthContext } from "../AuthProvider/AuthProvider";
import useTitle from '../hooks/useTitle'
const EditCourses = () => {
    useTitle("Edit Courses");
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState({
    title: '',
    description: '',
    imageUrl: '',
    duration: ''
  });

  // Fetch course by ID and set to state
  useEffect(() => {
    fetch(`https://assignment-eleven-server-psi.vercel.app/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        setCourse({
          title: data.title,
          description: data.description,
          imageUrl: data.imageUrl,
          duration: data.duration
        });
      })
      .catch(err => {
        console.error(err);
        toast.error("Failed to fetch course data");
      });
  }, [id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    const updatedCourse = {
      ...course,
      email: user.email,
      instructor: user.displayName,
      updatedAt: new Date().toISOString()
    };

    fetch(`https://assignment-eleven-server-psi.vercel.app/courses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedCourse)
    })
      .then(res => {
        if (res.ok) {
          toast.success("Course updated successfully");
          navigate("/manageCourses");
        } else {
          toast.error("Failed to update course");
        }
      })
      .catch(err => {
        console.error(err);
        toast.error("Error updating course");
      });
  };

  return (
    <div>
      <Navbar />
      <div className="px-4 py-8 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Edit Course
        </h2>
        <form
          onSubmit={handleSubmit}
          className="bg-slate-200 shadow-md rounded-xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-1">Course Title</label>
            <input
              type="text"
              name="title"
              value={course.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={course.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-[100px]"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={course.imageUrl}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Duration</label>
            <input
              type="text"
              name="duration"
              value={course.duration}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg shadow-sm"
          >
            Update Course
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default EditCourses;
