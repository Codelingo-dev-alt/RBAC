import { Outlet, NavLink, useLocation, Navigate } from "react-router-dom";
import { Button } from "antd";
import { useState } from "react";
import useAuthStore from "../../store/authSlice";
import CreateRoleModal from "../CreateRoleModal";

const AdminPage = () => {
  const { user, permissions } = useAuthStore();
  const isSuperAdmin = user?.role === "superadmin";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const allTabs = [
    { name: "Admin Panel", path: "admin-panel", access: "view_admin_panel" },
    { name: "Analytics", path: "analytics", access: "view_analytics" },
    { name: "Reports", path: "reports", access: "view_reports" },
  ];

  const allowedTabs = allTabs.filter(tab =>
    isSuperAdmin || permissions?.includes(tab.access)
  );

  // Redirect to first accessible tab if current tab is not accessible
  if (location.pathname === "/admin-page" && allowedTabs.length > 0) {
    return <Navigate to={`/admin-page/${allowedTabs[0].path}`} replace />;
  }

  // If user tries to access a restricted tab, redirect to first accessible tab
  const currentTabPath = location.pathname.split('/').pop();
  const currentTab = allTabs.find(tab => tab.path === currentTabPath);
  if (currentTab && !allowedTabs.includes(currentTab) && allowedTabs.length > 0) {
    return <Navigate to={`/admin-page/${allowedTabs[0].path}`} replace />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Portal</h2>

      {isSuperAdmin && (
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Create New Role
        </Button>
      )}

      <CreateRoleModal
        isVisible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRoleCreated={() => {
          // Trigger roles refresh in AdminPanel component
          setIsModalOpen(false);
          // Emit a custom event to notify AdminPanel to refresh roles
          window.dispatchEvent(new CustomEvent('roleCreated'));
        }}
      />

      <div style={{ borderBottom: "1px solid #ccc", marginBottom: "20px", display: 'flex' }}>
        {allTabs.map((tab) => {
          const isAllowed = isSuperAdmin || permissions?.includes(tab.access);
          
          return (
            <NavLink
              key={tab.path}
              to={isAllowed ? `/admin-page/${tab.path}` : '#'}
              style={({ isActive }) => ({
                padding: "10px 20px",
                textDecoration: "none",
                borderBottom: isActive && isAllowed ? "2px solid blue" : "none",
                color: isAllowed ? (isActive ? "blue" : "#555") : "#C0C0C0",
                fontWeight: isAllowed && isActive ? "bold" : "normal",
                cursor: isAllowed ? "pointer" : "not-allowed",
                opacity: isAllowed ? 1 : 0.6,
              })}
              onClick={(e) => {
                if (!isAllowed) {
                  e.preventDefault();
                }
              }}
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