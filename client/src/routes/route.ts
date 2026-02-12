import { routes } from "../constant/routes";
import AdminPanel from "../pages/AdminPage/AdminPanel";
import Dashboard from "../pages/Dashboard";
import LoginPage from "../auth/LoginPage";
import SignupPage from "../auth/SignupPage";
import Analytics from "../pages/AdminPage/Analytics";
import Reports from "../pages/AdminPage/Reports";
import HomePage from "../pages/HomePage";
import AdminPage from "../pages/AdminPage/AdminPage";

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
    access: ["dashboard-page"],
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
        path: routes.ANALYTICS_TAB,
        element: Analytics,
        access: ["analytics_tab"],
      },
      {
        path: routes.REPORTS_TAB,
        element: Reports,
        access: ["reports_tab"],
      },
    ],
  },
];
