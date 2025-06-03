import React from 'react';
import logo from '../../src/assets/icons8-course-assign-48.png'
import logo1 from '../../src/assets/facebook.png'
import logo2 from '../../src/assets/linkedin-icon 1.png'
import logo3 from '../../src/assets/Youtube.png'
import logo4 from '../../src/assets/twitter-logo-2 3.png'
import { NavLink } from 'react-router';
const Footer = () => {
    return (
        <div>
             <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Logo and slogan */}
        <div>
          <div className='hidden lg:flex items-center gap-2'>
                    <a className="btn btn-ghost text-xl text-[28px] font-bold font-pacifico text-white">CMS PRO</a>
                    <img className='w-[70px] h-[70px]' src={logo} alt="logo" />
                  </div>
          <div >
           <ul className="flex space-x-4 mt-4">
             <li><a href="https://www.facebook.com/sheikh.minan" target="_blank" rel="noopener noreferrer"><img className="w-6 h-6 md:w-8 md:h-8" src={logo1} alt="Facebook" /></a></li>
        <li><a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer"><img className="w-6 h-6 md:w-8 md:h-8" src={logo2} alt="LinkedIn" /></a></li>
        <li><a href="https://www.youtube.com/@arpanetgamer2869" target="_blank" rel="noopener noreferrer"><img className="w-6 h-6 md:w-8 md:h-8" src={logo3} alt="YouTube" /></a></li>
        <li><a href="https://x.com/al_wasib5" target="_blank" rel="noopener noreferrer"><img className="w-6 h-6 md:w-8 md:h-8" src={logo4} alt="Twitter" /></a></li>
           </ul>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><NavLink className="hover:text-white text-[16px] font-semibold" to="/">Home</NavLink></li>
    <li><NavLink className="hover:text-white text-[16px] font-semibold" to="/">Jobs</NavLink></li>
    <li><NavLink className="hover:text-white text-[16px] font-semibold" to="/">Add Jobs</NavLink></li>
          </ul>
        </div>

        {/* Column 3: Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">FAQ</a></li>
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        © {new Date().getFullYear()} CourseX. All rights reserved.
      </div>
    </footer>
            
        </div>
    );
};

export default Footer;