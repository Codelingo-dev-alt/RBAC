import { Menu, Button } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { FaAngleLeft, FaAngleRight, FaSignOutAlt, FaHome, FaUserShield, FaChartBar } from "react-icons/fa";
import { SideBarStyled } from "./style";
import useAuthStore from '../../../app/store/authSlice';
import { routes } from "../../constants/routes";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ collapsed, setCollapsed }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, pages, role } = useAuthStore();
    const isSuperAdmin = role === "superadmin";

    const items = [
        { key: routes.HOME, label: "Home", icon: <FaHome /> },
        { key: routes.ADMIN_PAGE, label: "Admin Page", icon: <FaUserShield />, disabled: !isSuperAdmin && !pages.includes("admin_page") },
        { key: routes.ANALYTICS, label: "Analytics", icon: <FaChartBar />, disabled: !isSuperAdmin && !pages.includes("analytics_page") },
        { key: routes.PRODUCTS, label: "Products", icon: <FaChartBar />, disabled: !isSuperAdmin && !pages.includes("products_page") },
        { key: routes.BILLING, label: "Billing", icon: <FaChartBar />, disabled: !isSuperAdmin && !pages.includes("billing_page") },
        { key: routes.SETTINGS, label: "Settings", icon: <FaChartBar />, disabled: !isSuperAdmin && !pages.includes("settings_page") },
        { key: routes.DASHBOARD, label: "Dashboard", icon: <FaChartBar />, disabled: !isSuperAdmin && !pages.includes("dashboard_page") },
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
