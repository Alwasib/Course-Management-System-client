// ManageCourses.jsx
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router'; // ✅ Fixed import
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../AuthProvider/AuthProvider';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import useTitle from '../hooks/useTitle';

const ManageCourses = () => {
  useTitle("Manage Courses");

  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");
       const res = await axios.get(`https://assignment-eleven-server-psi.vercel.app/my-courses?email=${user.email}`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});


        setCourses(res.data);
      } catch (err) {
        console.error("Failed to load courses:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchCourses();
    }
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "This course will be deleted permanently!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`https://assignment-eleven-server-psi.vercel.app/courses/${id}`);
          setCourses(prev => prev.filter(course => course._id !== id));
          Swal.fire('Deleted!', 'Your course has been deleted.', 'success');
        } catch (err) {
          console.error("Delete failed:", err);
          Swal.fire('Error!', 'Could not delete course.', 'error');
        }
      }
    });
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Manage Your Courses</h2>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">Title</th>
              <th className="py-2 px-4 border">Short Description</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses?.map(course => (
              <tr key={course._id} className="text-center">
                <td className="py-2 px-4 border">{course.title}</td>
                <td className="py-2 px-4 border">{course.description?.slice(0, 50)}...</td>
                <td className="py-2 px-4 border space-x-2">
                  <Link to={`/edit-course/${course._id}`}>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded">Edit</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">No courses found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
};

export default ManageCourses;
