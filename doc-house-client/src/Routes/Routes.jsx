import { createBrowserRouter } from "react-router-dom"
import Main from "../layout/Main"
import Home from "../pages/Home/Home/Home"
import DoctorProfile from "../pages/DoctorProfile/DoctorProfile";
import ServiceDetails from "../pages/ServiceDetails.jsx/ServiceDetails";
import Services from "../pages/Services/Services";
import Signup from "../pages/SignUp/SignUp";
import LogIn from "../pages/LogIn/LogIn";
import Secret from "../pages/Home/Secret/Secret";
import PrivateRoutes from "./PrivateRoutes";
import Appointment from "../pages/Appointment/Appointment";
import Dashboard from "../layout/Dashboard";
import MyBooking from "../pages/Dashboard/MyBooking/MyBooking";
import AllUsers from "../pages/Dashboard/AllUsers/AllUsers";
import AdminRoutes from "./AdminRoutes";
import MyProfile from "../pages/Dashboard/MyProfile/MyProfile";
import AdminProfile from "../pages/Dashboard/AdminProfile/AdminProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "doctors/:id",
        element: <DoctorProfile></DoctorProfile>,
        loader: ({ params }) => {
          return fetch(`http://localhost:5000/doctors/${params.id}`);
        },
      },
      {
        path: "/services",
        element: <Services></Services>,
      },
      {
        path: "services/:id",
        element: <ServiceDetails></ServiceDetails>,
        loader: ({ params }) => {
          return fetch(`http://localhost:5000/services/${params.id}`);
        },
      },
      {
        path: "/secret",
        element: (
          <PrivateRoutes>
            <Secret></Secret>
          </PrivateRoutes>
        ),
      },
      {
        path: "/appointment",
        element: <Appointment></Appointment>,
      },
      {
        path: "/signup",
        element: <Signup></Signup>,
      },
      {
        path: "/login",
        element: <LogIn></LogIn>,
      },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoutes>
        <Dashboard></Dashboard>
      </PrivateRoutes>
    ),
    children: [
      // admin users
      {
        path: "users",
        element: (
          <AdminRoutes>
            <AllUsers></AllUsers>
          </AdminRoutes>
        ),
      },
      {
        path:"adminProfile",
        element:(
          <AdminRoutes>
            <AdminProfile></AdminProfile>
          </AdminRoutes>
        ),
      },
      // normal Users
      {
        path: "myBooking",
        element: <MyBooking></MyBooking>,
      },
      {
        path: "myProfile",
        element: (
          <PrivateRoutes>
            <MyProfile></MyProfile>
          </PrivateRoutes>
        ),
      },
    ],
  },
]);

export default router;

