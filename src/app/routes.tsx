import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/login-page";
import { DashboardPage } from "./pages/dashboard-page";
import { ProductsPage } from "./pages/products-page";
import { ReceiptsPage } from "./pages/receipts-page";
import { DeliveryPage } from "./pages/delivery-page";
import { TransfersPage } from "./pages/transfers-page";
import { AdjustmentsPage } from "./pages/adjustments-page";
import { HistoryPage } from "./pages/history-page";
import { SettingsPage } from "./pages/settings-page";
import { MainLayout } from "./components/main-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/dashboard",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: DashboardPage,
      },
      {
        path: "products",
        Component: ProductsPage,
      },
      {
        path: "receipts",
        Component: ReceiptsPage,
      },
      {
        path: "delivery",
        Component: DeliveryPage,
      },
      {
        path: "transfers",
        Component: TransfersPage,
      },
      {
        path: "adjustments",
        Component: AdjustmentsPage,
      },
      {
        path: "history",
        Component: HistoryPage,
      },
      {
        path: "settings",
        Component: SettingsPage,
      },
    ],
  },
]);