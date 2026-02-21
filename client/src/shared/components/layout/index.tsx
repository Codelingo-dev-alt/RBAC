import { useState } from "react";
import { Layout } from "antd";
import { ContentContainer } from "./style";
import Sidebar from "../sidebar";
import "./style.css";

type childerenProps = { children: React.ReactNode };

const MainLayout = ({ children }: childerenProps) => {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <Layout className="main-layout">
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <Layout><ContentContainer>{children}</ContentContainer></Layout>
        </Layout>
    );
};

export default MainLayout;
