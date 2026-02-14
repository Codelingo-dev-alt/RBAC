import { routes } from "../../shared/constants/routes";
import AdminPanel from "../../features/admin/pages/AdminPanel";
import Dashboard from "../../features/dashboard/pages/Dashboard";
import LoginPage from "../../features/auth/pages/LoginPage";
import SignupPage from "../../features/auth/pages/SignupPage";
import Management from "../../features/admin/pages/Management";
import Reports from "../../features/admin/pages/Reports";
import HomePage from "../../features/home/pages/HomePage";
import AdminPage from "../../features/admin/pages/AdminPage";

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
    path: routes.HOME,
    element: HomePage,
  },
  {
    path: routes.USERS_PAGE,
    element: Dashboard,
  },

  {
    path: routes.DASHBOARD,
    element: Dashboard,
    access: ["dashboard_page"],
  },

  {
    path: "/admin-page",
    element: AdminPage,
    access: ["admin_page"],
    children: [
      {
        path: routes.ADMIN_PANEL_TAB,
        element: AdminPanel,
        access: ["admin_panel_tab"],
      },
      {
        path: routes.MANAGEMENT_TAB,
        element: Management,
        access: ["management_tab"],
      },
      {
        path: routes.REPORTS_TAB,
        element: Reports,
        access: ["reports_tab"],
      },
    ],
  },
];
