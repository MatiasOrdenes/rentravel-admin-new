import { useRoutes } from "react-router-dom";
import Home from "@/pages/Home";
import External from "@/themes/Authentication"
import Login from "@/pages/User/Auth/Login";
import ForgotPassword from "@/pages/User/Auth/ForgotPassword";
import ResetPassword from "@/pages/User/Auth/ResetPassword";

import Layout from "@/themes";
import ProtectedRoute from "@/router/ProtectedRoute";
import UnauthenticatedRoute from "@/router/UnauthenticatedRoute";

import UserCrud from "@/pages/Administration/User"

function Router() {
  const routes = [
    {
      element : <ProtectedRoute />,
      children : [
        {
          element: <Layout />,
          children: [
            {
              path: "/",
              element: <Home />,
            },
            {
              path : "/administration",
              children : [
                {
                  path : "/administration/users",
                  element : <UserCrud />
                }
              ]
            }
            ]
        }
      ],
    },
    {
      element : <UnauthenticatedRoute />,
      children : [
        {
          element: <External />,
          children : [
            {
              path: "login",
              element: <Login />,
            },
            {
              path: "forgot-password",
              element: <ForgotPassword />,
            },
            {
              path: "reset-password",
              element: <ResetPassword />,
            },
          ]
        },
      ]
    }

  ];

  return useRoutes(routes);
}

export default Router;
