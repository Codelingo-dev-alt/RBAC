import { Outlet, NavLink, useLocation, Navigate } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice";
import { hasAnyAccess } from "../../../shared/utils/permissions";
import { privateRoutes } from "../../../app/router/route";
import { routes } from "../../../shared/constants/routes";
import "./style.css";

const adminRoute = privateRoutes.find((route) => route.path === routes.ADMIN_PAGE);

const TABS = (adminRoute?.children || []).map((child) => ({
  name: child.name || child.path,
  path: child.path,
  access: child.access || [],
}));

const AdminPage = () => {
  const { user, permissions, pages } = useAuthStore();
  const location = useLocation();
  const isSuperAdmin = user?.role === "superadmin";

  const allowedTabs = TABS.filter(
    (tab) => isSuperAdmin || hasAnyAccess(permissions, pages, tab.access)
  );
  const allowedTabPaths = new Set(allowedTabs.map((tab) => tab.path));

  const currentPath = location.pathname.split('/').pop();
  const currentTab = TABS.find(tab => tab.path === currentPath);

  if (allowedTabs.length > 0) {
    const defaultPath = `/admin-page/${allowedTabs[0].path}`;
    if (location.pathname === "/admin-page" || (currentTab && !allowedTabPaths.has(currentTab.path))) {
      return <Navigate to={defaultPath} replace />;
    }
  }

  return (
    <div className="admin-page-container">
      <h2>Admin Portal</h2>

      <div className="admin-page-tabs">
        {TABS.map((tab) => {
          const isAllowed = allowedTabPaths.has(tab.path);

          return (
            <NavLink
              key={tab.path}
              to={isAllowed ? `/admin-page/${tab.path}` : '#'}
              onClick={(e) => !isAllowed && e.preventDefault()}
              className={({ isActive }) =>
                `admin-nav-link ${isActive && isAllowed ? "active" : ""} ${!isAllowed ? "disabled" : ""}`
              }
            >
              {tab.name}
            </NavLink>
          );
        })}
      </div>

      <div className="tab-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminPage;
