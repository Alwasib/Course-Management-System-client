import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router"; 
import { AuthContext } from "../AuthProvider/AuthProvider";
import logo from "../../src/assets/icons8-course-assign-48.png";

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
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
      })
      .catch((err) => {
        console.error("Logout failed:", err);
      });
  };

  // Links for logged-in users
  const loggedInLinks = (
    <>
      <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/jobs"
        >
          Jobs
        </NavLink>
      </li>
      <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/add-job"
        >
          Add Job
        </NavLink>
      </li>
    </>
  );

  // Links for guests (not logged in)
  const guestLinks = (
    <>
     <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/jobs"
        >
          Jobs
        </NavLink>
      </li>
      <li>
        <NavLink
          className="text-[#13131380] text-[16px] font-semibold"
          to="/add-job"
        >
          Add Job
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start flex items-center gap-2">
        {/* Mobile Dropdown */}
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
          >
            {user ? loggedInLinks : guestLinks}
            {!user && (
              <>
                <li>
                  <Link to="/course/login">Login</Link>
                </li>
                <li>
                  <Link to="/course/registration">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Logo */}
        <img className="w-[50px] h-[50px]" src={logo} alt="logo" />
        <Link
          to="/"
          className="btn btn-ghost normal-case text-xl font-pacifico text-[#0E3B54]"
        >
          CMS PRO
        </Link>
      </div>

      {/* Center Links for large screens */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {user ? loggedInLinks : guestLinks}
        </ul>
      </div>

      {/* Right side buttons / user profile */}
      <div className="navbar-end flex items-center gap-3">
        {!user ? (
          <>
            <Link to="/course/login">
              <button className="btn bg-[#59C6D2] text-white">Login</button>
            </Link>
            <Link to="/course/registration">
              <button className="btn bg-[#0EA106] text-white">Register</button>
            </Link>
          </>
        ) : (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="btn btn-ghost btn-circle avatar"
              aria-label="User profile dropdown"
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
