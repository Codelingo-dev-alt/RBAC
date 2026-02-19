import { Navigate } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice"
import MainLayout from "../layout/index";
import PermissionDenied from "../PermissionDenied";
import { hasAnyAccess } from "../../utils/permissions";

const PrivateRoute = ({ children, access = [] }: any) => {
  const { isLogged, token, role, permissions, pages } = useAuthStore();
  if (!isLogged || !token) return <Navigate to="/login" replace />;
  if (role === "superadmin" || hasAnyAccess(permissions, pages, access)) return <MainLayout>{children}</MainLayout>;
  return <PermissionDenied />;
};

export default PrivateRoute;
