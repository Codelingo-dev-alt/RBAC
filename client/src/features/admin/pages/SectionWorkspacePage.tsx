import { NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../../../app/store/authSlice";
import { hasAnyAccess } from "../../../shared/utils/permissions";
import "./style.css";

interface SectionWorkspacePageProps {
  title: string;
  basePath: string;
  tabPrefix: string;
  tabLabel: string;
  tabCount?: number;
}

const SectionWorkspacePage = ({
  title,
  basePath,
  tabPrefix,
  tabLabel,
  tabCount = 10,
}: SectionWorkspacePageProps) => {
  
  const { user, permissions, pages } = useAuthStore();
  const location = useLocation();
  const isSuperAdmin = user?.role === "superadmin";

  const tabs = Array.from({ length: tabCount }, (_, index) => {
    const tabNumber = index + 1;
    return {
      name: `${tabLabel} Tab ${tabNumber}`,
      path: `${tabPrefix}-tab-${tabNumber}`,
      access: `${tabPrefix}_tab_${tabNumber}`,
    };
  });

  const allowedTabs = tabs.filter(
    (tab) => isSuperAdmin || hasAnyAccess(permissions, pages, [tab.access]),
  );

  const currentPath = location.pathname.split("/").pop();
  const currentTab = tabs.find((tab) => tab.path === currentPath);

  if (allowedTabs.length > 0) {
    const defaultPath = `${basePath}/${allowedTabs[0].path}`;
    if (location.pathname === basePath || (currentTab && !allowedTabs.includes(currentTab))) {
      return <Navigate to={defaultPath} replace />;
    }
  }

  return (
    <div className="admin-page-container">
      <h2>{title}</h2>
      <div className="admin-page-tabs">
        {tabs.map((tab) => {
          const isAllowed = allowedTabs.includes(tab);

          return (
            <NavLink
              key={tab.path}
              to={isAllowed ? `${basePath}/${tab.path}` : "#"}
              onClick={(event) => !isAllowed && event.preventDefault()}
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

export default SectionWorkspacePage;
