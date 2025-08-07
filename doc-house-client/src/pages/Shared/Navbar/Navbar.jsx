import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../providers/AuthProvider";

const Navbar = () => {
  const {user, logOut}=useContext(AuthContext);
  // console.log(user);
  const handleLogOut=()=>{
    logOut()
    .then(()=>{})
    .catch((error)=>{
      console.error(error);
      
    })
  }
  const navOption = (
    <>
      <li>
        <Link to="/" className="hover:text-blue-500">
          Home
        </Link>
      </li>
      <li>
        <Link to="/services" className="hover:text-blue-500">
          Services
        </Link>
      </li>
      <li>
        <Link to="/secret" className="hover:text-blue-500">
          Secret
        </Link>
      </li>
      <li>
        <Link to="/appointment" className="hover:text-blue-500">
          Appointment
        </Link>
      </li>
      <li>
        <Link to="/dashboard" className="hover:text-blue-500">
          Dashboard
        </Link>
      </li>
    </>
  );

  return (
    <div className="navbar fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 shadow-md text-black">
      <div className="navbar-start">
        {/* Mobile menu button */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-white/90 rounded-box w-52 backdrop-blur-md"
          >
            {navOption}
          </ul>
        </div>

        {/* Brand/Logo */}
        <Link
          to="/"
          className="btn btn-ghost normal-case text-2xl font-bold tracking-wide"
        >
          Doc<span className="text-blue-500">House</span>
        </Link>
      </div>

      {/* Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navOption}</ul>
      </div>

      {/* Login button */}
      <div className="navbar-end">
        {user ? (
          <button
            onClick={handleLogOut}
            className="btn btn-outline btn-sm border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            LogOut
          </button>
        ) : (
          <Link
            to="/login"
            className="btn btn-outline btn-sm border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
