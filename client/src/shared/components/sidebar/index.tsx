import { Menu, Button } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { FaAngleLeft, FaAngleRight, FaSignOutAlt, FaHome, FaUserShield, FaChartBar } from "react-icons/fa";
import { SideBarStyled } from "./style";
import useAuthStore from '../../../app/store/authSlice';

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar = ({ collapsed, setCollapsed }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, pages } = useAuthStore();

    const items = [
        { key: "/", label: "Home", icon: <FaHome /> },
        { key: "/admin-page", label: "Admin Page", icon: <FaUserShield />, disabled: !pages.includes("admin_page") },
        { key: "/dashboard-page", label: "Dashboard", icon: <FaChartBar />, disabled: !pages.includes("dashboard_page") },
    ];

    return (
        <SideBarStyled collapsed={collapsed} width={276} theme="light">
            <div className="sidebar">
                <div className="sidebar__header">
                    {!collapsed && <h1>RBAC</h1>}
                    <Button type="text" onClick={() => setCollapsed(!collapsed)} icon={collapsed ? <FaAngleRight /> : <FaAngleLeft />} />
                </div>
                <div className="sidebar__wrapper">
                    <Menu mode="inline" items={items} selectedKeys={[location.pathname]} onClick={({ key }) => navigate(key)} />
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
