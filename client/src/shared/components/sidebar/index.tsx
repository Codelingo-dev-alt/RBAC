import { Menu, Button } from "antd";
import type { MenuProps } from "antd";
import { SideBarStyled } from "./style";

import { useNavigate, useLocation } from "react-router-dom";
import React, { useState, useEffect, useMemo } from "react";
import useAuthStore from '../../../app/store/authSlice';
import { routes } from '../../constants/routes';
import { privateRoutes } from "../../../app/router/route";


interface SidebarProps {
    collapsed: boolean;
    setCollapsed?: React.Dispatch<React.SetStateAction<boolean>>;
}

type MenuItemType = Required<MenuProps>["items"][number] & {
    path?: string;
    children?: MenuItemType[];
    disabled?: boolean;
};

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const [openKeys, setOpenKeys] = useState<string[]>([]);
    const [selectedKey, setSelectedKey] = useState<string>("");

    const logout = useAuthStore((state) => state.logout);
    const pages = useAuthStore((state) => state.pages);

    const items: MenuItemType[] = useMemo(() => {
        const personalRoute = privateRoutes.flatMap((pRoute) => pRoute.access || []);
        const accessToPage = personalRoute.some((route) => pages.includes(route));

        return [
            {
                key: "/",
                label: "Home",
                path: "/",
            },
            {
                key: "/admin-page",
                label: "Admin-page",
                path: "/admin-page",
                disabled: !accessToPage
            },
            {
                key: "/dashboard-page",
                label: "Dashboard",
                path: "/dashboard-page",
                disabled: !accessToPage
            },
        ];
    }, [pages]);

    useEffect(() => {
        const path = location.pathname;
        const findSelected = (items: MenuItemType[]): string | null => {
            for (const item of items) {
                if ('path' in item && item.path === path) return item.key as string;
                if ('children' in item && item.children) {
                    const child = findSelected(item.children);
                    if (child) return child;
                }
            }
            return null;
        };

        const selected = findSelected(items);
        if (selected) {
            queueMicrotask(() => setSelectedKey(selected));
        }
        const findOpenKeys = (items: MenuItemType[]): string[] => {
            const keys: string[] = [];
            items.forEach(i => {
                if (i.children?.some(c => c && 'path' in c && typeof c.path === "string" && path.startsWith(c.path))) {
                    keys.push(i.key as string);
                }
            });
            return keys;
        };

        const openParents = findOpenKeys(items);
        queueMicrotask(() => setOpenKeys(openParents));

    }, [location.pathname, items]);

    const handleClick = ({ key }: { key: string }) => {
        setSelectedKey(key);
        setCollapsed?.(false);
        navigate(key);
    };

    const handleOpenChange = (keys: string[]) => {
        const latestOpenKey = keys.find(key => !openKeys.includes(key));
        setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    };

    const rootItems = items.filter(i => i.key !== "/settings");

    const handleLogout = () => {
        logout();
        navigate(routes.LOGIN);
    };

    return (
        <SideBarStyled collapsed={collapsed}>
            <div className="sidebar">
                <div className="sidebar__header">
                    <h1>RBAC</h1>
                </div>

                <div className="sidebar__wrapper">
                    <Menu
                        mode="inline"
                        items={rootItems}
                        inlineCollapsed={collapsed}
                        onClick={handleClick}
                        openKeys={openKeys}
                        onOpenChange={handleOpenChange}
                        selectedKeys={[selectedKey]}
                    />
                </div>

                <div className="sidebar__setting">
                    <Button danger onClick={handleLogout}>Logout</Button>
                </div>
            </div>
        </SideBarStyled>
    );
};

export default Sidebar;
