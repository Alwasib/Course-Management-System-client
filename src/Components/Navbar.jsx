import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router"; 
import { AuthContext } from "../AuthProvider/AuthProvider";
import logo from "../../src/assets/icons8-course-assign-48.png";

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate=useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        setDropdownOpen(false);
        navigate('/');
      })
      .catch((err) => {
        console.error("Logout failed:", err);
      });
  };

  const allMenuLinks = (
    <>
      <li>
        <NavLink to="/" className="text-[#13131380] text-[16px] font-semibold" onClick={() => setMenuOpen(false)}>Home</NavLink>
      </li>
      <li>
        <NavLink to="/courses" className="text-[#13131380] text-[16px] font-semibold" onClick={() => setMenuOpen(false)}>Courses</NavLink>
      </li>
      <li>
        <NavLink to="/addCourses" className="text-[#13131380] text-[16px] font-semibold" onClick={() => setMenuOpen(false)}>Add Course</NavLink>
      </li>
      <li>
        <NavLink to="/manageCourses" className="text-[#13131380] text-[16px] font-semibold" onClick={() => setMenuOpen(false)}>Manage Courses</NavLink>
      </li>
      <li>
        <NavLink to="/enroll" className="text-[#13131380] text-[16px] font-semibold" onClick={() => setMenuOpen(false)}>Enrolled Courses</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      {/* Left */}
      <div className="navbar-start flex items-center gap-2">
        {/* Mobile Dropdown */}
        <div className="dropdown lg:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-ghost btn-circle"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {menuOpen && (
            <ul className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 z-50">
              {allMenuLinks}
            </ul>
          )}
        </div>

        {/* Logo */}
        <div className="hidden lg:flex items-center gap-2">
          <img className="w-[50px] h-[50px]" src={logo} alt="logo" />
          <Link to="/" className="btn btn-ghost normal-case text-xl font-pacifico text-[#0E3B54]">
            CMS PRO
          </Link>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {allMenuLinks}
        </ul>
      </div>

      {/* Right */}
      <div className="navbar-end flex items-center gap-3">
        {!user && (
          <>
            <Link to="/course/login">
              <button className="btn bg-[#59C6D2] text-white">Login</button>
            </Link>
            <Link to="/course/registration">
              <button className="btn bg-[#0EA106] text-white">Register</button>
            </Link>
          </>
        )}

        {user && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full overflow-hidden border border-gray-300">
                <img
                  src={user.photoURL || "https://via.placeholder.com/150"}
                  alt="User Profile"
                  title={user.displayName || "User"}
                />
              </div>
            </button>

            {dropdownOpen && (
              <ul className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-20">
                <li className="px-4 py-2 border-b border-gray-200">
                  <span className="block font-semibold">
                    {user.displayName || "No Name"}
                  </span>
                  <span className="block text-sm text-gray-500 truncate">
                    {user.email}
                  </span>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
