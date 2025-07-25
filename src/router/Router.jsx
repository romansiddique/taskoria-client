import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/home/home";
import Register from "../pages/register/Register";
import Login from "../pages/login/Login";
import DashboardLayout from "../layouts/DashboardLayout";
import DashHome from "../pages/dashboard/dashboardDrawer/dashHome/DashHome";
import DashTaskList from "../pages/dashboard/dashboardDrawer/dashTaskList/DashTaskList";
import DashMySubmission from "../pages/dashboard/dashboardDrawer/dashMySubmission.jsx/DashMySubmission";
import DashWithdrawals from "../pages/dashboard/dashboardDrawer/dashWithdrawals/DashWithdrawals";
import DashAddNewTasks from "../pages/dashboard/dashboardDrawer/dashAddNewTasks/DashAddNewTasks";
import DashMyTasks from "../pages/dashboard/dashboardDrawer/dashMyTasks/DashMyTasks";
import DashPurchaseCoin from "../pages/dashboard/dashboardDrawer/dashPurchaseCoin/DashPurchaseCoin";
import DashPaymentHistory from "../pages/dashboard/dashboardDrawer/dashPaymentHistory/DashPaymentHistory";
import DashManageUsers from "../pages/dashboard/dashboardDrawer/dashManageUsers/DashManageUsers";
import DashManageTask from "../pages/dashboard/dashboardDrawer/dashManageTask/DashManageTask";
import dashTaskDetails from "../pages/dashboard/dashboardDrawer/dashTaskDetails/dashTaskDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path: '/login',
        Component: Login
      }
    ]
  },
  {
  path: "/dashboard",
  Component: DashboardLayout,
  children: [
    {
      index: true,
      Component: DashHome
    },
    {
      path: 'task-list',
      Component: DashTaskList
    },
    {
      path: 'my-submission',
      Component: DashMySubmission
    },
    {
      path: 'withdrawals',
      Component: DashWithdrawals
    },
    {
      path: 'add-new-task',
      Component: DashAddNewTasks
    },
    {
      path: 'my-tasks',
      Component: DashMyTasks
    },
    {
      path: 'purchaseCoin',
      Component: DashPurchaseCoin
    },
    {
      path: 'payment-history',
      Component: DashPaymentHistory
    },
    {
      path: 'manage-users',
      Component: DashManageUsers
    },
    {
      path: 'manage-task',
      Component: DashManageTask
    },
    {
      path: 'task-details/:id',
      Component: dashTaskDetails
    }
  ]
}
])