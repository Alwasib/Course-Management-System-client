import { useContext, useState } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { toast } from 'react-toastify';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import useTitle from '../hooks/useTitle';

const AddCourses = () => {
  useTitle("Add Courses");
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState({
    title: '',
    description: '',
    imageUrl: '',
    duration: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    const newCourse = {
      ...course,
      email: user.email,
      instructor: user.displayName,
      totalSeats: 10, // 🔒 Fixed value that can't be changed by user
      createdAt: new Date().toISOString()
    };

    fetch('https://assignment-eleven-server-psi.vercel.app/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCourse)
    })
      .then(res => {
        if (res.ok) {
          toast.success("Course added successfully");
          setCourse({ title: '', description: '', imageUrl: '', duration: '' });
        } else {
          toast.error("Failed to add course");
        }
      })
      .catch(err => {
        console.error(err);
        toast.error("Error adding course");
      });
  };

  return (
    <div>
      <Navbar />
      <div className="px-4 py-8 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Add a New Course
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
              placeholder="Enter course title"
              value={course.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Short Description</label>
            <textarea
              name="description"
              placeholder="Brief description about the course"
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
              placeholder="Paste course banner image URL"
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
              placeholder="e.g. 4 weeks, 1 month, etc."
              value={course.duration}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* 🔒 No field for totalSeats so users can't see or modify it */}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg shadow-sm"
          >
            Submit Course
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default AddCourses;
