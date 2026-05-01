import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import axios from 'axios';
import useTitle from '../hooks/useTitle'
const Courses = () => {
    useTitle("All Courses");
    const data = useLoaderData();
    const [reviewCounts, setReviewCounts] = useState({});

    useEffect(() => {
        axios.get("https://assignment-eleven-server-psi.vercel.app/review-counts")
            .then(res => {
                setReviewCounts(res.data);
            });
    }, []);

    return (
        <div>
            <Navbar />
            <div className="px-4 py-8 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">All Courses</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        data?.map(course => (
                            <div
                                key={course._id}
                                className="bg-white shadow-md rounded-2xl overflow-hidden transition hover:shadow-xl flex flex-col"
                            >
                                <img
                                    src={course.imageUrl}
                                    alt={course.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4 flex-grow">
                                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                                    <p className="text-sm text-gray-600">
                                        💬 {reviewCounts[course._id] || 0} Review{reviewCounts[course._id] === 1 ? "" : "s"}
                                    </p>
                                </div>
                                <div className="px-4 pb-4">
                                    <Link to={`/course/${course._id}`}>
                                        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                                            View Details
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Courses;
