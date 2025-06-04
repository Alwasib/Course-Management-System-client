import React from 'react';
import { useLoaderData } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const Courses = () => {
    const data = useLoaderData();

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
                                   
                                </div>
                                <div className="px-4 pb-4">
                                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                                        View Details
                                    </button>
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
