import { Outlet, NavLink, useLocation, Navigate } from "react-router-dom";
import { Button } from "antd";
import { useState } from "react";
import useAuthStore from "../../../app/store/authSlice";
import CreateRoleModal from "../components/CreateRoleModal";
import { hasAnyAccess } from "../../../shared/utils/permissions";

const AdminPage = () => {
  const { user, permissions, pages } = useAuthStore();
  const isSuperAdmin = user?.role === "superadmin";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const allTabs = [
    { name: "Admin Panel", path: "admin-panel-tab", access: "admin_panel_tab" },
    { name: "Management", path: "management-tab", access: "management_tab" },
    { name: "Reports", path: "reports-tab", access: "reports_tab" },
  ];

  const allowedTabs = allTabs.filter(
    (tab) => isSuperAdmin || hasAnyAccess(permissions, pages, [tab.access])
  );
  if (location.pathname === "/admin-page" && allowedTabs.length > 0) {
    return <Navigate to={`/admin-page/${allowedTabs[0].path}`} replace />;
  }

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
          setIsModalOpen(false);
          window.dispatchEvent(new CustomEvent('roleCreated'));
        }}
      />

      <div style={{ borderBottom: "1px solid #ccc", marginBottom: "20px", display: 'flex' }}>
        {allTabs.map((tab) => {
          const isAllowed = isSuperAdmin || hasAnyAccess(permissions, pages, [tab.access]);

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
