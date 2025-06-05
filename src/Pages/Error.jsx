import React from 'react';
import { Link } from 'react-router';
import error from '../../src/assets/error.jpg'
import useTitle from '../hooks/useTitle'
const Error = () => {
    useTitle("Error page")
    return (
         <div className="w-11/12 mx-auto">
        <div className="flex justify-center">
          <div className="mt-12 lg:mt-36 space-y-4 mb-16 lg:mb-36 w-full max-w-2xl px-4">
            <div className="w-full shadow-2xl rounded-2xl">
              <img className="w-full rounded-2xl" src={error} alt="Error" />
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-pink-400 text-center">
              404 - Page Not Found
            </h1>
            <p className="text-center text-[#0F0F0F] font-medium text-sm sm:text-base">
              Oops! The page you're looking for doesn't exist.
            </p>
            <div className="flex justify-center">
              <Link to="/">
                <button className="py-2 sm:py-3 px-4 sm:px-6 bg-[#09982F] text-white font-bold text-base sm:text-lg rounded-xl">
                  Go Back Home
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Error;