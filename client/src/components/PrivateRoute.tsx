import { routes } from "../constant/routes";
import type { FC, ReactNode } from "react";
import useAuthStore from "../store/authSlice"
import { Navigate } from "react-router-dom";
import PermissionDenied from "./PermissionDenied";
import MainLayout from "./layout/index";

interface IPrivateRoute {
  children: ReactNode;
  access?: string[];
}

const PrivateRoute: FC<IPrivateRoute> = ({ children, access = [] }) => {
  const { permissions, isLogged, token } = useAuthStore();

  if (!isLogged || !token) {
    return <Navigate to={routes.LOGIN} replace />;
  }

  const isSuperAdmin = permissions?.includes("all");
  const isAdmin = permissions?.includes("admin");

  const hasSpecificPermission = access.length === 0 || access.some((perm) => permissions?.includes(perm));

  if (!isSuperAdmin && !hasSpecificPermission && !isAdmin) {
    return <PermissionDenied />;
  }

  return <MainLayout>{children}</MainLayout>;
};

export default PrivateRoute;
