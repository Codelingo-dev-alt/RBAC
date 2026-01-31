import { routes } from "../constant/routes";
import AdminPanel from "../pages/AdminPanel";
import Dashboard from "../pages/Dashboard";
import UserProfile from "../pages/UserProfile";
import LoginPage from "../auth/LoginPage";
import SignupPage from "../auth/SignupPage";
import Analytics from "../pages/Analytics";
import Reports from "../pages/Reports";

export const publicRoutes = [
  {
    path: routes.LOGIN,
    element: LoginPage,
  },
  {
    path: routes.SING_UP,
    element: SignupPage,
  },
];

export const privateRoutes = [
  {
    path: routes.ADMIN_PANEL,
    element: AdminPanel,
    access: ["admin_panel", "dashboard", "user_profile"],
  },
  {
    path: routes.DASHBOARD,
    element: Dashboard,
    access: ["dashboard"],
  },
  {
    path: routes.PROFILE,
    element: UserProfile,
    access: ["user_profile"],
  },
  {
    path: routes.ANALYTICS,
    element: Analytics,
    access: ["analytics"],
  },
  {
    path: routes.REPORTS,
    element: Reports,
    access: ["reports"],
  },
];
