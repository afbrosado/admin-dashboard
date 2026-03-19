import {createBrowserRouter, RouterProvider} from "react-router-dom";

// Layout
import DashboardLayout from "../layout/DashboardLayout.tsx";

//Pages
import Login from "../pages/auth";

const Routes = () => {

  const router = createBrowserRouter([
    {path: "/", element: <Login/>},
    {path: "/dashboard", element: <DashboardLayout>null</DashboardLayout>},
    {path: "/users", element: <DashboardLayout>null</DashboardLayout>},
    {path: "/subscriptions", element: <DashboardLayout>null</DashboardLayout>},
    {path: "/tickets", element: <DashboardLayout>null</DashboardLayout>},
    {path: "/settings", element: <DashboardLayout>null</DashboardLayout>},
    /*{path: "/", element: <DashboardLayout>null</DashboardLayout>, loader: requireRole(["admin"])},*/
  ])

  return (
    <RouterProvider router={router}/>
  )
}

export default Routes