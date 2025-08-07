import { Navigate, useLocation } from "react-router-dom";
import useAdmin from "../hooks/useAdmin"
import useAuth from "../hooks/useAuth";

const AdminRoutes = ({children}) => {
    const {user, loading}=useAuth();
    const [isAdmin, isAdminLoading]=useAdmin();
    const location = useLocation();
  if (loading || isAdminLoading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <span className="loading loading-ring loading-lg w-64"></span>
      </div>
    );
  }

  if (user && isAdmin) {
    return children;
  }

  return <Navigate to="/login" state={{ from: location }} replace></Navigate>;
}

export default AdminRoutes