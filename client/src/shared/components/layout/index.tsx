import { useState } from "react";
import { Layout } from "antd";
import { ContentContainer } from "./style";
import Sidebar from "../sidebar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <Layout><ContentContainer>{children}</ContentContainer></Layout>
        </Layout>
    );
};

export default MainLayout;
