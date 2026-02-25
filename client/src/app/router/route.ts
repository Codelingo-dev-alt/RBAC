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
    children: [
      {
        path: "analytics-tab-1",
        element: SectionTabContent,
        access: ["analytics_tab_1"],
        name: "Analytics Tab 1",
      },
      {
        path: "analytics-tab-2",
        element: SectionTabContent,
        access: ["analytics_tab_2"],
        name: "Analytics Tab 2",
      },
      {
        path: "analytics-tab-3",
        element: SectionTabContent,
        access: ["analytics_tab_3"],
        name: "Analytics Tab 3",
      },
      {
        path: "analytics-tab-4",
        element: SectionTabContent,
        access: ["analytics_tab_4"],
        name: "Analytics Tab 4",
      },
      {
        path: "analytics-tab-5",
        element: SectionTabContent,
        access: ["analytics_tab_5"],
        name: "Analytics Tab 5",
      },
      {
        path: "analytics-tab-6",
        element: SectionTabContent,
        access: ["analytics_tab_6"],
        name: "Analytics Tab 6",
      },
      {
        path: "analytics-tab-7",
        element: SectionTabContent,
        access: ["analytics_tab_7"],
        name: "Analytics Tab 7",
      },
      {
        path: "analytics-tab-8",
        element: SectionTabContent,
        access: ["analytics_tab_8"],
        name: "Analytics Tab 8",
      },
      {
        path: "analytics-tab-9",
        element: SectionTabContent,
        access: ["analytics_tab_9"],
        name: "Analytics Tab 9",
      },
      {
        path: "analytics-tab-10",
        element: SectionTabContent,
        access: ["analytics_tab_10"],
        name: "Analytics Tab 10",
      },
    ],
  },
  {
    path: routes.PRODUCTS,
    element: ProductsPage,
    access: ["products_page"],
    name: "Products",
    children: [
      {
        path: "products-tab-1",
        element: SectionTabContent,
        access: ["products_tab_1"],
        name: "Products Tab 1",
      },
      {
        path: "products-tab-2",
        element: SectionTabContent,
        access: ["products_tab_2"],
        name: "Products Tab 2",
      },
      {
        path: "products-tab-3",
        element: SectionTabContent,
        access: ["products_tab_3"],
        name: "Products Tab 3",
      },
      {
        path: "products-tab-4",
        element: SectionTabContent,
        access: ["products_tab_4"],
        name: "Products Tab 4",
      },
      {
        path: "products-tab-5",
        element: SectionTabContent,
        access: ["products_tab_5"],
        name: "Products Tab 5",
      },
      {
        path: "products-tab-6",
        element: SectionTabContent,
        access: ["products_tab_6"],
        name: "Products Tab 6",
      },
      {
        path: "products-tab-7",
        element: SectionTabContent,
        access: ["products_tab_7"],
        name: "Products Tab 7",
      },
      {
        path: "products-tab-8",
        element: SectionTabContent,
        access: ["products_tab_8"],
        name: "Products Tab 8",
      },
      {
        path: "products-tab-9",
        element: SectionTabContent,
        access: ["products_tab_9"],
        name: "Products Tab 9",
      },
      {
        path: "products-tab-10",
        element: SectionTabContent,
        access: ["products_tab_10"],
        name: "Products Tab 10",
      },
    ],
  },
  {
    path: routes.BILLING,
    element: BillingPage,
    access: ["billing_page"],
    name: "Billing",
    children: [
      {
        path: "billing-tab-1",
        element: SectionTabContent,
        access: ["billing_tab_1"],
        name: "Billing Tab 1",
      },
      {
        path: "billing-tab-2",
        element: SectionTabContent,
        access: ["billing_tab_2"],
        name: "Billing Tab 2",
      },
      {
        path: "billing-tab-3",
        element: SectionTabContent,
        access: ["billing_tab_3"],
        name: "Billing Tab 3",
      },
      {
        path: "billing-tab-4",
        element: SectionTabContent,
        access: ["billing_tab_4"],
        name: "Billing Tab 4",
      },
      {
        path: "billing-tab-5",
        element: SectionTabContent,
        access: ["billing_tab_5"],
        name: "Billing Tab 5",
      },
      {
        path: "billing-tab-6",
        element: SectionTabContent,
        access: ["billing_tab_6"],
        name: "Billing Tab 6",
      },
      {
        path: "billing-tab-7",
        element: SectionTabContent,
        access: ["billing_tab_7"],
        name: "Billing Tab 7",
      },
      {
        path: "billing-tab-8",
        element: SectionTabContent,
        access: ["billing_tab_8"],
        name: "Billing Tab 8",
      },
      {
        path: "billing-tab-9",
        element: SectionTabContent,
        access: ["billing_tab_9"],
        name: "Billing Tab 9",
      },
      {
        path: "billing-tab-10",
        element: SectionTabContent,
        access: ["billing_tab_10"],
        name: "Billing Tab 10",
      },
    ],
  },
  {
    path: routes.SETTINGS,
    element: SettingsPage,
    access: ["settings_page"],
    name: "Settings",
    children: [
      {
        path: "settings-tab-1",
        element: SectionTabContent,
        access: ["settings_tab_1"],
        name: "Settings Tab 1",
      },
      {
        path: "settings-tab-2",
        element: SectionTabContent,
        access: ["settings_tab_2"],
        name: "Settings Tab 2",
      },
      {
        path: "settings-tab-3",
        element: SectionTabContent,
        access: ["settings_tab_3"],
        name: "Settings Tab 3",
      },
      {
        path: "settings-tab-4",
        element: SectionTabContent,
        access: ["settings_tab_4"],
        name: "Settings Tab 4",
      },
      {
        path: "settings-tab-5",
        element: SectionTabContent,
        access: ["settings_tab_5"],
        name: "Settings Tab 5",
      },
      {
        path: "settings-tab-6",
        element: SectionTabContent,
        access: ["settings_tab_6"],
        name: "Settings Tab 6",
      },
      {
        path: "settings-tab-7",
        element: SectionTabContent,
        access: ["settings_tab_7"],
        name: "Settings Tab 7",
      },
      {
        path: "settings-tab-8",
        element: SectionTabContent,
        access: ["settings_tab_8"],
        name: "Settings Tab 8",
      },
      {
        path: "settings-tab-9",
        element: SectionTabContent,
        access: ["settings_tab_9"],
        name: "Settings Tab 9",
      },
      {
        path: "settings-tab-10",
        element: SectionTabContent,
        access: ["settings_tab_10"],
        name: "Settings Tab 10",
      },
    ],
  },
];
