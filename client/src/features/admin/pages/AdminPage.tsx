import { Outlet, NavLink, useLocation, Navigate } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice";
import { hasAnyAccess } from "../../../shared/utils/permissions";

const TABS = [
  { name: "Admin Panel", path: "admin-panel-tab", access: "admin_panel_tab" },
  { name: "Management", path: "management-tab", access: "management_tab" },
  { name: "Reports", path: "reports-tab", access: "reports_tab" },
];

const AdminPage = () => {
  const { user, permissions, pages } = useAuthStore();
  const location = useLocation();
  const isSuperAdmin = user?.role === "superadmin";

  const allowedTabs = TABS.filter(
    (tab) => isSuperAdmin || hasAnyAccess(permissions, pages, [tab.access])
  );

  const currentPath = location.pathname.split('/').pop();
  const currentTab = TABS.find(tab => tab.path === currentPath);

  if (allowedTabs.length > 0) {
    const defaultPath = `/admin-page/${allowedTabs[0].path}`;
    if (location.pathname === "/admin-page" || (currentTab && !allowedTabs.includes(currentTab))) {
      return <Navigate to={defaultPath} replace />;
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Portal</h2>

      <div style={{ borderBottom: "1px solid #ccc", marginBottom: "20px", display: 'flex' }}>
        {TABS.map((tab) => {
          const isAllowed = allowedTabs.includes(tab);

          return (
            <NavLink
              key={tab.path}
              to={isAllowed ? `/admin-page/${tab.path}` : '#'}
              onClick={(e) => !isAllowed && e.preventDefault()}
              style={({ isActive }) => ({
                padding: "10px 20px",
                textDecoration: "none",
                borderBottom: isActive && isAllowed ? "2px solid blue" : "none",
                color: isAllowed ? (isActive ? "blue" : "#555") : "#C0C0C0",
                fontWeight: isAllowed && isActive ? "bold" : "normal",
                cursor: isAllowed ? "pointer" : "not-allowed",
                opacity: isAllowed ? 1 : 0.6,
              })}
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
