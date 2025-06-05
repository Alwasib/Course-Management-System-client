import React from 'react';
import Sliders from './Sliders';
import image from '../../src/assets/cms.png'
import image2 from '../../src/assets/course.jpg'
import { IoIosArrowDroprightCircle } from 'react-icons/io';
import { FaArrowRight, FaLock, FaMagic, FaRegCalendarAlt, FaSearch, FaStar, FaTags } from 'react-icons/fa';
import { CiMemoPad } from 'react-icons/ci';
import { PiChalkboardTeacherBold } from 'react-icons/pi';
import LatestCourse from './LatestCourse';
import PopularCourses from './PopularCourses';
const Banner = () => {
    return (
        <div className='w-11/12 mx-auto my-8'>
            <section>
                <Sliders></Sliders>
            </section>
            <section>
                <LatestCourse></LatestCourse>
            </section>
            <section>
                <div className=' mt-4 bg-[#E8EEF3] rounded-lg py-12 px-4 lg:px-12 lg:flex items-center gap-8 lg:gap-20'>
            <div>
                <img className='rounded-md lg:w-[1200px] lg:h-[400px]' src={image} alt="" />
            </div>
            <div>
                <div className=' w-20 h-1 bg-green-600 border-0 mt-4 lg:mt-0'></div>
                <h2 className='font-bold mt-3 text-blue-800'>Import</h2>
                <h2 className='lg:text-[52px] font-bold mt-6 w-11/12'>Course Progress Tracking & Analytics</h2>
                <p className='text-start mt-6 text-gray-500 lg:w-[700px]'>As students engage with video lectures, assignments, and quizzes, their completion status is automatically updated and reflected as a percentage of the overall course. Instructors gain access to aggregated analytics showing student engagement, dropout rates, and module-level performance, helping them identify knowledge gaps and improve course effectiveness.</p>
               <div className='flex items-center gap-1 mt-4'>
  <h2 className='font-bold text-blue-800'>Read More</h2>
  <a href="#">
    <IoIosArrowDroprightCircle className="text-blue-800" size={20} />
  </a>
</div>
            </div>
        </div>
            </section>
            <section>
                <PopularCourses></PopularCourses>
            </section>
            <section className="flex flex-col-reverse my-12 lg:flex-row items-center gap-10 px-6 md:px-16 py-12 bg-[#64748B20] rounded-lg">
                <div className="lg:w-1/2 text-center lg:text-left">
        <p className="text-cyan-500 text-lg font-medium">Enroll</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Seamless Course Enrollment</h2>
        <p className="text-gray-600 mb-6">
          No more complicated sign-ups or confusing processes! Enroll in courses with just a few clicks and start learning right away — whenever you’re ready.
        </p>
        <ul className="space-y-3 text-left">
          <li className="flex items-start gap-2">
        
            <CiMemoPad className="text-cyan-500 mt-1"/>
            <span className="font-semibold"> Browse and choose courses effortlessly</span>
          </li>
          <li className="flex items-start gap-2">
            
            <PiChalkboardTeacherBold className="text-cyan-500 mt-1"/>
            <span className="font-semibold"> Enroll instantly with one-click registration</span>
          </li>
          <li className="flex items-start gap-2">
           
            <FaLock className="text-cyan-500 mt-1" />
            <span className="font-semibold">Secure enrollment with user authentication</span>
          </li>
          <li className="flex items-start gap-2">
          
            <FaRegCalendarAlt className="text-cyan-500 mt-1"/>
            <span className="font-semibold"> Track enrollment history and active courses</span>
          </li>
        </ul>
        <div className="mt-6">
         
          <button className="btn bg-[#59C6D2] text-white">Show More <FaArrowRight /></button>
        </div>
      </div>

     
      <div className="lg:w-1/2 flex justify-center">
        <img  src={image2} alt="Organise Mockup" className="max-w-full h-auto rounded-xl" />
      </div>
            </section>
        </div>
    );
};

export default Banner;