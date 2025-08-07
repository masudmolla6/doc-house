import {
  FaBook,
  FaCalendar,
  FaEnvelope,
  FaHome,
  FaList,
  FaUsers,
} from "react-icons/fa";
import { Link, NavLink, Outlet } from "react-router-dom";
import useAdmin from "../hooks/useAdmin";

const Dashboard = () => {
  // ToDo: Get isAdmin from DB
  const [isAdmin] = useAdmin();
  console.log(isAdmin);

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-base-100">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      {/* Main Content Area */}
      <div className="drawer-content p-6">
        <label
          htmlFor="dashboard-drawer"
          className="btn btn-primary drawer-button lg:hidden mb-4"
        >
          Open Menu
        </label>
        <Outlet />
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
        <ul className="menu p-6 w-72 min-h-full bg-base-200 text-base-content space-y-2 shadow-md">
          {/* Logo/Title */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary">
              Doc<span className="text-base-content">House</span>
            </h2>
            <p className="text-sm text-base-content/70">Dashboard Panel</p>
          </div>

          {/* Admin/User Menu */}
          {isAdmin ? (
            <>
              <NavMenu
                to="/dashboard/adminProfile"
                icon={<FaHome />}
                label="Admin Profile"
              />
              <NavMenu
                to="/dashboard/bookings"
                icon={<FaBook />}
                label="Manage Bookings"
              />
              <NavMenu
                to="/dashboard/users"
                icon={<FaUsers />}
                label="All Users"
              />
            </>
          ) : (
            <>
              <NavMenu to="/dashboard/myProfile" icon={<FaHome />} label="My Profile" />
              <NavMenu
                to="/dashboard/reservation"
                icon={<FaCalendar />}
                label="Reservation"
              />
              <NavMenu
                to="/dashboard/myBooking"
                icon={<FaList />}
                label="My Bookings"
              />
            </>
          )}

          <div className="divider my-4"></div>

          {/* Shared Menu */}
          <NavMenu to="/" icon={<FaHome />} label="Home" />
          <NavMenu to="/contact" icon={<FaEnvelope />} label="Contact" />
        </ul>
      </div>
    </div>
  );
};

// ✅ Styled Menu Item
const NavMenu = ({ to, icon, label }) => {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          isActive
            ? "bg-primary text-white font-semibold rounded-md"
            : "hover:bg-base-300 hover:text-base-content rounded-md transition"
        }
      >
        <span className="flex items-center gap-3 p-2 text-lg">
          <span className="text-primary">{icon}</span>
          <span>{label}</span>
        </span>
      </NavLink>
    </li>
  );
};

export default Dashboard;
