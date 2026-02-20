import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import useAuthStore from "../../../app/store/authSlice"
import MainLayout from "../layout/index";
import PermissionDenied from "../PermissionDenied";
import { hasAnyAccess } from "../../utils/permissions";

interface PrivateRouteProps {
  children: ReactNode;
  access?: string[];
}

const PrivateRoute = ({ children, access = [] }: PrivateRouteProps) => {
  const { isLogged, token, role, permissions, pages } = useAuthStore();
  if (!isLogged || !token) return <Navigate to="/login" replace />;
  if (role === "superadmin" || hasAnyAccess(permissions, pages, access)) return <MainLayout>{children}</MainLayout>;
  return <PermissionDenied />;
};

export default PrivateRoute;
