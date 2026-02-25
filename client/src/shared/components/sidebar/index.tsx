import { Menu, Button } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { FaAngleLeft, FaAngleRight, FaSignOutAlt, FaHome, FaUserShield, FaChartBar } from "react-icons/fa";
import { SideBarStyled } from "./style";
import useAuthStore from '../../../app/store/authSlice';
import { routes } from "../../constants/routes";
import { privateRoutes } from "../../../app/router/route";
import { hasAnyAccess } from "../../utils/permissions";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ collapsed, setCollapsed }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const { logout, permissions, pages, role } = useAuthStore();
    const isSuperAdmin = role === "superadmin";
    const canAccessPath = (path: string) => {
        if (isSuperAdmin) return true;
        const route = privateRoutes.find((item) => item.path === path);
        if (!route) return true;
        const required = [
            ...(route.access || []),
            ...(route.children?.flatMap((child) => child.access || []) || []),
        ];
        return hasAnyAccess(permissions, pages, required);
    };

    const items = [
        { key: routes.HOME, label: "Home", icon: <FaHome /> },
        { key: routes.ADMIN_PAGE, label: "Admin Page", icon: <FaUserShield />, disabled: !canAccessPath(routes.ADMIN_PAGE) },
        { key: routes.ANALYTICS, label: "Analytics", icon: <FaChartBar />, disabled: !canAccessPath(routes.ANALYTICS) },
        { key: routes.PRODUCTS, label: "Products", icon: <FaChartBar />, disabled: !canAccessPath(routes.PRODUCTS) },
        { key: routes.BILLING, label: "Billing", icon: <FaChartBar />, disabled: !canAccessPath(routes.BILLING) },
        { key: routes.SETTINGS, label: "Settings", icon: <FaChartBar />, disabled: !canAccessPath(routes.SETTINGS) },
        { key: routes.DASHBOARD, label: "Dashboard", icon: <FaChartBar />, disabled: !canAccessPath(routes.DASHBOARD) },
    ];

    const selectedKey =
        items.find((item) => location.pathname === item.key || location.pathname.startsWith(`${item.key}/`))?.key || routes.HOME;

    return (
        <SideBarStyled collapsed={collapsed} width={276} theme="light">
            <div className="sidebar">
                <div className="sidebar__header">
                    {!collapsed && <h1>RBAC</h1>}
                    <Button type="text" onClick={() => setCollapsed(!collapsed)} icon={collapsed ? <FaAngleRight /> : <FaAngleLeft />} />
                </div>
                <div className="sidebar__wrapper">
                    <Menu mode="inline" items={items} selectedKeys={[selectedKey]} onClick={({ key }) => navigate(key)} />
                </div>
                <div className="sidebar__setting">
                    <Button danger onClick={() => { logout(); navigate("/login"); }} icon={<FaSignOutAlt />}>
                        {!collapsed && "Logout"}
                    </Button>
                </div>
            </div>
        </SideBarStyled>
    );
};

export default Sidebar;
