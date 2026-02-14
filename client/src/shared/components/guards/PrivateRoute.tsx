import { routes } from "../../constants/routes";
import type { FC, ReactNode } from "react";
import useAuthStore from "../../../app/store/authSlice"
import { Navigate } from "react-router-dom";
import MainLayout from "../layout/index";
import PermissionDenied from "../PermissionDenied";
import { hasAnyAccess } from "../../utils/permissions";


interface IPrivateRoute {
  children: ReactNode;
  access?: string[];
}
const PrivateRoute: FC<IPrivateRoute> = ({ children, access = [] }) => {
  const { isLogged, token, role, permissions, pages } = useAuthStore();

  if (!isLogged || !token) {
    return <Navigate to={routes.LOGIN} replace />;
  }

  if (role === "superadmin") return <MainLayout>{children}</MainLayout>;

  const hasAccess = hasAnyAccess(permissions, pages, access);

  if (!hasAccess) {
    return <PermissionDenied />;
  }

  return <MainLayout>{children}</MainLayout>;
};

export default PrivateRoute;
