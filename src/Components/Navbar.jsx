import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../src/assets/icons8-course-assign-48.png'

const Navbar = () => {
     const links = <>
    <li><NavLink className="text-[#13131380] text-[16px] font-semibold" to="/">Home</NavLink></li>
    <li><NavLink className="text-[#13131380] text-[16px] font-semibold" to="/">Jobs</NavLink></li>
    <li><NavLink className="text-[#13131380] text-[16px] font-semibold" to="/">Add Jobs</NavLink></li>
    
  </>;
    return (
      <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       {
        links
       }
      </ul>
    </div>
   <div className='hidden lg:flex items-center gap-2'>
          <a className="btn btn-ghost text-xl text-[28px] font-bold font-pacifico text-[#0E3B54]">CMS PRO</a>
          <img className='w-[70px] h-[70px]' src={logo} alt="logo" />
        </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {
        links
       }
    </ul>
  </div>
  <div className="navbar-end">
    <Link to="/course/registration">
                <button className="btn mr-3 bg-[#0EA106] text-white">Register</button>
              </Link>
              <Link to="/course/login">
                <button className="btn bg-[#59C6D2] text-white">Login</button>
              </Link>
  </div>
</div>
    );
};

export default Navbar;