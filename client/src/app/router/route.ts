import { routes } from "../../shared/constants/routes";
import React from "react";
import AdminPanel from "../../features/admin/pages/AdminPanel";
import Dashboard from "../../features/dashboard/pages/Dashboard";
import LoginPage from "../../features/auth/pages/LoginPage";
import SignupPage from "../../features/auth/pages/SignupPage";
import Management from "../../features/admin/pages/Management";
import Reports from "../../features/admin/pages/Reports";
import HomePage from "../../features/home/pages/HomePage";
import AdminPage from "../../features/admin/pages/AdminPage";
import SectionWorkspacePage from "../../features/admin/pages/SectionWorkspacePage";
import SectionTabContent from "../../features/admin/pages/SectionTabContent";

const buildSectionTabs = (scope: string, label: string) =>
  Array.from({ length: 10 }, (_, index) => ({
    path: `${scope}-tab-${index + 1}`,
    element: SectionTabContent,
    access: [`${scope}_tab_${index + 1}`],
    name: `${label} Tab ${index + 1}`,
  }));

const AnalyticsPage = () =>
  React.createElement(SectionWorkspacePage, {
    title: "Analytics",
    basePath: routes.ANALYTICS,
    tabPrefix: "analytics",
    tabLabel: "Analytics",
  });

const ProductsPage = () =>
  React.createElement(SectionWorkspacePage, {
    title: "Products",
    basePath: routes.PRODUCTS,
    tabPrefix: "products",
    tabLabel: "Products",
  });

const BillingPage = () =>
  React.createElement(SectionWorkspacePage, {
    title: "Billing",
    basePath: routes.BILLING,
    tabPrefix: "billing",
    tabLabel: "Billing",
  });

const SettingsPage = () =>
  React.createElement(SectionWorkspacePage, {
    title: "Settings",
    basePath: routes.SETTINGS,
    tabPrefix: "settings",
    tabLabel: "Settings",
  });

export const publicRoutes = [
  {
    path: routes.LOGIN,
    element: LoginPage,
  },
  {
    path: routes.SING_UP,
    element: SignupPage,
  },
];

export const privateRoutes = [
  {
    path: routes.HOME,
    element: HomePage,
  },
  {
    path: routes.DASHBOARD,
    element: Dashboard,
    access: ["dashboard_page"],
    name: "Dashboard",
  },

  {
    path: routes.ADMIN_PAGE,
    element: AdminPage,
    access: ["admin_page"],
    name: "Admin",
    children: [
      {
        path: routes.ADMIN_PANEL_TAB,
        element: AdminPanel,
        access: ["admin_panel_tab"],
        name: "Admin Panel",
      },
      {
        path: routes.MANAGEMENT_TAB,
        element: Management,
        access: ["management_tab"],
        name: "Management",
      },
      {
        path: routes.REPORTS_TAB,
        element: Reports,
        access: ["reports_tab"],
        name: "Reports",
      },
    ],
  },
  {
    path: routes.ANALYTICS,
    element: AnalyticsPage,
    access: ["analytics_page"],
    name: "Analytics",
    children: buildSectionTabs("analytics", "Analytics"),
  },
  {
    path: routes.PRODUCTS,
    element: ProductsPage,
    access: ["products_page"],
    name: "Products",
    children: buildSectionTabs("products", "Products"),
  },
  {
    path: routes.BILLING,
    element: BillingPage,
    access: ["billing_page"],
    name: "Billing",
    children: buildSectionTabs("billing", "Billing"),
  },
  {
    path: routes.SETTINGS,
    element: SettingsPage,
    access: ["settings_page"],
    name: "Settings",
    children: buildSectionTabs("settings", "Settings"),
  },
];
