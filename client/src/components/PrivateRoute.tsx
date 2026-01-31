import { routes } from "../constant/routes";
import type { FC, ReactNode } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import PermissionDenied from "./PermissionDenied";

interface AuthState {
  token: string | null;
  permissions: string[];
  isLogged: boolean;
}

interface RootState {
  auth: AuthState;
}

interface IPrivateRoute {
  children: ReactNode;
  access?: string[];
}

const PrivateRoute: FC<IPrivateRoute> = ({ children, access = [] }) => {
  const { token, permissions, isLogged } = useSelector((state: RootState) => state.auth);

  if (!isLogged || !token) {
    return <Navigate to={routes.LOGIN} replace />;
  }


  const hasPermission = access.length === 0 || access.every((perm) => permissions?.includes(perm));

  if (!hasPermission) {
    return <PermissionDenied />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
